<?php

namespace Database\Factories;

use App\Models\Company;
use App\Models\JobOffer;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<JobOffer>
 */
class JobOfferFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->jobTitle(),
            'description' => fake()->paragraphs(3, true),
            'due_to' => fake()->dateTimeBetween('now', '+3 months'),
            'location' => fake()->city(),
            'company_id' => Company::factory(),
            'user_id' => User::factory(),
        ];
    }
}
