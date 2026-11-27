<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Client extends Model
{
    use HasFactory;

    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'phone',
        'company',
        'nif',
        'address'
    ];

    // علاقة الزبون مع الطلبيات
    public function commands()
    {
        return $this->hasMany(Command::class);
    }

    // علاقة الزبون مع الفواتير
    public function factures()
    {
        return $this->hasMany(Facture::class);
    }
}
