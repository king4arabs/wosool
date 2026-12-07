<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    private const SLUG = 'eo-riyadh-wow-2026';

    /**
     * Organizer update, 7 December 2026: the event moves to Almashtal, Riyadh, starts at 4:00 PM
     * Riyadh time and no longer includes golf. Each field changes only while it still holds the
     * previous published value, so later administrator edits are kept. The event id, slug,
     * registrations, approvals, partner roster and Luma link are not touched.
     */
    public function up(): void
    {
        $event = DB::table('events')->where('slug', self::SLUG)->whereNull('deleted_at')->first();
        if (! $event) return;

        $changes = [];

        if ($event->location === 'Riyadh Golf Club, Riyadh') {
            $changes += [
                'location' => 'Almashtal, Riyadh',
                'venue_name' => 'Almashtal',
                'city' => 'Riyadh',
                'google_maps_url' => 'https://maps.app.goo.gl/FyYgXaJ7Lcz85TAdA',
            ];
        }

        // Stored in UTC: 13:00 UTC is 4:00 PM in Riyadh. The 11:00 PM end is unchanged.
        if (str_starts_with((string) $event->starts_at, '2026-12-18 12:00:00')) {
            $changes['starts_at'] = '2026-12-18 13:00:00';
        }

        if ($event->description === 'Golf, entrepreneurial conversations, networking and dinner with EO Riyadh and EO Riyadh Accelerator.') {
            $changes['description'] = 'A winter afternoon of entrepreneurial conversations, networking and dinner with EO Riyadh and EO Riyadh Accelerator.';
        }

        if ($event->cover_image_url === 'https://wosool.org/events/wow-2026/hero-golf-sunset.jpg') {
            $changes['cover_image_url'] = 'https://wosool.org/events/wow-2026/hero-winter-evening.jpg';
        }

        $tags = json_decode((string) $event->tags, true);
        if (is_array($tags) && in_array('golf', $tags, true)) {
            $changes['tags'] = json_encode(array_values(array_map(
                fn ($tag) => $tag === 'golf' ? 'winter gathering' : $tag, $tags
            )), JSON_UNESCAPED_UNICODE);
        }

        $translations = json_decode((string) $event->translations, true);
        if (is_array($translations) && is_array($translations['ar'] ?? null)) {
            $arabic = $translations['ar'];
            if (($arabic['location'] ?? null) === 'نادي الرياض للقولف، الرياض') {
                $arabic['location'] = 'المشتل، الرياض';
            }
            if (($arabic['description'] ?? null) === 'قولف وحوارات ريادية وتواصل وعشاء مع EO الرياض ومسرّعة EO الرياض.') {
                $arabic['description'] = 'عصرية شتوية وحوارات ريادية وتواصل وعشاء مع EO الرياض ومسرّعة EO الرياض.';
            }
            if ($arabic !== $translations['ar']) {
                $translations['ar'] = $arabic;
                $changes['translations'] = json_encode($translations, JSON_UNESCAPED_UNICODE);
            }
        }

        if ($changes) {
            DB::table('events')->where('id', $event->id)->update($changes + ['updated_at' => now()]);
        }
    }

    public function down(): void
    {
        // Do not restore the organizer's superseded venue, start time or golf wording on rollback.
    }
};
