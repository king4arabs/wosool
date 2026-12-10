<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    private const SLUG = 'eo-riyadh-wow-2026';

    /**
     * Owner update, 10 December 2026: the venue is named "Visitor Center, Misk City" /
     * "مركز الزوار، مدينة محمد بن سلمان غير الربحية (مدينة مسك)". Each field changes only while it still holds the
     * previous Hena Experience Center wording, so later administrator edits are kept. The map link,
     * date, hours, description, artwork, partners, registrations and approvals are not touched.
     */
    public function up(): void
    {
        DB::transaction(function () {
            $event = DB::table('events')->where('slug', self::SLUG)
                ->whereNull('deleted_at')->lockForUpdate()->first();
            if (! $event) return;

            $changes = [];

            if ($event->location === 'Misk City, Hena Experience Center') {
                $changes['location'] = 'Visitor Center, Misk City';
            }
            if ($event->venue_name === 'Hena Experience Center') {
                $changes['venue_name'] = 'Visitor Center';
            }

            $translations = json_decode((string) $event->translations, true);
            if (is_array($translations) && ($translations['ar']['location'] ?? null) === 'مدينة مسك، مركز هنا للتجارب') {
                $translations['ar']['location'] = 'مركز الزوار، مدينة محمد بن سلمان غير الربحية (مدينة مسك)';
                $changes['translations'] = json_encode($translations, JSON_UNESCAPED_UNICODE);
            }

            if ($changes) {
                DB::table('events')->where('id', $event->id)->update($changes + ['updated_at' => now()]);
            }
        });
    }

    public function down(): void
    {
        // Do not restore the superseded venue wording on rollback.
    }
};
