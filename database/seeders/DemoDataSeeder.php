<?php

namespace Database\Seeders;

use App\Models\Address;
use App\Models\Company;
use App\Models\JobOffer;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DemoDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach (range(1, 20) as $i) {
            $address = Address::factory()->create();

            $company = Company::factory()->create([
                'address_id' => $address->id,
            ]);

            $users = User::factory()
                ->count(5)
                ->create([
                    'company_id' => $company->id,
                ]);

            foreach (range(1, 5) as $j) {
                JobOffer::factory()->create([
                    'company_id' => $company->id,
                    'user_id' => $users->random()->id,
                ]);
            }
        }
    }
}
