
<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Policy;

class PolicyController extends Controller
{
    // Display active policy using dynamic slug
    public function index($slug)
    {
        $policy = Policy::where('slug', $slug)
            ->where('status', true)
            ->first();

        // Return 404 if policy is unavailable
        abort_if(!$policy, 404);

        return view('Frontend.policy', compact('policy'));
    }
}
