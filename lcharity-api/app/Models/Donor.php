<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Donor extends Model
{
    use HasUuids;

    protected $fillable = [
        'auth_id',
        'identity_type',
        'name',
        'tax_id',
        'phone',
        'email',
        'address',
        'line_uid',
        'preferences',
    ];

    protected function casts(): array
    {
        return [
            'preferences' => 'array',
        ];
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'auth_id');
    }

    public function donations()
    {
        return $this->hasMany(Donation::class);
    }

    public function materialDonations()
    {
        return $this->hasMany(MaterialDonation::class);
    }
}
