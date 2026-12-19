<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MessageResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        // Members see each other's names; email addresses are for administrators only.
        $showEmail = (bool) $request->user()?->isPlatformAdmin();

        return [
            'id' => $this->id,
            'thread_id' => $this->thread_id,
            'body' => $this->body,
            'read_at' => $this->read_at?->toIso8601String(),
            'sender' => $this->whenLoaded('sender', fn () => [
                'id' => $this->sender?->id,
                'name' => $this->sender?->name,
                ...($showEmail ? ['email' => $this->sender?->email] : []),
            ]),
            'recipient' => $this->whenLoaded('recipient', fn () => [
                'id' => $this->recipient?->id,
                'name' => $this->recipient?->name,
                ...($showEmail ? ['email' => $this->recipient?->email] : []),
            ]),
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
