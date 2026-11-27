<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FactureCommand extends Model
{
    use HasFactory;

    protected $fillable = [
        'facture_id',
        'command_id',
        'price_unit',
        'command_amount',
    ];

    public function facture()
    {
        return $this->belongsTo(Facture::class);
    }

    public function command()
    {
        return $this->belongsTo(Command::class);
    }
}
