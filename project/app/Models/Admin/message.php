<?php

namespace App\Models\Admin;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;


use App\Models\User; 
use App\Models\Product; 
use App\Models\Order;


class message extends Model
{

    use HasFactory, SoftDeletes;
    
    protected $table = 'message';
  
    protected $fillable = [
        'uuid',
        'guest_uuid',
        'guest_id',
        'user_id',
        'product_id',
        'current_price',
        'requested_price',
        'Message',
        'Attachment',
        'status',
        'approved_price',
        'admin_uuid',
        'admin_note',
        'responded_at',
    ];

 

    /**
     * Customer
     */
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
    // Message.php model e
    public function attachments() {
        return $this->hasMany(Attachment::class, 'Message_uuid', 'uuid');
    }
    /**
     * Admin
     */
    public function admin()
    {
        return $this->belongsTo(admin::class, 'admin_id');
    }

    
    
    /**
     * Product
     */
    public function productForId()
    {
        return $this->belongsTo(Product::class, 'product_id');
    }

    public function product()
      {
          return $this->belongsTo(Product::class);
      }

    /**
     * Order
     */
    public function order()
    {
        return $this->belongsTo(Order::class);
    }

}
