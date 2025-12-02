<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use App\Models\Order;

class AdminOrderController extends Controller {
    // Admin-only
    public function index() {
        $orders = Order::with('items.product','user')->orderBy('created_at','desc')->get();
        return response()->json($orders);
    }

    public function show($id) {
        $order = Order::with('items.product','user')->findOrFail($id);
        return response()->json($order);
    }

    public function updateStatus(Request $request, $id) {
        $request->validate(['status'=>'required|in:Pending,Confirmed,Packed,Shipped,Delivered']);
        $order = Order::findOrFail($id);
        $order->status = $request->status;
        $order->save();
        return response()->json($order);
    }
}
