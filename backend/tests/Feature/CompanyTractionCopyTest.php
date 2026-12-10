<?php

namespace Tests\Feature;

use App\Models\CompanyProfile;
use App\Services\FounderDirectoryImporter;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CompanyTractionCopyTest extends TestCase
{
    use RefreshDatabase;

    public function test_traction_lines_lose_reviewer_caveats_and_keep_admin_edits_and_evidence(): void
    {
        app(FounderDirectoryImporter::class)->run();
        $patches = json_decode(file_get_contents(database_path('data/founder-traction-copy-2026-12-10.json')), true, 512, JSON_THROW_ON_ERROR);
        $this->assertNotEmpty($patches);
        $migration = require database_path('migrations/2026_12_10_130000_refresh_company_traction_copy.php');

        // A production record still holding the previous catalog wording is updated in both languages.
        $patch = collect($patches)->firstWhere('company_key', 'sifi');
        $company = CompanyProfile::where('directory_key', 'sifi')->firstOrFail();
        $before = $company->metrics_summary;
        $company->update(['metrics_summary' => ['en' => $patch['en']['from'], 'ar' => $patch['ar']['from']] + $before]);
        // An administrator's own wording is left alone.
        $edited = CompanyProfile::where('directory_key', 'ejari')->firstOrFail();
        $edited->update(['metrics_summary' => ['en' => 'Edited by an administrator.'] + $edited->metrics_summary]);

        $migration->up();
        $migration->up();

        $after = $company->fresh()->metrics_summary;
        $this->assertSame($patch['en']['to'], $after['en']);
        $this->assertSame($patch['ar']['to'], $after['ar']);
        $this->assertSame($before['source_url'], $after['source_url']);
        $this->assertSame($before['reviewed_at'], $after['reviewed_at']);
        $this->assertSame('Edited by an administrator.', $edited->fresh()->metrics_summary['en']);

        // The current catalog no longer carries the caveats the patch removes.
        foreach (CompanyProfile::whereNotNull('metrics_summary')->get() as $row) {
            $this->assertDoesNotMatchRegularExpression('/not (audited |company |operating )?revenue|\(reviewed /i', (string) ($row->metrics_summary['en'] ?? ''), $row->directory_key ?? '');
        }
    }
}
