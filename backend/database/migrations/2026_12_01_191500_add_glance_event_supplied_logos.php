<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    public function up(): void
    {
        // Organizer-requested display roster. Keep existing administrator decisions.
        $requested = [
            ['name' => 'PICNIC', 'logo_url' => 'https://wosool.org/events/wow-2026/partners/picnic.png', 'cta_link' => 'https://picnic.sa/', 'host' => 'picnic.sa', 'aliases' => ['picnic', 'نزهة']],
            ['name' => 'AXN Events', 'logo_url' => 'https://wosool.org/events/wow-2026/partners/axn-events.png', 'cta_link' => 'https://www.weareaxn.com/', 'host' => 'weareaxn.com', 'aliases' => ['axn', 'axn events', 'axn events management', 'av events']],
            ['name' => 'Riyadh Golf Club', 'logo_url' => 'https://wosool.org/events/wow-2026/partners/riyadh-golf-club.png', 'cta_link' => 'https://riyadhgolf.com/', 'host' => 'riyadhgolf.com', 'aliases' => ['rgc', 'riyadh golf', 'riyadh golf club', 'نادي الرياض للقولف', 'نادي الرياض للجولف']],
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
