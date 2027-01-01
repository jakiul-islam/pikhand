<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    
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

    
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
     <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
        <link rel="stylesheet" href="{{ asset('public/css/Admin/Common.css') }}">

     <meta name="csrf-token" content="{{ csrf_token() }}">
    <script src="{{ asset('tinymce/tinymce.min.js') }}"></script>

    <script>
      tinymce.init({
        selector: '.description',
        plugins: 'autolink lists link image charmap preview anchor searchreplace visualblocks code fullscreen insertdatetime media table help wordcount',
        toolbar: 'undo redo | bold italic underline strikethrough | link image media table | alignleft aligncenter alignright alignjustify | numlist bullist | removeformat',
        setup: function (editor) {
          editor.on('change', function () {
            tinymce.triggerSave(); // Ensures textarea updates with editor content
          });
        }
      });
    </script>
  </head>

  <body>
   @include("Admin.Include.Header")
    <div class="main-contain">
      <div class="name-2">
        <h1>Insert about</h1>
        <h3 class="name-1">
        </h3>
        <button class="edit-button" type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#name">
           about
        </button>
      </div>
       <!-- prodect show table -->
    <div id="showAboutPage"></div>

  </div>
   <!-- all model site -->
   <!-- Modal -->
      <div class="container-fluid">

    <div class="d-flex justify-content-between align-items-center mb-4">

        <div>
            <h4>About Page Management</h4>
            <p class="text-muted">
                Manage your website about page content.
            </p>
        </div>

        <button type="button"
            class="btn btn-primary"
            id="aboutUpdateBtn">
            <i class="bi bi-save"></i>
            Save Changes
        </button>

    </div>

    <form id="aboutForm">

        @csrf

        <!-- General Information -->

        <div class="card mb-4">

            <div class="card-header">
                <h5 class="mb-0">General Information</h5>
            </div>

            <div class="card-body">

                <div class="mb-3">
                    <label>About Title</label>

                    <input type="text"
                        name="title"
                        class="form-control"
                        value="{{ $about->title ?? '' }}">
                </div>

                <div class="mb-3">
                    <label>Subtitle</label>

                    <input type="text"
                        name="subtitle"
                        class="form-control"
                        value="{{ $about->subtitle ?? '' }}">
                </div>

                <div class="mb-3">
                    <label>Description</label>

                    <textarea name="description"
                        class="form-control"
                        rows="5">{{ $about->description ?? '' }}</textarea>
                </div>

            </div>

        </div>


        <!-- Hero Image -->

        <div class="card mb-4">

            <div class="card-header">
                <h5 class="mb-0">Hero Section</h5>
            </div>

            <div class="card-body">

                <label>Hero Image</label>

                <input type="file"
                    name="hero_image"
                    class="form-control"
                    accept="image/*">

                @if(!empty($about?->hero_image))
                    <img
                        src="{{ asset('storage/'.$about->hero_image) }}"
                        width="180"
                        class="mt-3 rounded">
                @endif

            </div>

        </div>


        <!-- Our Story -->

        <div class="card mb-4">

            <div class="card-header">
                <h5 class="mb-0">Our Story</h5>
            </div>

            <div class="card-body">

                <div class="mb-3">
                    <label>Story Title</label>

                    <input type="text"
                        name="story_title"
                        class="form-control"
                        value="{{ $about->story_title ?? '' }}">
                </div>

                <div class="mb-3">
                    <label>Story Description</label>

                    <textarea name="story_description"
                        class="form-control"
                        rows="6">{{ $about->story_description ?? '' }}</textarea>
                </div>

                <label>Story Image</label>

                <input type="file"
                    name="story_image"
                    class="form-control"
                    accept="image/*">

                @if(!empty($about?->story_image))
                    <img
                        src="{{ asset('storage/'.$about->story_image) }}"
                        width="180"
                        class="mt-3 rounded">
                @endif

            </div>

        </div>


        <!-- Mission -->

        <div class="card mb-4">

            <div class="card-header">
                <h5 class="mb-0">Our Mission</h5>
            </div>

            <div class="card-body">

                <input type="text"
                    name="mission_title"
                    class="form-control mb-3"
                    placeholder="Mission Title"
                    value="{{ $about->mission_title ?? '' }}">

                <textarea name="mission_description"
                    class="form-control"
                    rows="4">{{ $about->mission_description ?? '' }}</textarea>

            </div>

        </div>


        <!-- Vision -->

        <div class="card mb-4">

            <div class="card-header">
                <h5 class="mb-0">Our Vision</h5>
            </div>

            <div class="card-body">

                <input type="text"
                    name="vision_title"
                    class="form-control mb-3"
                    placeholder="Vision Title"
                    value="{{ $about->vision_title ?? '' }}">

                <textarea name="vision_description"
                    class="form-control"
                    rows="4">{{ $about->vision_description ?? '' }}</textarea>

            </div>

        </div>


        <!-- Status -->

        <div class="card mb-4">

            <div class="card-body">

                <label>
                    <input type="checkbox"
                        name="status"
                        value="1"
                        {{ ($about?->status ?? true) ? 'checked' : '' }}>

                    Publish About Page
                </label>

            </div>

        </div>

    </form>

</div>
    <script src="https://code.jquery.com/jquery-3.7.1.min.js" integrity="sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=" crossorigin="anonymous"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
    
    <script src="{{ asset('public/js/Admin/common.js') }}"></script>
    <script src="{{ asset('public/js/Admin/About.js') }}"></script>

  </body>
</html>
