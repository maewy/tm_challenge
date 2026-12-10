<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\JobOffer;
use Inertia\Inertia;

class CompanyController extends Controller
{
    public function index()
    {
        $companies = Company::paginate(12);

        return Inertia::render('public/Company/Index', [
            'companies' => $companies,
        ]);
    }

    public function show(Company $company)
    {

        $company->load([
            'address',
            'jobs' => function ($query) {
                $query->latest();
            },
        ]);

        return Inertia::render('public/Company/Show', [
            'company' => $company,
        ]);
    }

    public function landing()
    {
        $jobs = JobOffer::with('company')
            ->latest()
            ->take(3)
            ->get();

        $companies = Company::latest()
            ->take(3)
            ->get();

        return Inertia::render('landing', [
            'jobs' => $jobs,
            'companies' => $companies,
        ]);
    }
}
