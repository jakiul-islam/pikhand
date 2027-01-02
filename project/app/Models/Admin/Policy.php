
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Policy extends Model
{
    // Database table name
    protected $table = 'policies';

    // Fields allowed for mass assignment
    protected $fillable = [
        'title',
        'slug',
        'short_description',
        'description',
        'image',
        'meta_title',
        'meta_description',
        'status',
    ];

    // Automatically cast status to boolean
    protected $casts = [
        'status' => 'boolean',
    ];
}
