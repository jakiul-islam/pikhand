<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Cookie;


use App\Services\ImageService;

use App\Models\Admin\adminModels;
use App\Models\Admin\message;
use App\Models\Admin\product;
use App\Models\Admin\Attachment;
use App\Models\User;
use App\Models\order;


class messageController  extends Controller
{
    public function create(request $request , ImageService $imageService ){
      $validate_message =Validator::make(
        $request->all(),
          [
            'messageInput'          => 'required|string',
            'sender'                => 'required|string',
          ]
      );
      if($validate_message->fails()){
        return response()->json([
          'status' => false,
          'message'=>'Validation Error Is',
          'errors' =>$validate_message->errors()->all(),
        ],401);
      }else{

         if(! session()->has('user_id') ){
           if(request()->hasCookie('user_guest_uuid')){
             $data = json_decode(
                  request()->cookie('user_guest_uuid'),
                  true
              );
             $gust_uuid_for_DB = $data['guest_uuid'];
             $guestId = $data['guest_id'];
           }else{
             $gust_uuid_for_DB = Str::uuid()->toString();

              $lastNumber = message::whereNotNull('guest_id')
                  ->selectRaw(
                      "MAX(CAST(SUBSTRING_INDEX(guest_id, '#', -1) AS UNSIGNED)) as number"
                  )
                  ->value('number');
          
              $guestNumber = max(1000, (int) $lastNumber) + 1;

             
                $data = [
                    'guest_id' => 'Guest #' . $guestNumber,
                    'guest_uuid' => $gust_uuid_for_DB
                ];

             

              Cookie::queue(
               'user_guest_uuid',
               json_encode($data),
                 43200
              );
              
             
              $guestId = 'Guest #' . $guestNumber ;
             
         }

      }
        
            $uuid = Str::uuid()->toString();
 
            $User_message = message::create([
            'uuid'    => $uuid,
            'Message' => $request->messageInput,
        
            ...(session()->has('user_id')
                ? ['user_id' => session('user_id')]
                : [
                    'guest_uuid' => $gust_uuid_for_DB,
                    'guest_id'   => $guestId,
                ]
            ),
        ]);

            $new_uuid = $User_message->uuid;

        
           if ($request->hasFile('myltipulImg')) {
            foreach ($request->file('myltipulImg') as $file) {
              // Validate each file
              $validateFile = Validator::make(
                ['file' => $file],
                [
                  'file' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:20480', // 20MB
                ]
              );
              if ($validateFile->fails()) {
                return response()->json([
                  'status' => false,
                  'message' => 'Validation Error on File',
                  'errors' => $validateFile->errors()->all(),
                ], 401);
              }
              // Store file
              
    
                $Imgpath = $imageService->upload(
                    $file,
                    'Attachment',
                    1200,
                    80
                  );

               $Attachment_uuid = Str::uuid()->toString();
              
              // Insert into database
              Attachment::create([
                'uuid'       => $Attachment_uuid,
                'Message_uuid' => $new_uuid,
                'Attachment' => $Imgpath,
              ]);
            }
          
          } 

        
        return response()->json([
          'status' => true,
          'message'=>'Message insert Successfull',
          'user_message' =>$User_message,
        ],200);
      }
    }

  
    //fetch message user section
    public function index(){

       if(session()->has('user_id') ){
          $user_id =  session('user_id');
          $Message = message::with('attachments')->where('user_id', $user_id)->get();
        }else{
          if(request()->hasCookie('user_guest_uuid')){
            $indexdata = json_decode(
                  request()->cookie('user_guest_uuid'),
                  true
              );
             $gust_uuid_for_index = $indexdata['guest_uuid'] ?? null;
             if ($gust_uuid_for_index) {
               $Message = message::with('attachments')->where('guest_uuid', $gust_uuid_for_index)->get();
             }else{
               $Message = collect();
             }
          }
        }




      return response()->json([
        'message' => $Message,
      ]);
      
    }
  
  
}