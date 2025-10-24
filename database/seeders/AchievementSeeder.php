<?php

namespace Database\Seeders;

use App\Models\Achievement;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AchievementSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $achievements = [
            [
                'rangking' => 'gold',
                'name' => 'Juara 1 Lomba Web Design',
                'description' => 'Meraih juara 1 dalam kompetisi desain web tingkat nasional yang diselenggarakan oleh Kemendikbud.',
                'category' => 'Web Development',
                'level' => 'Nasional',
                'date' => '2025-02-15',
                'image' => 'https://picsum.photos/seed/webdesign/600/400',
            ],
            [
                'rangking' => 'silver',
                'name' => 'Runner-up Hackathon 2025',
                'description' => 'Menjadi finalis kedua dalam ajang hackathon inovasi digital untuk pelajar se-Indonesia.',
                'category' => 'Software Development',
                'level' => 'Nasional',
                'date' => '2025-03-10',
                'image' => 'https://picsum.photos/seed/hackathon/600/400',
            ],
            [
                'rangking' => 'bronze',
                'name' => 'Juara 3 Animasi Kreatif',
                'description' => 'Membuat animasi edukatif yang mendapat juara 3 dalam lomba desain animasi tingkat provinsi.',
                'category' => 'Animation',
                'level' => 'Provinsi',
                'date' => '2024-11-28',
                'image' => 'https://picsum.photos/seed/animation/600/400',
            ],
            [
                'rangking' => 'gold',
                'name' => 'Lomba Mobile App Innovation',
                'description' => 'Mengembangkan aplikasi mobile yang membantu siswa belajar pemrograman dengan mudah.',
                'category' => 'Mobile Development',
                'level' => 'Regional',
                'date' => '2025-01-05',
                'image' => 'https://picsum.photos/seed/mobile/600/400',
            ],
            [
                'rangking' => 'silver',
                'name' => 'Lomba UI/UX Design 2025',
                'description' => 'Menjadi finalis kedua dalam kompetisi desain antarmuka pengguna tingkat nasional.',
                'category' => 'UI/UX Design',
                'level' => 'Nasional',
                'date' => '2025-04-02',
                'image' => 'https://picsum.photos/seed/uiux/600/400',
            ],
            [
                'rangking' => 'bronze',
                'name' => 'Lomba Poster Digital',
                'description' => 'Mendapatkan juara 3 dalam lomba poster digital bertema teknologi ramah lingkungan.',
                'category' => 'Graphic Design',
                'level' => 'Sekolah',
                'date' => '2024-08-19',
                'image' => 'https://picsum.photos/seed/poster/600/400',
            ],
            [
                'rangking' => 'gold',
                'name' => 'Kompetisi Coding Tingkat Provinsi',
                'description' => 'Memenangkan kompetisi coding dengan membuat sistem informasi akademik sederhana.',
                'category' => 'Programming',
                'level' => 'Provinsi',
                'date' => '2024-09-25',
                'image' => 'https://picsum.photos/seed/coding/600/400',
            ],
            [
                'rangking' => 'silver',
                'name' => 'Game Development Challenge',
                'description' => 'Membuat game edukatif untuk anak-anak dengan konsep belajar interaktif.',
                'category' => 'Game Development',
                'level' => 'Regional',
                'date' => '2025-05-12',
                'image' => 'https://picsum.photos/seed/game/600/400',
            ],
            [
                'rangking' => 'bronze',
                'name' => 'Lomba IoT Smart Home',
                'description' => 'Membangun sistem IoT rumah pintar menggunakan mikrokontroler ESP32.',
                'category' => 'Internet of Things',
                'level' => 'Sekolah',
                'date' => '2024-10-10',
                'image' => 'https://picsum.photos/seed/iot/600/400',
            ],
            [
                'rangking' => 'gold',
                'name' => 'AI Innovation Award',
                'description' => 'Mengembangkan model AI untuk mendeteksi tingkat stres siswa berdasarkan pola aktivitas digital.',
                'category' => 'Artificial Intelligence',
                'level' => 'Nasional',
                'date' => '2025-06-20',
                'image' => 'https://picsum.photos/seed/ai/600/400',
            ],
        ];

        foreach ($achievements as $data) {
            Achievement::create($data);
        }
    }
}
