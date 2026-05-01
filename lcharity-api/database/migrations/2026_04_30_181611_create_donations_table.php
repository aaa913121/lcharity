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
        Schema::create('donations', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('donor_id')->nullable();
            $table->uuid('campaign_id')->nullable();
            $table->decimal('amount', 12, 2);
            $table->string('payment_method', 50); // 'CREDIT_CARD', 'VIRTUAL_ATM', 'LINE_PAY', 'OFFLINE_TRANSFER'
            $table->string('status', 50)->default('PENDING'); // 'PENDING', 'SUCCESS', 'FAILED', 'REFUNDED'
            $table->string('transaction_id', 255)->unique()->nullable(); // 金流平台交易序號
            $table->boolean('recurring')->default(false);
            $table->text('offline_transfer_proof')->nullable(); // 實體轉帳憑證URL
            $table->timestampsTz();

            $table->foreign('donor_id')->references('id')->on('donors')->onDelete('set null');
            $table->foreign('campaign_id')->references('id')->on('campaigns')->onDelete('set null');

            $table->index(['status', 'campaign_id'], 'idx_donations_status_campaign');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('donations');
    }
};
