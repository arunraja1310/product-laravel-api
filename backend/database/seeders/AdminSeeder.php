<?php

namespace Database\Seeders;
use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Product;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder {
    public function run(){
        $admin = User::create([
            'name'=>'Admin User',
            'email'=>'admin@example.com',
            'password'=>Hash::make('Password123'),
            'role'=>'admin'
        ]);
        $admin->cart()->create();

        $user = User::create([
            'name'=>'Regular User',
            'email'=>'user@example.com',
            'password'=>Hash::make('Password123'),
            'role'=>'user'
        ]);
        $user->cart()->create();
        

        // sample products
        Product::create([
            'name'=>'Sample Product A',
            'description'=>'A sample product',
            'price'=>99.99,
            'stock'=>50,
            'image'=>null,
            'status'=>'active'
        ]);
        Product::create([
            'name'=>'Sample Product B',
            'description'=>'Another product',
            'price'=>199.50,
            'stock'=>20,
            'image'=>null,
            'status'=>'active'
        ]);
    }
}

