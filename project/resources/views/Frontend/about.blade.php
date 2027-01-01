<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta id='mata_title'>
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="description" content=''>
    <link rel="icon" type="image/x-icon" href="{{ asset('storage/' . $webseo->favicon) }}">
   <title>{{ $webseo->meta_title }}</title>

  <meta name="description" content="{{ $webseo->meta_description }}">
  <meta name="keywords" content="{{ $webseo->meta_keywords }}">
  <link rel="canonical" href="{{ $webseo->canonical_url }}">
  <meta name="robots" content="{{ $webseo->robots_meta }}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="{{ $webseo->meta_title }}">
  <meta property="og:description" content="{{ $webseo->meta_description }}">
  <meta property="og:url" content="{{ $webseo->canonical_url }}">
  <meta property="og:image" content="{{ asset('storage/' . $webseo->og_image) }}">

    
   <link rel="stylesheet" href="{{ asset('css/about.css') }}">
   <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
    <!-- swiper css link -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css"/>
 
 </head>
 <body>
    @include("Frontend.include.header")
  
  
</head>
<body>

  <section class="about-section">
    <img src="/storage/{{$webInfo->logo}}" alt="Picklet Logo" class='weblogo'>
  
  
  </section>

    
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
    <script src="https://code.jquery.com/jquery-3.7.1.min.js" integrity="sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=" crossorigin="anonymous"></script>
    <script>
      FetchCarts();
      usershownotise();
    </script>
    @include("Frontend.include.foter2")
    @include("Frontend.include.foter")
</body>