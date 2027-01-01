<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('about_pages', function (Blueprint $table) {
        $table->id();

        $table->string('title')->nullable();
        $table->string('subtitle')->nullable();

        $table->longText('description')->nullable();

        $table->string('story_title')->nullable();
        $table->longText('story_description')->nullable();

        $table->string('mission_title')->nullable();
        $table->longText('mission_description')->nullable();

        $table->string('vision_title')->nullable();
        $table->longText('vision_description')->nullable();

        $table->json('values')->nullable();

        $table->string('hero_image')->nullable();
        $table->string('story_image')->nullable();

        $table->boolean('status')->default(true);

        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('about_pages');
    }
};
