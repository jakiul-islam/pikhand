<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\File;
use Illuminate\Validation\Rule;

use App\Models\Admin\seo_settings;
use App\Models\Admin\page_seo;
class SeoController extends Controller
{   

    /*
    |--------------------------------------------------------------------------
    | Insert site SEO
    |--------------------------------------------------------------------------
    | নতুন পেজের SEO তথ্য Database-এ সংরক্ষণ করবে।
    | OG Image দেওয়া ঐচ্ছিক।
    */
  
    public function update_seo(request $request){
      $validateData =validator::make(
        $request->all(),
          [
            'site_name'  => 'required|string',
            'site_title'  => 'required|string',
            'site_tagline' => 'required|string',
            'default_meta_title' => 'required|string',
            'default_meta_description' => 'required|string',
            //'default_og_image' => 'required|string',
   
            'google_analytics_id'  =>'required|string',
            'google_search_console'  =>'required|string',
            'bing_webmaster'  =>'required|string',
            'schema_organization'  =>'required|string',
          ]
      );
      if($validateData->fails()){
        return response()->json([
          'ststus' => false,
          'message'=>'Validation Error Is',
          'errors' =>$validateData->errors()->all(),
        ],401);
      }else{
        if(!empty($request->default_og_image)){
          $validateUser =Validator::make(
            $request->all(),
            [
              'default_og_image' => 'required|image|mimes:jpeg,png,jpg,gif|max:10250',
            ]
          );
          if($validateUser->fails()){
            return response()->json([
              'ststus' => false,
              'message'=> "Validation errors is",
              'errors' =>$validateUser->errors()->all(),
            ],401);
          }else{
            $path = $request->file('default_og_image')->store('seo_settings', 'public');
            $editeseo_settings = seo_settings::first();
            $editeimagePath = storage_path('app/seo_settings/' . $editeseo_settings->default_og_image);
            $editeimagePathpub = public_path('seo_settings/' . $editeseo_settings->default_og_image);
            File::delete($editeimagePath);
            File::delete($editeimagePathpub);
            
            $seo_update_img = seo_settings::update([
              'default_og_image'=>$path,
            ]);
            
          }
        }


      $seo_update = seo_settings::first();
      if(!empty($request->favicon)){
        $validateData =Validator::make(
          $request->all(),
            [
              'favicon' => 'nullable|file|mimes:ico|max:1024',
            ]
        );
        if($validateData->fails()){
          return response()->json([
            'status' => false,
            'message'=> "Validation errors is",
            'errors' =>$validateData->errors()->all(),
          ],401);
        }else{

          $Edit_img_file = $request->file('favicon');
           // Storage::disk('public')->delete( $seo_update->favicon); 
           // ফাইলের আসল extension টা নাও - png হলে png, jpg হলে jpg
            $filename = 'favicon.' . $Edit_img_file ->getClientOriginalExtension();
            
            // ফোল্ডার, ফাইলের নাম, ডিস্ক
            $Newpath = $Edit_img_file->storeAs('logo', $filename, 'public');
           

           $seo_update->update([
            'favicon' => $Newpath,
          ]);
        }
      }



        
            $seo_update = seo_settings::first();
              $seo_update->update([
              'site_name'=>$request->site_name,
              'site_title'=>$request->site_title,
              'site_tagline'=>$request->site_tagline,
              'default_meta_title'=>$request->default_meta_title,
              'default_meta_description'=>$request->default_meta_description,
              'google_analytics_id' => $request->google_analytics_id,
              'google_search_console' => $request->google_search_console,
              'bing_webmaster' => $request->bing_webmaster,
              'schema_organization' => $request->schema_organization,
              'updated_at'   => now(),
            ]);
            
            
            return response()->json([
              'ststus' => true,
              'message'=>'Seo Update Successfull',
              'seo_update' =>$seo_update,
            ],200);
      }
    }
    
    /*
    |--------------------------------------------------------------------------
    | Fetch All site SEO
    |--------------------------------------------------------------------------
    | নতুন পেজের SEO তথ্য Database-এ সংরক্ষণ করবে।
    | OG Image দেওয়া ঐচ্ছিক।
    */
  
    public function fetch_seo(){
      $seo_settings = seo_settings::first();
      return response()->json([
            'ststus' => false,
            'seo_settings' => $seo_settings,
          ]);
    }
   
    /*
    |--------------------------------------------------------------------------
    | Insert Page SEO
    |--------------------------------------------------------------------------
    | নতুন পেজের SEO তথ্য Database-এ সংরক্ষণ করবে।
    | OG Image দেওয়া ঐচ্ছিক।
    */

