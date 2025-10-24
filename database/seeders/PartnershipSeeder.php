<?php

namespace Database\Seeders;

use App\Models\Partnership;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PartnershipSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $companies = [
            [
                'name' => 'Telkom Indonesia',
                'logo' => 'https://upload.wikimedia.org/wikipedia/commons/5/57/Telkom_Indonesia_2013_logo.svg',
                'website' => 'https://www.telkom.co.id/',
            ],
            [
                'name' => 'Gojek',
                'logo' => 'https://upload.wikimedia.org/wikipedia/commons/0/02/Gojek_logo_2020.svg',
                'website' => 'https://www.gojek.com/',
            ],
            [
                'name' => 'Tokopedia',
                'logo' => 'https://upload.wikimedia.org/wikipedia/commons/9/99/Tokopedia_Logo.svg',
                'website' => 'https://www.tokopedia.com/',
            ],
            [
                'name' => 'Traveloka',
                'logo' => 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Traveloka_Logo.svg',
                'website' => 'https://www.traveloka.com/',
            ],
            [
                'name' => 'Bank BCA',
                'logo' => 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Logo_Bank_Central_Asia.svg',
                'website' => 'https://www.bca.co.id/',
            ],
            [
                'name' => 'Pertamina',
                'logo' => 'https://upload.wikimedia.org/wikipedia/commons/d/df/Pertamina_Logo.svg',
                'website' => 'https://www.pertamina.com/',
            ],
            [
                'name' => 'Indosat Ooredoo Hutchison',
                'logo' => 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Indosat_Ooredoo_Hutchison_logo.svg',
                'website' => 'https://www.ioh.co.id/',
            ],
            [
                'name' => 'Shopee Indonesia',
                'logo' => 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Shopee_logo.svg',
                'website' => 'https://shopee.co.id/',
            ],
            [
                'name' => 'Bukalapak',
                'logo' => 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Bukalapak_logo_2020.svg',
                'website' => 'https://www.bukalapak.com/',
            ],
            [
                'name' => 'XL Axiata',
                'logo' => 'https://upload.wikimedia.org/wikipedia/commons/0/06/XL_Axiata_logo.svg',
                'website' => 'https://www.xl.co.id/',
            ],
        ];

        foreach ($companies as $company) {
            Partnership::create($company);
        }
    }
}
