<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class MaterialRequest extends Model
{
    use HasUuids;

    protected $fillable = [
        'campaign_id',
        'item_name',
        'description',
        'target_qty',
        'current_qty',
        'unit',
        'is_urgent',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'is_urgent' => 'boolean',
            'is_active' => 'boolean',
        ];
    }

    public function campaign()
    {
        return $this->belongsTo(Campaign::class);
    }

    public function materialDonations()
    {
        return $this->hasMany(MaterialDonation::class, 'request_id');
    }
}
