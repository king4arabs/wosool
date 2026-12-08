<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    private const SLUG = 'eo-riyadh-wow-2026';
    private const GOLF_LOGO = 'https://wosool.org/events/wow-2026/partners/riyadh-golf-club.png';
    private const MISK_CITY = [
        'name' => 'Mohammed Bin Salman Nonprofit City',
        'logo_url' => 'https://wosool.org/events/wow-2026/partners/misk-city.png',
        'cta_link' => 'https://miskcity.sa/',
    ];

    /**
     * Owner update, 8 December 2026: the event moves to Misk City (Mohammed Bin Salman Nonprofit
     * City), Riyadh, and the Misk City logo takes the Riyadh Golf Club place in the partner roster.
     * Venue fields change only while they still hold the previous published value, and the roster
     * entry is swapped in place, so later administrator edits, hidden states and order are kept.
     * Date, hours, description, artwork, registrations, approvals and the Luma link are not touched.
     */
    public function up(): void
    {
        DB::transaction(function () {
            $event = DB::table('events')->where('slug', self::SLUG)
                ->whereNull('deleted_at')->lockForUpdate()->first();
            if (! $event) return;

            $changes = [];

            if ($event->location === 'Almashtal, Riyadh') {
                $changes += [
                    'location' => 'Misk City, Riyadh',
                    'venue_name' => 'Misk City',
                    'city' => 'Riyadh',
                    'google_maps_url' => 'https://maps.app.goo.gl/ehQBpNZwBrGZ62Ln7',
                ];
            }

            $translations = json_decode((string) $event->translations, true);
            if (is_array($translations) && ($translations['ar']['location'] ?? null) === 'المشتل، الرياض') {
                $translations['ar']['location'] = 'مدينة مسك، الرياض';
                $changes['translations'] = json_encode($translations, JSON_UNESCAPED_UNICODE);
            }

            $partners = json_decode((string) ($event->sponsor_partner_blocks ?? ''), true);
            if (is_array($partners) && array_is_list($partners)) {
                $hasMiskCity = collect($partners)->contains(
                    fn ($partner) => is_array($partner) && ($partner['logo_url'] ?? null) === self::MISK_CITY['logo_url']
                );
                $updated = [];
                foreach ($partners as $partner) {
                    if (! is_array($partner) || ! $this->isRiyadhGolfClub($partner)) {
                        $updated[] = $partner;
                        continue;
                    }
                    // Swap in place once; drop the golf entry if Misk City is already listed.
                    if (! $hasMiskCity) {
                        $updated[] = self::MISK_CITY + $partner;
                        $hasMiskCity = true;
                    }
                }
                if ($updated !== $partners) {
                    $changes['sponsor_partner_blocks'] = json_encode($updated, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
                }
            }

            if ($changes) {
                DB::table('events')->where('id', $event->id)->update($changes + ['updated_at' => now()]);
            }
        });
    }

    private function isRiyadhGolfClub(array $partner): bool
    {
        $host = preg_replace('/^www\./', '', strtolower((string) parse_url((string) ($partner['cta_link'] ?? ''), PHP_URL_HOST)));

        return ($partner['logo_url'] ?? null) === self::GOLF_LOGO
            || $host === 'riyadhgolf.com'
            || mb_strtolower(trim((string) ($partner['name'] ?? ''))) === 'riyadh golf club';
    }

    public function down(): void
    {
        // Do not restore the superseded venue or partner logo on rollback.
    }
};
