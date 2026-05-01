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
        Schema::create('material_donations', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('request_id')->nullable();
            $table->uuid('donor_id')->nullable();
            $table->integer('quantity');
            $table->string('status', 50)->default('PENDING_REVIEW'); // 'PENDING_REVIEW', 'APPROVED', 'REJECTED', 'SHIPPED', 'RECEIVED'
            $table->jsonb('images')->nullable(); // 捐贈者上傳的照片
            $table->string('logistics_code', 100)->nullable(); // 物流追蹤碼
            $table->text('admin_notes')->nullable();
            $table->timestampsTz();

            $table->foreign('request_id')->references('id')->on('material_requests')->onDelete('set null');
            $table->foreign('donor_id')->references('id')->on('donors')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('material_donations');
    }
};
