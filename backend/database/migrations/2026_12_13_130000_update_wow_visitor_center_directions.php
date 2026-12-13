<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    private const SLUG = 'eo-riyadh-wow-2026';

    private const PREVIOUS = 'https://maps.app.goo.gl/ixQDoptVQPPJrTvn9';
    private const CURRENT = 'https://maps.app.goo.gl/i9NnbjgV14UZ3g537';

    public function up(): void
    {
        $this->replaceDirections(self::PREVIOUS, self::CURRENT);
    }

    public function down(): void
    {
        $this->replaceDirections(self::CURRENT, self::PREVIOUS);
    }

    private function replaceDirections(string $from, string $to): void
    {
        DB::table('events')->where('slug', self::SLUG)
            ->whereNull('deleted_at')
            ->where('google_maps_url', $from)
            ->update(['google_maps_url' => $to, 'updated_at' => now()]);
    }
};
