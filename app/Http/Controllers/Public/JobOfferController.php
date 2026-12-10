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
            ->paginate(12);

        return Inertia::render('public/JobOffers/Index', [
            'jobs' => $jobs,
        ]);
    }

    public function show(JobOffer $jobOffer)
    {
        $jobOffer->load('company');

        return Inertia::render('public/JobOffers/Show', [
            'job' => $jobOffer,
        ]);
    }
}
