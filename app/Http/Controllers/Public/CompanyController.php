<?php

namespace App\Http\Controllers\Public;

use App\Models\Company;
use Inertia\Inertia;

class CompanyController
{
    public function index()
    {
        $companies = Company::paginate(10);

        return Inertia::render('Company/Index', [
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

        return Inertia::render('Company/Show', [
            'company' => $company,
        ]);
    }

}
