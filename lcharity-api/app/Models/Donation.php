<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Donation extends Model
{
    use HasUuids;

    protected $fillable = [
        'donor_id',
        'campaign_id',
        'amount',
        'payment_method',
        'status',
        'transaction_id',
        'recurring',
        'offline_transfer_proof',
    ];

    protected function casts(): array
    {
        return [
            'recurring' => 'boolean',
        ];
    }

    public function donor()
    {
        return $this->belongsTo(Donor::class);
    }

    public function campaign()
    {
        return $this->belongsTo(Campaign::class);
    }

    public function receipt()
    {
        return $this->hasOne(Receipt::class);
    }
}
