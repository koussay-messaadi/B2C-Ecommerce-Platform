<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CartController extends Controller
{
    private function cart(Request $request): Cart
    {
        $userId = auth('api')->id();
        $cart = $userId
            ? Cart::firstOrCreate(['user_id' => $userId])
            : Cart::firstOrCreate(['session_id' => $request->header('X-Cart-Session', 'guest')]);

        return $cart->load('items.product');
    }

    public function index(Request $request): JsonResponse
    {
        $cart = $this->cart($request);
        return response()->json([
            'items' => $cart->items,
            'total' => $cart->total(),
        ]);
    }

    public function add(Request $request): JsonResponse
    {
        $data = $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'integer|min:1|max:99',
        ]);
        $product = Product::findOrFail($data['product_id']);
        $quantity = $data['quantity'] ?? 1;

        if ($product->stock < $quantity) {
            return response()->json(['error' => 'Insufficient stock'], 409);
        }

        $cart = $this->cart($request);
        $item = $cart->items()->where('product_id', $product->id)->first();
        if ($item) {
            $item->increment('quantity', $quantity);
        } else {
            $item = $cart->items()->create([
                'product_id' => $product->id,
                'quantity' => $quantity,
                'unit_price' => $product->price,
            ]);
        }

        return response()->json($item->load('product'), 201);
    }

    public function update(Request $request, CartItem $item): JsonResponse
    {
        $data = $request->validate(['quantity' => 'required|integer|min:1|max:99']);
        $this->authorizeCartItem($request, $item);
        $item->update($data);
        return response()->json($item->load('product'));
    }

    public function remove(Request $request, CartItem $item): JsonResponse
    {
        $this->authorizeCartItem($request, $item);
        $item->delete();
        return response()->json(null, 204);
    }

    private function authorizeCartItem(Request $request, CartItem $item): void
    {
        if ($item->cart_id !== $this->cart($request)->id) {
            abort(403, 'Cart item does not belong to this cart');
        }
    }
}
