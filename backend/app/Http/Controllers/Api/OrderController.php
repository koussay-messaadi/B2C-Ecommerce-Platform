<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\CheckoutRequest;
use App\Http\Resources\OrderResource;
use App\Models\Cart;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Payment;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function checkout(CheckoutRequest $request): JsonResponse
    {
        $userId = auth('api')->id();
        $cart = Cart::where('user_id', $userId)->with('items')->firstOrFail();
        if ($cart->items->isEmpty()) {
            return response()->json(['error' => 'Cart is empty'], 422);
        }

        $order = DB::transaction(function () use ($cart, $request, $userId) {
            $total = 0;
            foreach ($cart->items as $item) {
                $product = Product::whereKey($item->product_id)->lockForUpdate()->firstOrFail();
                if ($product->stock < $item->quantity) {
                    abort(409, "Insufficient stock for {$product->name}");
                }
                $total += $item->quantity * $item->unit_price;
            }

            $order = Order::create([
                'user_id' => $userId,
                'number' => 'ORD-'.strtoupper(uniqid()),
                'status' => 'pending',
                'total' => $total,
                'shipping_address' => $request->shipping_address,
                'payment_method' => $request->payment_method,
            ]);

            foreach ($cart->items as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item->product_id,
                    'name' => $item->product->name,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->unit_price,
                ]);
                Product::whereKey($item->product_id)->decrement('stock', $item->quantity);
            }

            Payment::create([
                'order_id' => $order->id,
                'provider' => $request->payment_method,
                'status' => 'pending',
                'amount' => $total,
                'reference' => 'PAY-'.strtoupper(uniqid()),
            ]);

            $cart->items()->delete();
            return $order;
        });

        return (new OrderResource($order->load('items', 'payment')))->response()->setStatusCode(201);
    }

    public function index(): JsonResponse
    {
        return OrderResource::collection(
            Order::where('user_id', auth('api')->id())->with('items')->latest()->get()
        )->response();
    }

    public function allOrders(): JsonResponse
    {
        return OrderResource::collection(Order::with('user:id,name,email', 'items')->latest()->get())->response();
    }

    public function show(Order $order): JsonResponse
    {
        abort_unless($order->user_id === auth('api')->id() || auth('api')->user()->isAdmin(), 403);
        return (new OrderResource($order->load('items', 'payment')))->response();
    }

    public function updateStatus(Order $order, Request $request): JsonResponse
    {
        $data = $request->validate([
            'status' => 'required|in:pending,paid,shipped,delivered,cancelled',
        ]);
        $order->update($data);
        return (new OrderResource($order))->response();
    }
}
