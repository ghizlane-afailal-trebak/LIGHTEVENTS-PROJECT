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
        Schema::table('services', function (Blueprint $table) {
            $table->enum('pricing_type', ['global', 'per_person', 'per_table'])->default('global')->after('description'); // Ajout du type de tarification
            $table->decimal('price_per_person', 8, 2)->nullable()->after('price');  // Si le service est par personne
            $table->decimal('price_per_table', 8, 2)->nullable()->after('price_per_person');  // Si le service est par table
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('services', function (Blueprint $table) {
            $table->dropColumn(['pricing_type', 'price_per_person', 'price_per_table']);
        });
    }
};
