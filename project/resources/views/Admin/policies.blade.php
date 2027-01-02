<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>jis food admin panale</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
     <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
      <link rel="stylesheet" href="{{ asset('public/css/Admin/Common.css') }}">
     <meta name="csrf-token" content="{{ csrf_token() }}">
    <script src="{{ asset('public/tinymce/tinymce.min.js') }}"></script>

    <script>
      tinymce.init({
        selector: '.description',
        license_key: 'gpl',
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


<div class="container-fluid py-4">

    {{-- Page Header --}}
    <div class="d-flex justify-content-between align-items-center mb-4">

        <div>
            <h4 class="fw-bold mb-1">Policy Management</h4>
            <p class="text-muted mb-0">
                Manage your website policies and legal information.
            </p>
        </div>

        <button class="btn btn-primary px-4"
            data-bs-toggle="modal"
            data-bs-target="#policyModal"
            onclick="resetPolicyForm()">

            <i class="bi bi-plus-lg me-1"></i>
            Add New Policy

        </button>

    </div>

    {{-- Statistics --}}
    <div class="row g-3 mb-4">

        <div class="col-md-4">
            <div class="card border-0 shadow-sm">
                <div class="card-body">
                    <div class="text-muted small">Total Policies</div>
                    <h3 class="fw-bold mb-0">
                        {{ $policies->count() }}
                    </h3>
                </div>
            </div>
        </div>

        <div class="col-md-4">
            <div class="card border-0 shadow-sm">
                <div class="card-body">
                    <div class="text-muted small">Active Policies</div>
                    <h3 class="fw-bold text-success mb-0">
                        {{ $policies->where('status', 1)->count() }}
                    </h3>
                </div>
            </div>
        </div>

        <div class="col-md-4">
            <div class="card border-0 shadow-sm">
                <div class="card-body">
                    <div class="text-muted small">Inactive Policies</div>
                    <h3 class="fw-bold text-danger mb-0">
                        {{ $policies->where('status', 0)->count() }}
                    </h3>
                </div>
            </div>
        </div>

    </div>

    {{-- Policy Table --}}
    <div class="card border-0 shadow-sm">

        <div class="card-header bg-white py-3">
            <h6 class="fw-bold mb-0">All Policies</h6>
        </div>

        <div class="card-body p-0">

            <div class="table-responsive">

                <table class="table table-hover align-middle mb-0">

                    <thead class="table-light">
                        <tr>
                            <th class="ps-3">#</th>
                            <th>Policy</th>
                            <th>URL Slug</th>
                            <th>Status</th>
                            <th>Updated</th>
                            <th class="text-end pe-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        @forelse($policies as $key => $policy)

                            <tr id="policy-row-{{ $policy->id }}">

                                <td class="ps-3">
                                    {{ $key + 1 }}
                                </td>

                                <td>
                                    <div class="d-flex align-items-center gap-2">

                                        @if($policy->image)
                                            <img
                                                src="{{ asset($policy->image) }}"
                                                width="45"
                                                height="45"
                                                class="rounded object-fit-cover"
                                                alt="{{ $policy->title }}">
                                        @else
                                            <div class="bg-light rounded d-flex align-items-center justify-content-center"
                                                style="width:45px;height:45px">
                                                <i class="bi bi-file-text fs-4 text-secondary"></i>
                                            </div>
                                        @endif

                                        <div>
                                            <div class="fw-semibold">
                                                {{ $policy->title }}
                                            </div>

                                            <small class="text-muted">
                                                {{ Str::limit($policy->short_description, 45) }}
                                            </small>
                                        </div>

                                    </div>
                                </td>

                                <td>
                                    <small class="text-muted">
                                        /policy/{{ $policy->slug }}
                                    </small>
                                </td>

                                <td>
                                    <span class="badge {{ $policy->status ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger' }}">
                                        {{ $policy->status ? 'Active' : 'Inactive' }}
                                    </span>
                                </td>

                                <td>
                                    <small>
                                        {{ \Carbon\Carbon::parse($policy->updated_at)->format('d M Y') }}
                                    </small>
                                </td>

                                <td class="text-end pe-3">

                                    <button class="btn btn-sm btn-light border"
                                        onclick="editPolicy({{ $policy->id }})"
                                        title="Edit">
                                        <i class="bi bi-pencil"></i>
                                    </button>

                                    <button class="btn btn-sm btn-light border"
                                        onclick="changePolicyStatus({{ $policy->id }})"
                                        title="Change Status">
                                        <i class="bi bi-arrow-repeat"></i>
                                    </button>

                                    <button class="btn btn-sm btn-light border text-danger"
                                        onclick="deletePolicy({{ $policy->id }})"
                                        title="Delete">
                                        <i class="bi bi-trash"></i>
                                    </button>

                                </td>

                            </tr>

                        @empty

                            <tr>
                                <td colspan="6" class="text-center py-5">

                                    <i class="bi bi-file-earmark-text display-5 text-muted"></i>

                                    <h6 class="mt-3">No Policies Found</h6>

                                    <p class="text-muted small mb-0">
                                        Create your first website policy.
                                    </p>

                                </td>
                            </tr>

                        @endforelse

                    </tbody>

                </table>

            </div>

        </div>

    </div>

</div>


{{-- Add / Edit Modal --}}
<div class="modal fade" id="policyModal" tabindex="-1">

    <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">

        <div class="modal-content border-0 shadow">

            <div class="modal-header">

                <div>
                    <h5 class="modal-title fw-bold" id="policyModalTitle">
                        Create New Policy
                    </h5>

                    <small class="text-muted">
                        Add your website policy information.
                    </small>
                </div>

                <button type="button"
                    class="btn-close"
                    data-bs-dismiss="modal"></button>

            </div>

            <form id="policyForm" enctype="multipart/form-data">

                <div class="modal-body">

                    <input type="hidden" name="id" id="policy_id">

                    {{-- Basic Information --}}
                    <h6 class="fw-bold mb-3">General Information</h6>

                    <div class="mb-3">

                        <label class="form-label">
                            Policy Title *
                        </label>

                        <input type="text"
                            class="form-control"
                            name="title"
                            id="policy_title"
                            placeholder="Enter policy title"
                            required>

                    </div>

                    <div class="mb-3">

                        <label class="form-label">
                            URL Slug
                        </label>

                        <input type="text"
                            class="form-control"
                            name="slug"
                            id="policy_slug"
                            placeholder="privacy-policy">

                        <small class="text-muted">
                            Leave empty to generate automatically.
                        </small>

                    </div>

                    <div class="mb-3">

                        <label class="form-label">
                            Short Description
                        </label>

                        <textarea
                            class="form-control"
                            name="short_description"
                            id="policy_short_description"
                            rows="2"
                            maxlength="500"
                            placeholder="Write a short description"></textarea>

                    </div>

                    <div class="mb-3">

                        <label class="form-label">
                            Full Description *
                        </label>

                        <textarea
                            class="form-control"
                            name="description"
                            id="policy_description"
                            rows="10"
                            placeholder="Write complete policy information..."
                            required></textarea>

                    </div>

                    <hr>

                    {{-- Image --}}
                    <h6 class="fw-bold mb-3">Featured Image</h6>

                    <div class="mb-3">

                        <input type="file"
                            class="form-control"
                            name="image"
                            id="policy_image"
                            accept="image/jpeg,image/png,image/webp">

                        <small class="text-muted">
                            Maximum 5 MB. Image will be compressed automatically.
                        </small>

                        <div class="mt-3">

                            <img id="policyImagePreview"
                                src=""
                                class="rounded border d-none"
                                style="width:130px;height:90px;object-fit:cover"
                                alt="Policy preview">

                        </div>

                    </div>

                    <hr>

                    {{-- SEO --}}
                    <h6 class="fw-bold mb-3">SEO Information</h6>

                    <div class="mb-3">

                        <label class="form-label">
                            Meta Title
                        </label>

                        <input type="text"
                            class="form-control"
                            name="meta_title"
                            id="policy_meta_title"
                            maxlength="255"
                            placeholder="SEO meta title">

                    </div>

                    <div class="mb-3">

                        <label class="form-label">
                            Meta Description
                        </label>

                        <textarea
                            class="form-control"
                            name="meta_description"
                            id="policy_meta_description"
                            rows="3"
                            maxlength="1000"
                            placeholder="SEO meta description"></textarea>

                    </div>

                    {{-- Status --}}
                    <div class="mb-3">

                        <label class="form-label">
                            Policy Status
                        </label>

                        <select
                            class="form-select"
                            name="status"
                            id="policy_status">

                            <option value="1">Active</option>
                            <option value="0">Inactive</option>

                        </select>

                    </div>

                </div>

                <div class="modal-footer">

                    <button type="button"
                        class="btn btn-light border"
                        data-bs-dismiss="modal">
                        Cancel
                    </button>

                    <button type="submit"
                        class="btn btn-primary px-4"
                        id="savePolicyBtn">

                        Save Policy

                    </button>

                </div>

            </form>

        </div>

    </div>

</div>

@endsection


@push('scripts')

<script src="{{ asset('js/Admin/Policy.js') }}"></script>

@endpush

    <script src="https://code.jquery.com/jquery-3.7.1.min.js" integrity="sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=" crossorigin="anonymous"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
    <script src="{{ asset('public/js/Admin/policies.js') }}"></script>
  </body>
</html>
