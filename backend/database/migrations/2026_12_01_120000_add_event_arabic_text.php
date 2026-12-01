<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        if (! Schema::hasColumn('events', 'translations')) {
            Schema::table('events', function (Blueprint $table): void {
                // Arabic text for public pages: {"ar": {"title", "description", "location"}}.
                $table->json('translations')->nullable();
            });
        }

        // The canonical WOW record keeps its English text; add the Arabic wording already used
        // on /events/eo-riyadh-wow-2026. The event name is a brand and stays as written.
        DB::table('events')
            ->where('slug', 'eo-riyadh-wow-2026')
            ->whereNull('deleted_at')
            ->whereNull('translations')
            ->where('location', 'Riyadh Golf Club, Riyadh')
            ->update([
                'translations' => json_encode(['ar' => [
                    'description' => 'قولف وحوارات ريادية وتواصل وعشاء مع EO الرياض ومسرّعة EO الرياض.',
                    'location' => 'نادي الرياض للقولف، الرياض',
                ]], JSON_UNESCAPED_UNICODE),
                'updated_at' => now(),
            ]);
    }

    public function down(): void
    {
        if (Schema::hasColumn('events', 'translations')) {
            Schema::table('events', function (Blueprint $table): void {
                $table->dropColumn('translations');
            });
        }
    }
};
