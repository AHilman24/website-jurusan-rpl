<?php

namespace Database\Seeders;

use App\Models\Categorie;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorieSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            'Web Application',
            'Mobile Application',
            'Game Application',
            'UI/UX Design',
            'Internet of Things',
            'Desktop Application',
        ];

        foreach ($categories as $name) {
            Categorie::create([
                'name' => $name,
                'slug' => Str::slug($name),
            ]);
        }
    }
}
