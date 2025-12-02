<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller {
    public function index() {
        $orders = auth()->user()->orders()->with('items.product')->orderBy('created_at','desc')->get();
        return response()->json($orders);
    }

    public function place(Request $request) {
        $user = auth()->user();
        $cart = $user->cart()->with('items.product')->first();

        if ($cart->items->isEmpty()) return response()->json(['message'=>'Cart is empty'],422);

        DB::beginTransaction();
        try {
            $total = 0;
            // check stock first
            foreach($cart->items as $item) {
                $product = $item->product;
                if ($item->quantity > $product->stock) {
                    DB::rollBack();
                    return response()->json(['message'=> "Insufficient stock for product: {$product->name}"],422);
                }
                $total += $item->quantity * $item->price;
            }

            $order = Order::create([
                'user_id'=>$user->id,
                'total'=>$total,
                'status'=>'Pending'
            ]);

            foreach($cart->items as $item){
                // reduce stock
                $product = Product::find($item->product_id);
                $product->decrement('stock', $item->quantity);

                OrderItem::create([
                    'order_id'=>$order->id,
                    'product_id'=>$item->product_id,
                    'quantity'=>$item->quantity,
                    'price'=>$item->price
                ]);
            }

            // clear cart
            $cart->items()->delete();

            DB::commit();
            return response()->json($order->load('items.product'), 201);

        } catch (\Exception $e){
            DB::rollBack();
            return response()->json(['message'=>'Order failed','error'=>$e->getMessage()],500);
        }
    }

    public function show($id){
        $order = auth()->user()->orders()->with('items.product')->findOrFail($id);
        return response()->json($order);
    }
}

