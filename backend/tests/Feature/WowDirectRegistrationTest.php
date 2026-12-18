<?php

namespace Tests\Feature;

use App\Jobs\SendWowRegistrationMail;
use App\Mail\{RegistrationOtpMail, WosoolMail};
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\{DB, Mail, Queue};
use Tests\TestCase;

class WowDirectRegistrationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->travelTo(\Illuminate\Support\Carbon::parse('2026-11-25T09:00:00+03:00'));
        config(['sanctum.stateful' => ['localhost']]);
        $this->withHeaders(['Origin' => 'http://localhost']);
    }

    private function details(): array
    {
        return ['phone' => '+966500000001', 'company' => 'Example', 'eo_interest' => true, 'eoa_interest' => false, 'consent' => true];
    }

    private function signup(): array
    {
        return $this->details() + ['name' => 'Event Guest', 'email' => 'wow-guest@example.test', 'password' => 'ExamplePass123', 'password_confirmation' => 'ExamplePass123', 'account_consent' => true];
    }

    #[\PHPUnit\Framework\Attributes\TestWith(['/api/v1'])]
    #[\PHPUnit\Framework\Attributes\TestWith(['/v1'])]
    public function test_new_account_gets_ticket_link_without_smtp_or_otp_verification(string $prefix): void
    {
        Queue::fake();
        Mail::fake();
        config(['mail.default' => 'log']);
        $this->postJson($prefix.'/auth/wow-register', $this->signup() + ['is_admin' => true, 'email_verified_at' => now()->toIso8601String()])
            ->assertCreated()->assertJsonPath('ticket_url', 'https://luma.com/8fccrqkx');
        $user = User::whereEmail('wow-guest@example.test')->firstOrFail();
        $this->assertFalse($user->hasVerifiedEmail());
        $this->assertFalse($user->hasRole('admin'));
        $this->assertAuthenticatedAs($user, 'web');
        $this->assertDatabaseHas('wow_event_registrations', ['user_id' => $user->id, 'ticket_email_sent_at' => null]);
        Queue::assertPushed(SendWowRegistrationMail::class, fn ($job) => $job->userId === $user->id && $job->kind === 'otp');
        Queue::assertPushed(SendWowRegistrationMail::class, fn ($job) => $job->userId === $user->id && $job->kind === 'ticket');
        Mail::assertNothingSent();
    }

    public function test_invalid_event_data_does_not_create_an_account(): void
    {
        Queue::fake();
        $this->postJson('/api/v1/auth/wow-register', array_replace($this->signup(), ['phone' => '', 'account_consent' => false]))
            ->assertUnprocessable()
            ->assertHeader('Cache-Control', 'max-age=0, no-store, private')
            ->assertHeader('X-Robots-Tag', 'noindex, nofollow')
            ->assertJsonValidationErrors('account_consent');
        $this->assertDatabaseMissing('users', ['email' => 'wow-guest@example.test']);
        $this->assertDatabaseCount('wow_event_registrations', 0);
        Queue::assertNothingPushed();
    }

    public function test_existing_unverified_account_can_get_link_without_duplicate_registration(): void
    {
        Queue::fake();
        $user = User::factory()->unverified()->create();
        $this->actingAs($user);
        foreach ([1, 2] as $attempt) {
            $this->postJson('/api/v1/wow-registration', $this->details())
                ->assertOk()->assertJsonPath('ticket_url', 'https://luma.com/8fccrqkx');
        }
        $this->assertDatabaseCount('wow_event_registrations', 1);
        $this->assertFalse($user->fresh()->hasVerifiedEmail());
    }

    public function test_queued_mail_jobs_send_once_and_do_not_activate_membership(): void
    {
        Queue::fake();
        Mail::fake();
        config(['mail.default' => 'smtp', 'mail.mailers.smtp.transport' => 'smtp', 'mail.from.address' => 'info@wosool.org']);
        $this->postJson('/api/v1/auth/wow-register', $this->signup())->assertCreated();
        $user = User::whereEmail('wow-guest@example.test')->firstOrFail();
        foreach (['otp', 'ticket'] as $kind) {
            $job = new SendWowRegistrationMail($user->id, $kind);
            $job->handle();
            $job->handle();
        }
        Mail::assertSent(RegistrationOtpMail::class, 1);
        Mail::assertSent(WosoolMail::class, fn ($mail) => $mail->kind === 'wow-rsvp' && $mail->hasTo($user->email));
        $this->assertNotNull(DB::table('wow_event_registrations')->where('user_id', $user->id)->value('ticket_email_sent_at'));
        $this->assertFalse($user->fresh()->hasVerifiedEmail());
    }

    public function test_canonical_event_is_at_the_visitor_center_from_2_30pm_to_6_30pm_riyadh_time(): void
    {
        // 11:30–15:30 UTC is 2:30–6:30 PM in Riyadh.
        $this->assertDatabaseHas('events', [
            'slug' => 'eo-riyadh-wow-2026',
            'title' => 'EO Riyadh at a Glance',
            'starts_at' => '2026-12-19 11:30:00',
            'ends_at' => '2026-12-19 15:30:00',
            'timezone' => 'Asia/Riyadh',
            'location' => 'Visitor Center, Misk City',
            'venue_name' => 'Visitor Center',
            'city' => 'Riyadh',
            'google_maps_url' => 'https://maps.app.goo.gl/i9NnbjgV14UZ3g537',
            'cover_image_url' => 'https://wosool.org/events/wow-2026/hero-winter-evening.jpg',
        ]);
        $event = \Illuminate\Support\Facades\DB::table('events')->where('slug', 'eo-riyadh-wow-2026')->first();
        $this->assertStringNotContainsStringIgnoringCase('golf', $event->description.$event->tags.$event->location);
        $this->assertStringNotContainsString('قولف', (string) $event->translations);
    }

    public function test_venue_migration_keeps_registrations_and_later_admin_edits(): void
    {
        $event = fn () => \Illuminate\Support\Facades\DB::table('events')->where('slug', 'eo-riyadh-wow-2026');
        $before = $event()->first();
        // Put the record back to the previous venue, with an administrator's own description.
        $event()->update([
            'location' => 'Riyadh Golf Club, Riyadh', 'venue_name' => 'Riyadh Golf Club',
            'starts_at' => '2026-12-18 12:00:00', 'description' => 'Edited by an administrator.',
        ]);
        $migration = require database_path('migrations/2026_12_07_210000_move_wow_event_to_almashtal.php');
        $migration->up();
        $migration->up();

        $after = $event()->first();
        $this->assertSame($before->id, $after->id);
        $this->assertSame('Almashtal, Riyadh', $after->location);
        $this->assertSame('2026-12-18 13:00:00', $after->starts_at);
        $this->assertSame('Edited by an administrator.', $after->description);
        $this->assertSame($before->rsvp_settings, $after->rsvp_settings);
        $this->assertSame($before->sponsor_partner_blocks ?? null, $after->sponsor_partner_blocks ?? null);
    }

    public function test_hena_experience_center_migration_updates_published_values_and_keeps_admin_edits(): void
    {
        $event = fn () => \Illuminate\Support\Facades\DB::table('events')->where('slug', 'eo-riyadh-wow-2026');
        $before = $event()->first();
        $migration = require database_path('migrations/2026_12_10_120000_move_wow_event_to_hena_experience_center.php');

        // Previous published Misk City values move to the Hena Experience Center wording and link.
        $event()->update([
            'location' => 'Misk City, Riyadh', 'venue_name' => 'Misk City',
            'google_maps_url' => 'https://maps.app.goo.gl/ehQBpNZwBrGZ62Ln7',
            'translations' => json_encode(['ar' => ['location' => 'مدينة مسك، الرياض']], JSON_UNESCAPED_UNICODE),
            'description' => 'Edited by an administrator.',
        ]);
        $migration->up();
        $migration->up();
        $after = $event()->first();
        $this->assertSame($before->id, $after->id);
        $this->assertSame('Misk City, Hena Experience Center', $after->location);
        $this->assertSame('Hena Experience Center', $after->venue_name);
        $this->assertSame('https://maps.app.goo.gl/ixQDoptVQPPJrTvn9', $after->google_maps_url);
        $this->assertSame('مدينة مسك، مركز هنا للتجارب', json_decode($after->translations, true)['ar']['location']);
        $this->assertSame('Edited by an administrator.', $after->description);
        $this->assertSame($before->starts_at, $after->starts_at);
        $this->assertSame($before->rsvp_settings, $after->rsvp_settings);
        $this->assertSame($before->sponsor_partner_blocks ?? null, $after->sponsor_partner_blocks ?? null);

        // A venue an administrator has since changed is left alone.
        $event()->update(['location' => 'Admin venue', 'venue_name' => 'Admin hall', 'google_maps_url' => 'https://example.test/map']);
        $migration->up();
        $kept = $event()->first();
        $this->assertSame('Admin venue', $kept->location);
        $this->assertSame('Admin hall', $kept->venue_name);
        $this->assertSame('https://example.test/map', $kept->google_maps_url);
    }

    public function test_misk_city_migration_swaps_the_venue_and_golf_logo_and_keeps_admin_edits(): void
    {
        $event = fn () => \Illuminate\Support\Facades\DB::table('events')->where('slug', 'eo-riyadh-wow-2026');
        $before = $event()->first();
        $golf = ['name' => 'Riyadh Golf Club', 'logo_url' => 'https://wosool.org/events/wow-2026/partners/riyadh-golf-club.png', 'cta_link' => 'https://riyadhgolf.com/', 'type' => 'partner', 'published' => false];
        $other = ['name' => 'Existing partner', 'logo_url' => 'https://example.test/logo.svg', 'cta_link' => 'https://example.test/', 'type' => 'sponsor', 'published' => true];
        $event()->update([
            'location' => 'Almashtal, Riyadh', 'venue_name' => 'Almashtal',
            'google_maps_url' => 'https://maps.app.goo.gl/FyYgXaJ7Lcz85TAdA',
            'description' => 'Edited by an administrator.',
            'sponsor_partner_blocks' => json_encode([$other, $golf]),
        ]);
        $migration = require database_path('migrations/2026_12_08_150000_move_wow_event_to_misk_city.php');
        $migration->up();
        $migration->up();

        $after = $event()->first();
        $this->assertSame($before->id, $after->id);
        $this->assertSame('Misk City, Riyadh', $after->location);
        $this->assertSame('Misk City', $after->venue_name);
        $this->assertSame('https://maps.app.goo.gl/ehQBpNZwBrGZ62Ln7', $after->google_maps_url);
        $this->assertSame($before->starts_at, $after->starts_at);
        $this->assertSame('Edited by an administrator.', $after->description);
        $this->assertSame($before->rsvp_settings, $after->rsvp_settings);
        $this->assertSame([$other, [
            'name' => 'Mohammed Bin Salman Nonprofit City',
            'logo_url' => 'https://wosool.org/events/wow-2026/partners/misk-city.png',
            'cta_link' => 'https://miskcity.sa/', 'type' => 'partner', 'published' => false,
        ]], json_decode($after->sponsor_partner_blocks, true));

        // A venue an administrator changed afterwards is left alone.
        $event()->update(['location' => 'Somewhere else, Riyadh']);
        $migration->up();
        $this->assertSame('Somewhere else, Riyadh', $event()->first()->location);
    }

    public function test_registration_remains_open_after_original_date(): void
    {
        Queue::fake();
        $this->travelTo(\Illuminate\Support\Carbon::parse('2026-12-12T12:00:00+03:00'));
        $this->postJson('/api/v1/auth/wow-register', $this->signup())
            ->assertCreated()->assertJsonPath('ticket_url', 'https://luma.com/8fccrqkx');
    }

    public function test_visitor_center_migration_renames_the_venue_and_keeps_admin_edits(): void
    {
        $event = fn () => \Illuminate\Support\Facades\DB::table('events')->where('slug', 'eo-riyadh-wow-2026');
        $before = $event()->first();
        $migration = require database_path('migrations/2026_12_10_170000_rename_wow_event_venue_to_visitor_center.php');

        $event()->update([
            'location' => 'Misk City, Hena Experience Center', 'venue_name' => 'Hena Experience Center',
            'translations' => json_encode(['ar' => ['location' => 'مدينة مسك، مركز هنا للتجارب']], JSON_UNESCAPED_UNICODE),
        ]);
        $migration->up();
        $migration->up();
        $after = $event()->first();
        $this->assertSame('Visitor Center, Misk City', $after->location);
        $this->assertSame('Visitor Center', $after->venue_name);
        $this->assertSame('مركز الزوار، مدينة محمد بن سلمان غير الربحية (مدينة مسك)', json_decode($after->translations, true)['ar']['location']);
        $this->assertSame($before->google_maps_url, $after->google_maps_url);
        $this->assertSame($before->starts_at, $after->starts_at);
        $this->assertSame($before->rsvp_settings, $after->rsvp_settings);

        // A venue an administrator has since changed is left alone.
        $event()->update(['location' => 'Admin venue', 'venue_name' => 'Admin hall']);
        $migration->up();
        $this->assertSame('Admin venue', $event()->first()->location);
        $this->assertSame('Admin hall', $event()->first()->venue_name);
    }

    public function test_visitor_center_directions_migration_replaces_only_the_previous_link(): void
    {
        $event = fn () => \Illuminate\Support\Facades\DB::table('events')->where('slug', 'eo-riyadh-wow-2026');
        $before = $event()->first();
        $migration = require database_path('migrations/2026_12_13_130000_update_wow_visitor_center_directions.php');

        $event()->update(['google_maps_url' => 'https://maps.app.goo.gl/ixQDoptVQPPJrTvn9']);
        $migration->up();
        $migration->up();
        $after = $event()->first();
        $this->assertSame('https://maps.app.goo.gl/i9NnbjgV14UZ3g537', $after->google_maps_url);
        $this->assertSame($before->location, $after->location);
        $this->assertSame($before->rsvp_settings, $after->rsvp_settings);

        $migration->down();
        $this->assertSame('https://maps.app.goo.gl/ixQDoptVQPPJrTvn9', $event()->first()->google_maps_url);

        // A link an administrator has since changed is left alone.
        $event()->update(['google_maps_url' => 'https://maps.example.test/admin']);
        $migration->up();
        $this->assertSame('https://maps.example.test/admin', $event()->first()->google_maps_url);
    }

    public function test_december_19_reschedule_updates_the_previous_schedule_and_keeps_admin_edits(): void
    {
        $event = fn () => \Illuminate\Support\Facades\DB::table('events')->where('slug', 'eo-riyadh-wow-2026');
        $before = $event()->first();
        $migration = require database_path('migrations/2026_12_10_150000_reschedule_wow_event_to_december_19.php');

        $event()->update(['starts_at' => '2026-12-18 13:00:00', 'ends_at' => '2026-12-18 20:00:00']);
        $migration->up();
        $migration->up();
        $after = $event()->first();
        $this->assertSame('2026-12-19 11:30:00', $after->starts_at);
        $this->assertSame('2026-12-19 15:30:00', $after->ends_at);
        $this->assertSame($before->location, $after->location);
        $this->assertSame($before->google_maps_url, $after->google_maps_url);
        $this->assertSame($before->rsvp_settings, $after->rsvp_settings);

        // A schedule an administrator has since changed is left alone.
        $event()->update(['starts_at' => '2026-12-20 10:00:00', 'ends_at' => '2026-12-20 12:00:00']);
        $migration->up();
        $this->assertSame('2026-12-20 10:00:00', $event()->first()->starts_at);
    }

    public function test_registration_closes_when_the_rescheduled_event_ends(): void
    {
        Queue::fake();
        $this->travelTo(\Illuminate\Support\Carbon::parse('2026-12-19T18:30:00+03:00'));
        $messages = ['ar' => 'انتهت هذه الفعالية وأُغلق التسجيل.', 'en' => 'This event has ended and registration is closed.'];
        foreach ($messages as $locale => $message) {
            $this->withHeaders(['X-Locale' => $locale])
                ->postJson('/api/v1/auth/wow-register', $this->signup())
                ->assertStatus(410)->assertJsonPath('message', $message);
        }
        $this->assertDatabaseMissing('users', ['email' => 'wow-guest@example.test']);
        Queue::assertNothingPushed();
    }

}
