<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    use HasFactory;

    protected $fillable = [
        'facture_id',
        'amount',
        'payment_date',
    ];

    protected $casts = [
        'payment_date' => 'datetime:Y-m-d',
    ];

    public function facture()
    {
        return $this->belongsTo(Facture::class);
    }
}
