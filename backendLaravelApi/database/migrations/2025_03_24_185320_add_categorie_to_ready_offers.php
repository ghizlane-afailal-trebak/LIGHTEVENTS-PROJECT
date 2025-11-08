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
            $table->string('categorie')->nullable()->after('discounted_price'); // Ajoute la colonne
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('ready_offers', function (Blueprint $table) {
            $table->dropColumn('categorie'); // Supprime la colonne en cas de rollback
        });
    }
};
