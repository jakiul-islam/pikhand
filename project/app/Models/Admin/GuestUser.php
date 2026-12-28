<?php

namespace  App\Models\Admin;

use Illuminate\Database\Eloquent\Model;

class GuestUser extends Model
{   
   protected $table = 'guest_users';
    protected $fillable = [
        'guest_uuid',
        'ip_address',
        'session_id',
        'user_agent',
        'last_activity_at',
    ];

    protected function casts(): array
    {
        return [
            'last_activity_at' => 'datetime',
        ];
    }
}
