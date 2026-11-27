<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('factures', function (Blueprint $table) {

            $table->decimal('subtotal_ht', 12, 2)->default(0)->after('reference');
            $table->decimal('tva_rate', 5, 2)->default(19)->after('subtotal_ht');
            $table->decimal('tva_amount', 12, 2)->default(0)->after('tva_rate');

        });
    }

    public function down(): void
    {
        Schema::table('factures', function (Blueprint $table) {
            $table->dropColumn([
                'subtotal_ht',
                'tva_rate',
                'tva_amount'
            ]);
        });
    }
};
