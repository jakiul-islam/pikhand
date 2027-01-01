<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;

use App\Models\Admin\about_page;
use App\Models\Admin\product_subcategories;
use App\Models\Admin\category_product;
use App\Models\Admin\categories;

class AboutController extends Controller
{
    public function index()
    {
        $about = about_page::where('status', 1)
            ->first();
         $Categoryall = categories::get();
        $subcategoryall = product_subcategories::get();
 

      
        if (!$about) {
            abort(404);
        }

        return view('Frontend.about', [
            'about'=> $about,
            'Categoryall' => $Categoryall,
            'subcategoryall' =>  $subcategoryall,
   
            ]);
    }
}