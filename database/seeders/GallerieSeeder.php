<?php

namespace Database\Seeders;

use App\Models\Galerie;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class GallerieSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $events = [
            [
                'title' => 'Seminar Teknologi Digital 2025',
                'image' => 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
                'description' => 'Acara seminar yang membahas tren teknologi digital dan inovasi di era industri 4.0.',
                'date' => '2025-02-10',
            ],
            [
                'title' => 'Workshop Pengembangan Aplikasi Laravel & React',
                'image' => 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80',
                'description' => 'Pelatihan intensif untuk membangun aplikasi fullstack menggunakan Laravel dan ReactJS.',
                'date' => '2025-03-05',
            ],
            [
                'title' => 'Lomba Desain UI/UX Nasional',
                'image' => 'https://images.unsplash.com/photo-1581092334393-8b9b69d2f3f9?auto=format&fit=crop&w=800&q=80',
                'description' => 'Kompetisi antar pelajar untuk menciptakan desain antarmuka yang menarik dan fungsional.',
                'date' => '2025-04-20',
            ],
            [
                'title' => 'Pameran Karya IT Club',
                'image' => 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
                'description' => 'Pameran hasil karya siswa berupa proyek IoT, aplikasi mobile, dan website kreatif.',
                'date' => '2025-05-18',
            ],
            [
                'title' => 'Coding Bootcamp 2025',
                'image' => 'https://images.unsplash.com/photo-1537432376769-00a1f4e8686f?auto=format&fit=crop&w=800&q=80',
                'description' => 'Pelatihan pemrograman intensif selama satu minggu untuk meningkatkan skill praktis peserta.',
                'date' => '2025-06-10',
            ],
            [
                'title' => 'Pelatihan IoT dan Smart Device',
                'image' => 'https://images.unsplash.com/photo-1581093588401-22b203c52e23?auto=format&fit=crop&w=800&q=80',
                'description' => 'Kegiatan edukatif membangun perangkat pintar berbasis Internet of Things menggunakan Arduino & ESP32.',
                'date' => '2025-07-25',
            ],
            [
                'title' => 'Festival Teknologi Inovatif 2025',
                'image' => 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=800&q=80',
                'description' => 'Ajang inovasi dan ide kreatif dari pelajar untuk menjawab tantangan teknologi masa depan.',
                'date' => '2025-08-12',
            ],
        ];

        foreach ($events as $event) {
            Galerie::create($event);
        }
    }
}
