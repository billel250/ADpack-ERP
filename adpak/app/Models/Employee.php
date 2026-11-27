<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Employee extends Model
{
    use HasFactory;

    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'phone',
        'address',
        'date_of_birth',
        'hire_date',
        'position',
        'salary',
        'status'
    ];

    public function absences()
    {
        return $this->hasMany(Absence::class);
    }

    public function overtimes()
    {
        return $this->hasMany(Overtime::class);
    }
}
