<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    public function up(): void
    {
        DB::table('events')
            ->where('slug', 'eo-riyadh-wow-2026')
            ->whereNull('deleted_at')
            ->where('location', 'Golf Club Wadi Safar, Diriyah')
            ->update([
                'location' => 'Riyadh Golf Club, Riyadh',
                'venue_name' => 'Riyadh Golf Club',
                'city' => 'Riyadh',
                'google_maps_url' => 'https://www.google.com/maps/search/?api=1&query=Riyadh+Golf+Club%2C+Riyadh%2C+Saudi+Arabia',
                'updated_at' => now(),
            ]);
    }

    public function down(): void
    {
        // Do not restore the organizer's superseded venue on rollback.
    }
};
