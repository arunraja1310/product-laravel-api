<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use App\Models\CartItem;
use App\Models\Product;

class CartController extends Controller {
    // Get current user's cart and items
    public function index(){
        $user = auth()->user();
        $cart = $user->cart()->with('items.product')->first();
        return response()->json($cart);
    }

    public function add(Request $request){
        $user = auth()->user();
        $request->validate(['product_id'=>'required|exists:products,id','quantity'=>'required|integer|min:1']);
        $cart = $user->cart;
        $product = Product::findOrFail($request->product_id);
        if ($product->status !== 'active') return response()->json(['message'=>'Product not available'],422);

        // find existing cart item
        $item = $cart->items()->where('product_id',$product->id)->first();
        $qty = $request->quantity;
        if ($item) {
            $newQty = $item->quantity + $qty;
            if ($newQty > $product->stock) return response()->json(['message'=>'Insufficient stock'],422);
            $item->update(['quantity'=>$newQty]);
        } else {
            if ($qty > $product->stock) return response()->json(['message'=>'Insufficient stock'],422);
            $cart->items()->create([
                'product_id'=>$product->id,
                'quantity'=>$qty,
                'price'=>$product->price
            ]);
        }
        return response()->json($cart->fresh('items.product'));
    }

    public function update(Request $request, $itemId) {
        $user = auth()->user();
        $cart = $user->cart;
        $item = $cart->items()->findOrFail($itemId);
        $request->validate(['quantity'=>'required|integer|min:1']);
        $product = $item->product;
        if ($request->quantity > $product->stock) return response()->json(['message'=>'Insufficient stock'],422);
        $item->update(['quantity'=>$request->quantity]);
        return response()->json($cart->fresh('items.product'));
    }

    public function remove($itemId) {
        $user = auth()->user();
        $cart = $user->cart;
        $item = $cart->items()->findOrFail($itemId);
        $item->delete();
        return response()->json(['message'=>'removed']);
    }
}

