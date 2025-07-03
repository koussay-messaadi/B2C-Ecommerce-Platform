<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class IsAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! auth('api')->user()?->isAdmin()) {
            return response()->json(['error' => 'Admin access required'], Response::HTTP_FORBIDDEN);
        }

        return $next($request);
    }
}
