<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('facture_commands', function (Blueprint $table) {
            $table->id();

            $table->foreignId('facture_id')
                  ->constrained('factures')
                  ->onDelete('cascade');

            $table->foreignId('command_id')
                  ->constrained('commands')
                  ->onDelete('cascade');

            $table->decimal('price_unit', 10, 2);  // سعر الطلبية عند إنشاء الفاتورة (يمكن تغييره)
            $table->decimal('command_amount', 10, 2); // مجموع الطلبية = price_unit * quantity
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('facture_commands');
    }
};
