<?php

namespace App\Models;

use Database\Factories\AddressFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $street
 * @property string $street_number
 * @property string $city
 * @property string $postal_code
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['street', 'street_number', 'city', 'postal_code'])]
class Address extends Model
{
    /** @use HasFactory<AddressFactory> */
    use HasFactory;

    public function company(): HasOne
    {
        return $this->hasOne(Company::class);
    }
}
