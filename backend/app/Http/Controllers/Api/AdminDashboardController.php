<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class AdminDashboardController extends Controller
{
    public function stats(): JsonResponse
    {
        return response()->json([
            'users' => User::count(),
            'products' => Product::count(),
            'low_stock' => Product::where('stock', '<', 5)->count(),
            'orders' => Order::count(),
            'revenue' => (float) Order::where('status', '!=', 'cancelled')->sum('total'),
            'recent_orders' => Order::with('user:id,name')->latest()->limit(5)->get(),
        ]);
    }
}
