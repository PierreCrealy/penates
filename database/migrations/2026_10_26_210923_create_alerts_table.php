<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('alerts', function (Blueprint $table) {
            $table->id();
            $table->string('type');
            $table->foreignId('product_id')->nullable()->constrained()->nullOnDelete();
            $table->string('reference');
            $table->string('title');
            $table->text('content')->nullable();
            $table->string('url')->nullable();
            $table->timestamp('seen_at')->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->index(['seen_at']);
            $table->unique(['type', 'product_id', 'reference']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('alerts');
    }
};
