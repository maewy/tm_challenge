<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\JobOffer;
use Inertia\Inertia;

class JobOfferController extends Controller
{
    public function index()
    {
        $jobs = JobOffer::with('company')
            ->latest()
            ->paginate(10);

        return Inertia::render('JobOffers/Index', ['JobOffers' => $jobs]);
    }

    public function show(JobOffer $jobOffer)
    {
        return Inertia::render('JobOffers/Show', ['JobOffer' => $jobOffer]);
    }
}
