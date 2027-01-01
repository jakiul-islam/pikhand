<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;

class AboutController extends Controller
{
    public function index()
    {
        $about = DB::table('about_pages')
            ->where('status', 1)
            ->first();

        if (!$about) {
            abort(404);
        }

        return view('Frontend.about', compact('about'));
    }
}