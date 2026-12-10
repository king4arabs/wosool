<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    private const SLUG = 'eo-riyadh-wow-2026';

    /**
     * Owner update, 10 December 2026: the venue is named as Hena Experience Center inside Misk City,
     * with a new directions link. Each field changes only while it still holds the previous published
     * Misk City value, so later administrator edits are kept. Date, hours, description, artwork,
     * partner roster, registrations, approvals and the Luma link are not touched.
     */
    public function up(): void
    {
        DB::transaction(function () {
            $event = DB::table('events')->where('slug', self::SLUG)
                ->whereNull('deleted_at')->lockForUpdate()->first();
            if (! $event) return;

            $changes = [];

            if ($event->location === 'Misk City, Riyadh') {
                $changes['location'] = 'Misk City, Hena Experience Center';
            }
            if ($event->venue_name === 'Misk City') {
                $changes['venue_name'] = 'Hena Experience Center';
            }
            if ($event->google_maps_url === 'https://maps.app.goo.gl/ehQBpNZwBrGZ62Ln7') {
                $changes['google_maps_url'] = 'https://maps.app.goo.gl/ixQDoptVQPPJrTvn9';
            }

            $translations = json_decode((string) $event->translations, true);
            if (is_array($translations) && ($translations['ar']['location'] ?? null) === 'مدينة مسك، الرياض') {
                $translations['ar']['location'] = 'مدينة مسك، مركز هنا للتجارب';
                $changes['translations'] = json_encode($translations, JSON_UNESCAPED_UNICODE);
            }

            if ($changes) {
                DB::table('events')->where('id', $event->id)->update($changes + ['updated_at' => now()]);
            }
        });
    }

    public function down(): void
    {
        // Do not restore the superseded venue wording or map link on rollback.
    }
};
