<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\File;

use App\Services\ImageService;


use App\Models\Admin\web_logo;


class WebLogoController extends Controller
{
  public function insertWebLogo(request $request , ImageService $imageService){
      $validateData =Validator::make(
        $request->all(),
          [
            'webName'     => 'required',
          ]
      );
      if($validateData->fails()){
        return response()->json([
          'status' => false,
          'message'=>'Validation Error Is',
          'errors' =>$validateData->errors()->all(),
        ],401);
      }else{
        $chack = web_logo::count();
        $logo = web_logo::first();
        
        if($chack > 0){
          if( isset($request->Web_Logo)){
            
            $file = $request->file('Web_Logo');

            // ফাইলের আসল extension টা নাও - png হলে png, jpg হলে jpg
            $filename = 'logo.' . $file->getClientOriginalExtension();
            
            // ফোল্ডার, ফাইলের নাম, ডিস্ক
            $Newpath = $file->storeAs('logo', $filename, 'public');
           
            
            
            $editeimagePath = storage_path('app/public/' . $logo->logo);
            File::delete($editeimagePath);
            
            $logo->update([
              'name'      =>$request->webName,
              'logo'      =>$Newpath,
            ]);
            
            return response()->json([
              'status' => true,
              'message'=>dd($request->hasFile('Web_Logo'), $request->file('Web_Logo'), $request->all()),
            ],200);
            
          }else{
            $logo->update([
              'name'      =>$request->webName,
            ]);
            
            return response()->json([
              'status' => true,
              'message'=>'name update Successfull',
            ],200);
          }
        }else{
            $file = $request->file('Web_Logo');

            // ফাইলের আসল extension টা নাও - png হলে png, jpg হলে jpg
            $filename = 'logo.' . $file->getClientOriginalExtension();
            
            // ফোল্ডার, ফাইলের নাম, ডিস্ক
            $path = $file->storeAs('logo', $filename, 'public');
           
    
          $user = web_logo::create([
            'name'        =>$request->webName,
            'logo'         =>$path,
          ]);
          
          return response()->json([
            'status' => true,
            'message'=>dd($request->hasFile('Web_Logo'), $request->file('Web_Logo'), $request->all()),
          ],200);
          
        }
      }
    }
    //fetch brands
    public function fetchweblogo(){
        $webLogo = web_logo::first();
        return response()->json($webLogo);
    }

}
