<?php

/*
| English field names for validation messages. Laravel's own English rule
| messages still apply: this file is merged over them and only names fields
| whose snake_case key would read badly ("annual revenue usd").
*/

return [

    'attributes' => [
        'annual_revenue_usd' => 'annual revenue (USD)',
        'private_funding_usd' => 'private funding (USD)',
        'privately_raised_usd' => 'private funding (USD)',
        'venture_backed' => 'venture funding',
        'is_owner' => 'company ownership',
        'is_operating' => 'operating company',
        'privacy_consent' => 'privacy policy',
        'preferred_track_id' => 'preferred track',
        'founder_role' => 'role in the company',
        'accuracy_confirmed' => 'accuracy confirmation',
        'attendance_commitment' => 'attendance commitment',
        'participation_agreed' => 'participation terms',
        'profile_confirmed' => 'profile confirmation',
        'version' => 'application version',
        'revision' => 'application version',
        'milestones.*.title' => 'milestone title',
        'milestones.*.due_date' => 'milestone due date',
        'milestones.*.completed' => 'milestone status',
        'milestones.*.pillar' => 'milestone pillar',
    ],

];
