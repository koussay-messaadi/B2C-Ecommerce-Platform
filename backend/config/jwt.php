<?php

return [
    'secret' => env('JWT_SECRET'),
    'ttl' => (int) env('JWT_TTL', 1440),
    'algo' => 'HS256',
    'blacklist_grace_period' => 0,
    'lock_subject' => true,
];
