<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Command extends Model
{
    use HasFactory;

    protected $fillable = [
        'client_id',
        'reference',
        'command_date',
        'status',
        'type',
        'quantity',
        'is_read',
        'trip_status',
        'delivery_method',
        'transmission_status',
        'dispatch_date',
        'dispatch_method',
        'user_id',
    ];

    protected $casts = [
        'command_date' => 'date',
        'dispatch_date' => 'date',
    ];

    // Client
    public function client()
    {
        return $this->belongsTo(Client::class);
    }

    // User
    public function user()
    {
        return $this->belongsTo(User::class);
    }
    // Products
    public function products()
    {
        return $this->belongsToMany(Product::class, 'command_product')
            ->withPivot('quantity_used', 'price_unit', 'tva_rate', 'unit_of_measure')
            ->withTimestamps();
    }

    // Factures
    public function factures()
    {
        return $this->belongsToMany(Facture::class, 'facture_commands')
            ->withPivot('price_unit', 'command_amount')
            ->withTimestamps();
    }
}
