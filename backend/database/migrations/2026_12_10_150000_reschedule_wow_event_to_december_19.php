<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    /**
     * Owner update, 10 December 2026: EO Riyadh at a Glance moves to Saturday 19 December 2026,
     * 2:30 PM to 6:30 PM Riyadh time (11:30 to 15:30 UTC). The times change only while the record
     * still holds the previous Friday 18 December schedule, so later administrator edits are kept.
     * Venue, description, artwork, partners, registrations, approvals and the Luma link are not touched.
     */
    public function up(): void
    {
        DB::table('events')
            ->where('slug', 'eo-riyadh-wow-2026')
            ->whereNull('deleted_at')
            ->where('starts_at', '2026-12-18 13:00:00')
            ->where('ends_at', '2026-12-18 20:00:00')
            ->update([
                'starts_at' => '2026-12-19 11:30:00',
                'ends_at' => '2026-12-19 15:30:00',
                'updated_at' => now(),
            ]);
    }

    public function down(): void
    {
        // Retain the organizer-approved date; do not delete registrations.
    }
};
