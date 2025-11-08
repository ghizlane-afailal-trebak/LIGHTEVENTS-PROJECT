<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('ready_offers', function (Blueprint $table) {
            $table->decimal('original_price', 10, 2)->after('image')->nullable();
            $table->decimal('discounted_price', 10, 2)->after('original_price')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('ready_offers', function (Blueprint $table) {
            $table->dropColumn(['original_price', 'discounted_price']);
        });
    }
};
