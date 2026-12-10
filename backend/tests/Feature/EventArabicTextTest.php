<?php

namespace Tests\Feature;

use App\Models\Event;
use App\Models\User;
use Database\Seeders\RoleAndPermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class EventArabicTextTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RoleAndPermissionSeeder::class);
    }

    private function admin(): User
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin');

        return $admin;
    }

    private function payload(array $overrides = []): array
    {
        return array_merge([
            'title' => 'Founders Dinner', 'location' => 'Riyadh', 'type' => 'Workshop', 'format' => 'in-person',
            'status' => 'upcoming', 'starts_at' => now()->addWeek()->format('Y-m-d\TH:i'), 'timezone' => 'Asia/Riyadh',
            'is_public' => true, 'visibility' => 'public',
        ], $overrides);
    }

    public function test_the_wow_event_has_arabic_description_and_venue(): void
    {
        $this->getJson('/api/v1/events/eo-riyadh-wow-2026')->assertOk()
            ->assertJsonPath('data.title', 'EO Riyadh at a Glance')
            ->assertJsonPath('data.translations.ar.location', 'مركز الزوار، مدينة محمد بن سلمان غير الربحية (مدينة مسك)')
            ->assertJsonPath('data.translations.ar.description', 'عصرية شتوية وحوارات ريادية وتواصل وعشاء مع EO الرياض ومسرّعة EO الرياض.')
            ->assertJsonMissingPath('data.translations.ar.title');
    }

    public function test_admin_saves_trimmed_arabic_text_and_public_api_returns_it(): void
    {
        $this->actingAs($this->admin());
        $id = $this->postJson('/api/v1/admin/events', $this->payload(['translations' => ['ar' => [
            'title' => ' عشاء المؤسسين ', 'description' => 'لقاء للمؤسسين في الرياض.', 'location' => '',
        ]]]))->assertCreated()->json('data.id');

        $event = Event::findOrFail($id);
        $this->assertSame(['ar' => ['title' => 'عشاء المؤسسين', 'description' => 'لقاء للمؤسسين في الرياض.']], $event->translations);
        $this->getJson('/api/v1/events/'.$event->slug)->assertOk()
            ->assertJsonPath('data.translations.ar.title', 'عشاء المؤسسين')
            ->assertJsonMissingPath('data.translations.ar.location');
    }

    public function test_clearing_every_arabic_field_removes_the_translation(): void
    {
        $this->actingAs($this->admin());
        $id = $this->postJson('/api/v1/admin/events', $this->payload(['translations' => ['ar' => ['title' => 'عشاء']]]))
            ->assertCreated()->json('data.id');
        $this->putJson('/api/v1/admin/events/'.$id, $this->payload(['translations' => ['ar' => ['title' => ' ', 'description' => null]]]))
            ->assertOk()->assertJsonPath('data.translations', []);
        $this->assertNull(Event::findOrFail($id)->translations);
    }

    public function test_unknown_or_overlong_arabic_fields_are_rejected(): void
    {
        $this->actingAs($this->admin());
        $this->postJson('/api/v1/admin/events', $this->payload(['translations' => ['fr' => ['title' => 'Dîner']]]))
            ->assertUnprocessable()->assertJsonValidationErrors('translations');
        $this->postJson('/api/v1/admin/events', $this->payload(['translations' => ['ar' => ['title' => str_repeat('ع', 256)]]]))
            ->assertUnprocessable()->assertJsonValidationErrors('translations.ar.title');
        $this->postJson('/api/v1/admin/events', $this->payload(['translations' => ['ar' => ['body' => 'x']]]))
            ->assertUnprocessable()->assertJsonValidationErrors('translations.ar');
    }

    public function test_public_search_matches_the_arabic_title(): void
    {
        Event::create(['title' => 'Founders Dinner', 'slug' => 'founders-dinner', 'starts_at' => now()->addWeek(), 'type' => 'wosool',
            'format' => 'in-person', 'is_public' => true, 'visibility' => 'public', 'status' => 'upcoming', 'status_flow' => 'published',
            'translations' => ['ar' => ['title' => 'عشاء المؤسسين']]]);
        $this->assertSame(['founders-dinner'], array_column($this->getJson('/api/v1/events?q='.urlencode('المؤسسين'))->assertOk()->json('data'), 'slug'));
    }

    public function test_admin_save_and_search_still_work_before_the_migration_runs(): void
    {
        Schema::table('events', fn ($table) => $table->dropColumn('translations'));
        $this->actingAs($this->admin());
        $this->postJson('/api/v1/admin/events', $this->payload(['translations' => ['ar' => ['title' => 'عشاء']]]))
            ->assertCreated()->assertJsonPath('data.translations', []);
        $this->getJson('/api/v1/events?q='.urlencode('عشاء'))->assertOk();
    }
}
