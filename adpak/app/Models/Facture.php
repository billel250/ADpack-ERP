<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Facture extends Model
{
    use HasFactory;

    protected $fillable = [
        'client_id',
        'reference',
        'subtotal_ht',
        'tva_rate',
        'tva_amount',
        'total_amount', // TTC
        'paid_amount',
        'status',
        'user_id',
    ];

    protected $casts = [
        'subtotal_ht' => 'decimal:2',
        'tva_amount' => 'decimal:2',
        'total_amount' => 'decimal:2',
        'paid_amount' => 'decimal:2',
        'created_at' => 'datetime:Y-m-d',
        'updated_at' => 'datetime:Y-m-d',
    ];

    /*
    |--------------------------------------------------------------------------
    | Relations
    |--------------------------------------------------------------------------
    */

    public function client()
    {
        return $this->belongsTo(Client::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function commands()
    {
        return $this->belongsToMany(Command::class, 'facture_commands')
            ->withPivot('price_unit', 'command_amount')
            ->withTimestamps();
    }

    public function payments()
    {
        return $this->hasMany(Payment::class);
    }

    /*
    |--------------------------------------------------------------------------
    | Helpers
    |--------------------------------------------------------------------------
    */

    public function getRemainingAttribute()
    {
        return round($this->total_amount - $this->paid_amount, 2);
    }
}
