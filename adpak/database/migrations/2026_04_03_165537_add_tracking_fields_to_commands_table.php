<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddTrackingFieldsToCommandsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('commands', function (Blueprint $table) {
            $table->string('trip_status')->default('pas_encore');
            $table->string('delivery_method')->nullable();
            $table->string('transmission_status')->default('en_attente');
            $table->date('dispatch_date')->nullable();
            $table->string('dispatch_method')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('commands', function (Blueprint $table) {
            $table->dropColumn(['trip_status', 'delivery_method', 'transmission_status', 'dispatch_date', 'dispatch_method']);
        });
    }
}
