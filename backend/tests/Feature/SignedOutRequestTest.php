<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SignedOutRequestTest extends TestCase
{
    use RefreshDatabase;

    public function test_signed_out_requests_get_401_whatever_they_accept(): void
    {
        foreach (['/api/v1/auth/me', '/v1/auth/me', '/api/v1/member/dashboard', '/api/v1/admin/chat/rooms'] as $path) {
            foreach (['text/html', '*/*', 'application/json'] as $accept) {
                $response = $this->get($path, ['Accept' => $accept]);
                $response->assertUnauthorized()->assertExactJson(['message' => 'Unauthenticated.']);
                $this->assertStringContainsString('no-store', (string) $response->headers->get('Cache-Control'), $path);
            }
        }
    }
}
