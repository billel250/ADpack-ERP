<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'unit_of_measure',
        'category',
        'quantity',
        'purchase_price',
        'sale_price',
        'sale_price_kg',
        'sale_price_piece',
        'alert_quantity',
    ];

    protected $appends = ['is_low'];

    public function getIsLowAttribute()
    {
        return $this->quantity <= $this->alert_quantity;
    }

    // علاقة المنتج بالطلبيات
    public function commands()
    {
        return $this->belongsToMany(Command::class, 'command_product')
                    ->withPivot('quantity_used', 'price_unit', 'unit_of_measure')
                    ->withTimestamps();
    }
}
