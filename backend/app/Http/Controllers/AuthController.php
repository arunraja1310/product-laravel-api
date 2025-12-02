<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller {
    public function register(Request $request) {
        $validator = Validator::make($request->all(), [
           'name'=>'required|string',
           'email'=>'required|email|unique:users',
           'password'=>'required|min:6'
        ]);
        if ($validator->fails()) return response()->json($validator->errors(), 422);

        $user = User::create([
           'name'=>$request->name,
           'email'=>$request->email,
           'password'=>Hash::make($request->password),
           'role'=>'user',
        ]);
        // create empty cart
        $user->cart()->create();
        $token = auth()->login($user);
        return response()->json([
            'user'=>$user,
            'token'=>$token,
            'token_type'=>'bearer',
            'expires_in' => config('jwt.ttl') * 60
        ]);
    }

    public function login(Request $request) {
        $credentials = $request->only('email','password');
        if (!$token = auth()->attempt($credentials)) {
            return response()->json(['message'=>'Invalid credentials'], 401);
        }
        return $this->respondWithToken($token);
    }

    protected function respondWithToken($token) {
        return response()->json([
            'access_token'=>$token,
            'token_type'=>'bearer',
            'expires_in'=>config('jwt.ttl') * 60,
            'user'=>auth()->user()
        ]);
    }

    public function me(){ return response()->json(auth()->user()); }
    public function logout(){ auth()->logout(); return response()->json(['message'=>'Successfully logged out']); }
}

