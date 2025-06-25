<?php

use Illuminate\Support\Facades\Route;

Route::get('/', fn () => response()->json([
    'service' => 'B2C E-Commerce API',
    'docs' => url('/api'),
]));
