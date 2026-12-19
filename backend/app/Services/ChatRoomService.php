<?php

namespace App\Services;

use App\Models\ChatRoom;
use App\Models\ChatRoomParticipant;
use Illuminate\Support\Str;

class ChatRoomService
{
    /** Finds or creates the room of a server-managed record. Never pass client-supplied keys. */
    public function ensureRoom(array $attributes, array $participants = []): ChatRoom
    {
        $room = ChatRoom::query()
            ->where('type', $attributes['type'])
            ->where('related_type', $attributes['related_type'] ?? null)
            ->where('related_id', $attributes['related_id'] ?? null)
            ->first();

        if (! $room) {
            return $this->createRoom($attributes, $participants);
        }

        $this->addParticipants($room, $participants);

        return $room;
    }

    /** Always starts a new conversation; never joins anyone to an existing one. */
    public function createRoom(array $attributes, array $participants = []): ChatRoom
    {
        $room = ChatRoom::create(array_merge([
            'uuid' => (string) Str::uuid(),
            'status' => 'open',
            'visibility' => 'private',
            'is_ai_assisted' => false,
        ], $attributes));

        $this->addParticipants($room, $participants);

        return $room;
    }

    private function addParticipants(ChatRoom $room, array $participants): void
    {
        foreach ($participants as $participant) {
            $this->addParticipant(
                roomId: $room->id,
                userId: (int) $participant['user_id'],
                role: (string) ($participant['role'] ?? 'participant')
            );
        }
    }

    public function addParticipant(int $roomId, int $userId, string $role = 'participant'): ChatRoomParticipant
    {
        return ChatRoomParticipant::updateOrCreate(
            ['room_id' => $roomId, 'user_id' => $userId],
            ['role' => $role, 'status' => 'active', 'joined_at' => now()]
        );
    }
}
