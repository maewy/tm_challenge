<?php

namespace App\Http\Controllers\Public;

use App\Models\Company;
use Inertia\Inertia;

class CompanyController
{
    public function index()
    {
        $companies = Company::all()->paginate();
        return Inertia::render('Company/Index', ['Companies' => $companies]);
    }

    public function show(Company $company)
    {
        $company = Company::all()->findOrFail($company->id);
        return Inertia::render('Company/Show', ['Company' => $company]);
    }

}
