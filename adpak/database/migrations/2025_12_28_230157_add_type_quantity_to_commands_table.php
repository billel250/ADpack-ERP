<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddTypeQuantityToCommandsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up(): void
{
    Schema::table('commands', function (Blueprint $table) {
        $table->string('type')->after('reference');
        $table->integer('quantity')->after('type');
    });
}

     


    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down(): void
{
        Schema::table('commands', function (Blueprint $table) {
        $table->dropColumn(['type', 'quantity']);
      });
}
}
