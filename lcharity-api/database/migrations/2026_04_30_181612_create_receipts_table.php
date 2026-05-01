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
        Schema::create('receipts', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('donation_id')->unique()->nullable();
            $table->string('receipt_no', 100)->unique();
            $table->date('issue_date');
            $table->boolean('is_uploaded_tax')->default(false); // 是否已上傳財政部
            $table->text('pdf_url')->nullable();
            $table->timestampsTz();

            $table->foreign('donation_id')->references('id')->on('donations')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('receipts');
    }
};
