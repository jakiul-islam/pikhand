<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;
use App\Services\ImageService;

use App\Models\Admin\about_page;



class AboutController extends Controller
{
    // Admin About Page
    public function index()
    {
        $about = about_page::first();

        return view('Admin.about', compact('about'));
    }

    // Get About Data
    public function show()
    {
        $about = DB::table('about_pages')->first();

        return response()->json([
            'status' => true,
            'about' => $about
        ]);
    }

    // Update About Data
    public function update(
        Request $request,
        ImageService $imageService
    ) {
        $validator = Validator::make(
            $request->all(),
            [
                'title' => 'nullable|string|max:255',
                'subtitle' => 'nullable|string|max:255',
                'description' => 'nullable|string',

                'story_title' => 'nullable|string|max:255',
                'story_description' => 'nullable|string',

                'mission_title' => 'nullable|string|max:255',
                'mission_description' => 'nullable|string',

                'vision_title' => 'nullable|string|max:255',
                'vision_description' => 'nullable|string',

                'hero_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
                'story_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',

                'status' => 'nullable|boolean',
            ]
        );

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $about = DB::table('about_pages')->first();

        $data = $request->only([
            'title',
            'subtitle',
            'description',
            'story_title',
            'story_description',
            'mission_title',
            'mission_description',
            'vision_title',
            'vision_description',
        ]);

        $data['status'] = $request->boolean('status');

        // Hero Image
        if ($request->hasFile('hero_image')) {

            $newImage = $imageService->upload(
                $request->file('hero_image'),
                'about',
                1600,
                80
            );

            if ($about?->hero_image) {
                Storage::disk('public')->delete(
                    $about->hero_image
                );
            }

            $data['hero_image'] = $newImage;
        }

        // Story Image
        if ($request->hasFile('story_image')) {

            $newImage = $imageService->upload(
                $request->file('story_image'),
                'about',
                1200,
                80
            );

            if ($about?->story_image) {
                Storage::disk('public')->delete(
                    $about->story_image
                );
            }

            $data['story_image'] = $newImage;
        }

        if ($about) {

            DB::table('about_pages')
                ->where('id', $about->id)
                ->update(array_merge($data, [
                    'updated_at' => now()
                ]));

        } else {

            $data['created_at'] = now();
            $data['updated_at'] = now();

            DB::table('about_pages')->insert($data);
        }

        return response()->json([
            'status' => true,
            'message' => 'About page updated successfully'
        ]);
    }
}