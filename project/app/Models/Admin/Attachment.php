<?php

namespace App\Models\Admin;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;


use App\Models\Admin\message; 


class Attachment extends Model
{

    use HasFactory, SoftDeletes;
    
    protected $table = 'Attachment';
  
    protected $fillable = [
        'uuid',
        'Message_uuid',
        'Attachment',
        'status',
        'responded_at',
    ];

 

    /**
     * Message
     */
    public function message()
    {
        return $this->belongsTo(message::class, 'Message_uuid');
    }

}
