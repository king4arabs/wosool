<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    public function up(): void
    {
        // Organizer-requested display roster. Keep existing administrator decisions.
        $requested = [
            ['name' => 'LAMARKA', 'logo_url' => 'https://wosool.org/partners/lamarka.png', 'cta_link' => 'https://www.lamarka.com/', 'host' => 'lamarka.com', 'aliases' => ['lamarka', 'لاماركا', 'lamarka ventures']],
            ['name' => 'Misk Foundation', 'logo_url' => 'https://wosool.org/partners/misk.svg', 'cta_link' => 'https://misk.org.sa/en/', 'host' => 'misk.org.sa', 'aliases' => ['misk', 'misk foundation', 'مسك', 'مؤسسة مسك']],
            ['name' => 'CODE by MCIT', 'logo_url' => 'https://wosool.org/partners/code.png', 'cta_link' => 'https://mcit.gov.sa/code', 'host' => 'mcit.gov.sa', 'aliases' => ['code', 'mcit code', 'code by mcit', 'code digital entrepreneurship', 'كود', 'مركز ريادة الأعمال الرقمية كود']],
            ['name' => 'The Garage', 'logo_url' => 'https://wosool.org/partners/the-garage.png', 'cta_link' => 'https://thegarage.sa/', 'host' => 'thegarage.sa', 'aliases' => ['the garage', 'algarage', 'garage', 'الكراج', 'الڤراج', 'القراج']],
            ['name' => 'Monsha’at', 'logo_url' => 'https://wosool.org/partner-ecosystem/monshaat-official.png', 'cta_link' => 'https://www.monshaat.gov.sa/en', 'host' => 'monshaat.gov.sa', 'aliases' => ['monshaat', 'monsha\'at', 'monsha’at', 'منشآت', 'منشات']],
        ];

        DB::transaction(function () use ($requested) {
            $event = DB::table('events')->where('slug', 'eo-riyadh-wow-2026')
                ->whereNull('deleted_at')->lockForUpdate()->first();
            if (! $event) return;
            $partners = json_decode($event->sponsor_partner_blocks ?? '[]', true, 512, JSON_THROW_ON_ERROR) ?? [];
            if (! is_array($partners) || ! array_is_list($partners)) {
                throw new \UnexpectedValueException('Event partner roster must be a JSON list.');
            }
            $original = $partners;
            foreach ($requested as $candidate) {
                $aliases = array_map([$this, 'normalizeName'], [...$candidate['aliases'], $candidate['name']]);
                $exists = collect($partners)->contains(function ($existing) use ($candidate, $aliases) {
                    if (! is_array($existing)) return false;
                    $name = $this->normalizeName((string) ($existing['name'] ?? ''));
                    $url = (string) ($existing['cta_link'] ?? '');
                    $host = preg_replace('/^www\./', '', strtolower((string) parse_url($url, PHP_URL_HOST)));
                    $path = rtrim((string) parse_url($url, PHP_URL_PATH), '/');
                    $sameSite = $host === $candidate['host'] &&
                        ($host !== 'mcit.gov.sa' || $path === '/code');
                    return in_array($name, $aliases, true) || $sameSite ||
                        ($existing['logo_url'] ?? null) === $candidate['logo_url'];
                });
                if ($exists) continue;
                $partners[] = [
                    'name' => $candidate['name'],
                    'logo_url' => $candidate['logo_url'],
                    'cta_link' => $candidate['cta_link'],
                    'type' => 'partner',
                    'published' => true,
                ];
            }
            if (count($partners) > 50) {
                throw new \UnexpectedValueException('Event partner roster exceeds its admin limit.');
            }
            if ($partners !== $original) {
                DB::table('events')->where('id', $event->id)->update([
                    'sponsor_partner_blocks' => json_encode($partners, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR),
                    'updated_at' => now(),
                ]);
            }
        });
    }

    private function normalizeName(string $name): string
    {
        return preg_replace('/[^\p{L}\p{N}]+/u', '', mb_strtolower($name)) ?? '';
    }

    public function down(): void
    {
        // Preserve organizer and subsequent administrator choices on rollback.
    }
};
