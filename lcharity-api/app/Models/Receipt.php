<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Receipt extends Model
{
    use HasUuids;

    protected $fillable = [
        'donation_id',
        'receipt_no',
        'issue_date',
        'is_uploaded_tax',
        'pdf_url',
    ];

    protected function casts(): array
    {
        return [
            'issue_date' => 'date',
            'is_uploaded_tax' => 'boolean',
        ];
    }

    public function donation()
    {
        return $this->belongsTo(Donation::class);
    }
}
