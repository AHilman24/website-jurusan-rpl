<?php

namespace Database\Seeders;

use App\Models\Categorie;
use App\Models\Project;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         $categories = Categorie::all();

        // Jika belum ada kategori, buat dulu 3 contoh
        if ($categories->count() === 0) {
            $categories = collect([
                Categorie::create(['name' => 'Web Application', 'slug' => 'web-application']),
                Categorie::create(['name' => 'Mobile Application', 'slug' => 'mobile-application']),
                Categorie::create(['name' => 'Internet of Things', 'slug' => 'internet-of-things']),
                Categorie::create(['name' => 'UI/UX Design', 'slug' => 'ui-ux-design']),
                Categorie::create(['name' => 'Desktop Application', 'slug' => 'desktop-application']),
                Categorie::create(['name' => 'Game Application', 'slug' => 'game-application']),
            ]);
        }

        $techStacks = [
            ['Laravel', 'React', 'Tailwind'],
            ['Flutter', 'Firebase'],
            ['Vue.js', 'Express', 'MongoDB'],
            ['Next.js', 'TypeScript', 'Prisma'],
            ['Laravel', 'Livewire', 'Alpine.js'],
        ];

        foreach (range(1, 10) as $i) {
            $category = $categories->random();

            Project::create([
                'title' => "Project {$i}",
                'categorie_id' => $category->id,
                'description' => fake()->paragraph(3),
                'tech_stack' => json_encode($techStacks[array_rand($techStacks)]),
                'link_preview' => "https://example{$i}.vercel.app",
                'github_link' => "https://github.com/hilmanagustian/project{$i}",
                'thumbnail' => "https://picsum.photos/seed/project{$i}/600/400",
                'status' => fake()->randomElement(['draft', 'published']),
            ]);
        }
    }
}
