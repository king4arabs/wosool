<?php

namespace Tests\Feature;

use App\Models\Event;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class GlanceEventPartnersTest extends TestCase
{
    use RefreshDatabase;

    public function test_requested_logos_are_published_for_the_canonical_event(): void
    {
        $partners = $this->getJson('/api/v1/events/eo-riyadh-wow-2026')
            ->assertOk()->json('data.sponsor_partner_blocks');
        $this->assertSame(['LAMARKA', 'Misk Foundation', 'CODE by MCIT', 'The Garage', 'Monsha’at', 'PICNIC', 'AXN Events', 'Mohammed Bin Salman Nonprofit City'], array_column($partners, 'name'));
        foreach ($partners as $partner) {
            $this->assertStringStartsWith('https://wosool.org/', $partner['logo_url']);
            $this->assertStringStartsWith('https://', $partner['cta_link']);
        }
    }

    public function test_repeat_import_preserves_existing_partners_and_hidden_states(): void
    {
        $event = Event::where('slug', 'eo-riyadh-wow-2026')->firstOrFail();
        $existing = [
            ['name' => 'Misk', 'logo_url' => 'https://example.test/misk.png', 'cta_link' => 'https://misk.org.sa/en/', 'type' => 'partner', 'published' => false],
            ['name' => 'Existing partner', 'logo_url' => 'https://example.test/logo.svg', 'cta_link' => 'https://example.test/', 'type' => 'sponsor', 'published' => true],
        ];
        $event->update(['sponsor_partner_blocks' => $existing]);
        $migration = require database_path('migrations/2026_12_01_191000_add_glance_event_partners.php');
        $additional = require database_path('migrations/2026_12_01_191500_add_glance_event_supplied_logos.php');
        $migration->up();
        $additional->up();
        $migration->up();
        $additional->up();
        $partners = $event->fresh()->sponsor_partner_blocks;
        $this->assertCount(9, $partners);
        $this->assertSame($existing, array_slice($partners, 0, 2));
        $this->assertSame(['Existing partner', 'LAMARKA', 'CODE by MCIT', 'The Garage', 'Monsha’at', 'PICNIC', 'AXN Events', 'Riyadh Golf Club'], array_column(
            $this->getJson('/api/v1/events/eo-riyadh-wow-2026')->assertOk()->json('data.sponsor_partner_blocks'), 'name'
        ));
    }

    public function test_public_api_distinguishes_unconfigured_and_intentionally_empty_rosters(): void
    {
        $event = Event::where('slug', 'eo-riyadh-wow-2026')->firstOrFail();
        $event->update(['sponsor_partner_blocks' => null]);
        $this->getJson('/api/v1/events/eo-riyadh-wow-2026')->assertOk()
            ->assertJsonPath('data.partner_roster_configured', false)
            ->assertJsonPath('data.sponsor_partner_blocks', []);
        $event->update(['sponsor_partner_blocks' => []]);
        $this->getJson('/api/v1/events/eo-riyadh-wow-2026')->assertOk()
            ->assertJsonPath('data.partner_roster_configured', true)
            ->assertJsonPath('data.sponsor_partner_blocks', []);
    }

}
