<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeQuantityToDecimalInTables extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('products', function (Blueprint $table) {
            $table->decimal('quantity', 12, 2)->change();
            $table->decimal('alert_quantity', 12, 2)->change();
        });

        Schema::table('command_product', function (Blueprint $table) {
            $table->decimal('quantity_used', 12, 2)->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('products', function (Blueprint $table) {
            $table->integer('quantity')->change();
            $table->integer('alert_quantity')->change();
        });

        Schema::table('command_product', function (Blueprint $table) {
            $table->integer('quantity_used')->change();
        });
    }
}