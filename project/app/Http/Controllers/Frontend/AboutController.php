<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;

use App\Models\Admin\about_page;
class AboutController extends Controller
{
    public function index()
    {
        $about = about_page::where('status', 1)
            ->first();


      
        if (!$about) {
            abort(404);
        }

        return view('Frontend.about', [
                    'about'
            ]);
    }
}