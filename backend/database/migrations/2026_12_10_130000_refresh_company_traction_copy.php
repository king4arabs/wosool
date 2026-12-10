<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Public traction lines lose reviewer-style caveats ("not revenue", "reviewed October 2026") and keep
     * the sourced fact. Frozen before/after copy: a line changes only while it still holds the previous
     * catalog text, so administrator edits are kept. Source links and review dates are not touched.
     */
    public function up(): void
    {
        $patches = json_decode(file_get_contents(database_path('data/founder-traction-copy-2026-12-10.json')), true, 512, JSON_THROW_ON_ERROR);

        DB::transaction(function () use ($patches) {
            foreach ($patches as $patch) {
                $company = DB::table('company_profiles')->where('directory_key', $patch['company_key'])->lockForUpdate()->first();
                if (! $company || blank($company->metrics_summary)) {
                    continue;
                }
                $summary = json_decode((string) $company->metrics_summary, true);
                if (! is_array($summary)) {
                    continue;
                }
                $changed = false;
                foreach (['en', 'ar'] as $locale) {
                    if (($summary[$locale] ?? null) === $patch[$locale]['from']) {
                        $summary[$locale] = $patch[$locale]['to'];
                        $changed = true;
                    }
                }
                if ($changed) {
                    DB::table('company_profiles')->where('id', $company->id)->update([
                        'metrics_summary' => json_encode($summary, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR),
                        'updated_at' => now(),
                    ]);
                }
            }
        });
    }

    public function down(): void
    {
        // Do not restore the superseded public wording on rollback.
    }
};
