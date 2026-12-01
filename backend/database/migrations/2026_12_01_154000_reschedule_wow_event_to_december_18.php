<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    public function up(): void
    {
        // Update the organizer's previous schedule atomically; preserve other admin edits.
        DB::table('events')
            ->where('slug', 'eo-riyadh-wow-2026')
            ->whereNull('deleted_at')
            ->where('starts_at', '2026-12-11 12:00:00')
            ->where('ends_at', '2026-12-11 20:00:00')
            ->update([
                'starts_at' => '2026-12-18 12:00:00',
                'ends_at' => '2026-12-18 20:00:00',
                'updated_at' => now(),
            ]);
    }

    public function down(): void
    {
        // Retain the organizer-approved date; do not delete registrations.
    }
};