    public function pageSEOinsert(Request $request)
    {
        // Validate incoming data
        $validator = Validator::make($request->all(), [
            'page_url' => 'required|string|max:255|unique:page_seo,page_url',
            'page_meta_title' => 'required|string|max:255',
            'page_meta_description' => 'required|string|max:500',
            'page_meta_keywords' => 'nullable|string',
            'page_og_image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:10240',
            'page_canonical_url' => 'nullable|url|max:255',
            'page_robots_meta' => [
                'required',
                Rule::in([
                    'index, follow',
                    'noindex, follow',
                    'index, nofollow',
                    'noindex, nofollow',
                ]),
            ],
        ]);

        // Return validation errors
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation error',
                'errors' => $validator->errors(),
            ], 422);
        }

        // Upload OG image if provided
        $imagePath = null;

        if ($request->hasFile('page_og_image')) {
            $imagePath = $request->file('page_og_image')
                ->store('seo_settings', 'public');
        }

        // Insert SEO information
        $pageSeo = page_seo::create([
            'page_url' => $request->page_url,
            'meta_title' => $request->page_meta_title,
            'meta_description' => $request->page_meta_description,
            'meta_keywords' => $request->page_meta_keywords,
            'og_image' => $imagePath,
            'canonical_url' => $request->page_canonical_url,
            'robots_meta' => $request->page_robots_meta,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Page SEO created successfully',
            'page_seo' => $pageSeo,
        ], 201);
    }


    /*
    |--------------------------------------------------------------------------
    | Fetch All Page SEO
    |--------------------------------------------------------------------------
    | সব Page SEO record নিয়ে আসবে।
    */

    public function page_fetch_seo()
    {
        $pageSeoSettings = page_seo::latest('id')->get();

        return response()->json([
            'status' => true,
            'page_seo_settings' => $pageSeoSettings,
        ], 200);
    }


    /*
    |--------------------------------------------------------------------------
    | Update Page SEO
    |--------------------------------------------------------------------------
    | Image পরিবর্তন করলে নতুন Image upload হবে।
    | Image পরিবর্তন না করলে পুরোনো Image থাকবে।
    */

    public function editpageSEOinsert(Request $request)
    {
        // Find existing SEO record
        $pageSeo = page_seo::find($request->id);

        if (!$pageSeo) {
            return response()->json([
                'status' => false,
                'message' => 'Page SEO record not found',
            ], 404);
        }

        // Validate update information
        $validator = Validator::make($request->all(), [
            'id' => 'required|integer',
            'page_url' => [
                'required',
                'string',
                'max:255',
                Rule::unique('page_seo', 'page_url')->ignore($pageSeo->id),
            ],
            'page_meta_title' => 'required|string|max:255',
            'page_meta_description' => 'required|string|max:500',
            'page_meta_keywords' => 'nullable|string',
            'edit_page_og_image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:10240',
            'page_canonical_url' => 'nullable|url|max:255',
            'page_robots_meta' => [
                'required',
                Rule::in([
                    'index, follow',
                    'noindex, follow',
                    'index, nofollow',
                    'noindex, nofollow',
                ]),
            ],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation error',
                'errors' => $validator->errors(),
            ], 422);
        }

        // Keep the existing image by default
        $imagePath = $pageSeo->og_image;

        // Upload new image if user selects one
        if ($request->hasFile('edit_page_og_image')) {

            $imagePath = $request->file('edit_page_og_image')
                ->store('seo_settings', 'public');

        }

        // Update database information
        $pageSeo->update([
            'page_url' => $request->page_url,
            'meta_title' => $request->page_meta_title,
            'meta_description' => $request->page_meta_description,
            'meta_keywords' => $request->page_meta_keywords,
            'og_image' => $imagePath,
            'canonical_url' => $request->page_canonical_url,
            'robots_meta' => $request->page_robots_meta,
        ]);

        // Delete old image only after successful database update
        if (
            $request->hasFile('edit_page_og_image') &&
            !empty($pageSeo->getOriginal('og_image'))
        ) {
            Storage::disk('public')->delete(
                $pageSeo->getOriginal('og_image')
            );
        }

        return response()->json([
            'status' => true,
            'message' => 'Page SEO updated successfully',
            'page_seo' => $pageSeo->fresh(),
        ], 200);
    }


    /*
    |--------------------------------------------------------------------------
    | Delete Page SEO
    |--------------------------------------------------------------------------
    | Database record এবং সংশ্লিষ্ট OG Image delete করবে।
    */

    public function deletepageSEO(Request $request)
    {
        // Validate ID
        $validator = Validator::make($request->all(), [
            'deleteid' => 'required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation error',
                'errors' => $validator->errors(),
            ], 422);
        }

        // Find SEO record
        $pageSeo = page_seo::find($request->deleteid);

        if (!$pageSeo) {
            return response()->json([
                'status' => false,
                'message' => 'Page SEO record not found',
            ], 404);
        }

        // Delete database record
        $imagePath = $pageSeo->og_image;

        $pageSeo->delete();

        // Delete associated image if exists
        if (!empty($imagePath)) {
            Storage::disk('public')->delete($imagePath);
        }

        return response()->json([
            'status' => true,
            'message' => 'Page SEO deleted successfully',
        ], 200);
    }
}

