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
        Schema::create('material_requests', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('campaign_id')->nullable();
            $table->string('item_name', 255);
            $table->text('description')->nullable();
            $table->integer('target_qty');
            $table->integer('current_qty')->default(0);
            $table->string('unit', 50)->nullable();
            $table->boolean('is_urgent')->default(false);
            $table->boolean('is_active')->default(true);
            $table->timestampsTz();

            $table->foreign('campaign_id')->references('id')->on('campaigns')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('material_requests');
    }
};
