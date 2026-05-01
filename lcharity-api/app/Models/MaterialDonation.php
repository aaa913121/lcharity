<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class MaterialDonation extends Model
{
    use HasUuids;

    protected $fillable = [
        'request_id',
        'donor_id',
        'quantity',
        'status',
        'images',
        'logistics_code',
        'admin_notes',
    ];

    protected function casts(): array
    {
        return [
            'images' => 'array',
        ];
    }

    public function request()
    {
        return $this->belongsTo(MaterialRequest::class, 'request_id');
    }

    public function donor()
    {
        return $this->belongsTo(Donor::class);
    }
}
