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
        Schema::create('donors', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('auth_id')->nullable();
            $table->string('identity_type', 50); // 'INDIVIDUAL', 'CORPORATE', 'FOREIGNER', 'ANONYMOUS'
            $table->string('name', 255)->nullable();
            $table->string('tax_id', 255)->nullable(); // 身分證字號或統編
            $table->string('phone', 50)->nullable();
            $table->string('email', 255)->nullable();
            $table->text('address')->nullable();
            $table->string('line_uid', 255)->unique()->nullable(); // Line Login UID
            $table->jsonb('preferences')->nullable(); // 接收勸募訊息偏好等
            $table->timestampsTz();

            $table->foreign('auth_id')->references('id')->on('users')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('donors');
    }
};
