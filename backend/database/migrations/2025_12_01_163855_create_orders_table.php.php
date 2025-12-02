<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateOrdersTable extends Migration {
    public function up() {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->decimal('total', 12, 2);
            $table->enum('status',['Pending','Confirmed','Packed','Shipped','Delivered'])->default('Pending');
            $table->timestamps();
        });
    }
    public function down() {
        Schema::dropIfExists('orders');
    }
};