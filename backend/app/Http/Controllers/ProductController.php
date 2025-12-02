<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use App\Models\Product;
use Validator;

class ProductController extends Controller {
    // list only active products for users
    public function index() {
        $products = Product::where('status','active')->paginate(12);
        return response()->json($products);
    }

    // admin-only: store
    public function store(Request $request) {
        $this->authorizeAdmin();
        $data = $request->validate([
            'name'=>'required',
            'description'=>'nullable',
            'price'=>'required|numeric',
            'stock'=>'required|integer',
            'image'=>'nullable|string',
            'status'=>'in:active,inactive'
        ]);
        $product = Product::create($data);
        return response()->json($product,201);
    }

    public function show($id) {
        $p = Product::findOrFail($id);
        return response()->json($p);
    }

    public function update(Request $request, $id) {
        $this->authorizeAdmin();
        $p = Product::findOrFail($id);
        $p->update($request->only(['name','description','price','stock','image','status']));
        return response()->json($p);
    }

    public function destroy($id) {
        $this->authorizeAdmin();
        $p = Product::findOrFail($id);
        $p->delete();
        return response()->json(['message'=>'Deleted']);
    }

    protected function authorizeAdmin(){
        $user = auth()->user();
        if (!$user || $user->role !== 'admin') {
            abort(403, 'Forbidden');
        }
    }
}
