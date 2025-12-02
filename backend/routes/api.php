<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\AdminOrderController;

Route::post('auth/register', [AuthController::class,'register']);
Route::post('auth/login', [AuthController::class,'login']);

Route::middleware(['auth:api'])->group(function () {
    Route::get('auth/me', [AuthController::class,'me']);
    Route::post('auth/logout', [AuthController::class,'logout']);

    // Products (public listing for authenticated users)
    Route::get('products', [ProductController::class,'index']);
    Route::get('products/{id}', [ProductController::class,'show']);

    // Cart
    Route::get('cart', [CartController::class,'index']);
    Route::post('cart/add', [CartController::class,'add']);
    Route::put('cart/item/{id}', [CartController::class,'update']);
    Route::delete('cart/item/{id}', [CartController::class,'remove']);

    // Orders (user)
    Route::get('orders', [OrderController::class,'index']);
    Route::post('orders/place', [OrderController::class,'place']);
    Route::get('orders/{id}', [OrderController::class,'show']);

    // Admin-only routes
    Route::middleware('role:admin')->group(function () {
        // Product management
        Route::post('admin/products', [ProductController::class,'store']);
        Route::put('admin/products/{id}', [ProductController::class,'update']);
        Route::delete('admin/products/{id}', [ProductController::class,'destroy']);

        // Orders management
        Route::get('admin/orders', [AdminOrderController::class,'index']);
        Route::get('admin/orders/{id}', [AdminOrderController::class,'show']);
        Route::put('admin/orders/{id}/status', [AdminOrderController::class,'updateStatus']);
    });
});
