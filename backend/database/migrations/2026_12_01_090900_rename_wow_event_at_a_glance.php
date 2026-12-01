<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    public function up(): void
    {
        DB::table('events')
            ->where('slug', 'eo-riyadh-wow-2026')
            ->whereNull('deleted_at')
            ->where('title', 'EO Riyadh WOW Event')
            ->update(['title' => 'EO Riyadh at a Glance', 'updated_at' => now()]);
    }

    public function down(): void
    {
        // Preserve the organizer-approved rename on rollback.
    }
};
