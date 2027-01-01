<?php

namespace App\Models\Admin;

use Illuminate\Database\Eloquent\Model;

class about_page extends Model
{
    protected $table = 'about_pages';

    protected $fillable = [
        'title',
        'subtitle',
        'description',
        'story_title',
        'story_description',
        'mission_title',
        'mission_description',
        'vision_title',
        'vision_description',
        'values',
        'hero_image',
        'story_image',
        'status',
    ];

    protected $casts = [
        'values' => 'array',
        'status' => 'boolean',
    ];
}