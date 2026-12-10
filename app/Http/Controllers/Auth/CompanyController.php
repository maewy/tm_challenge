<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\UpdateCompanyRequest;
use App\Models\Company;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;

class CompanyController extends Controller
{
    /**
     * Display the specified resource.
     */
    public function show()
    {
        $company = auth()->user()->company()
            ->with(['address', 'jobs'])
            ->firstOrFail();

        Gate::authorize('view', $company);

        return Inertia::render('auth/Company/Show', [
            'company' => $company,
            'canUpdate' => auth()->user()->can('update', $company),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit()
    {
        $company = auth()->user()->company()
            ->with('address')
            ->firstOrFail();

        Gate::authorize('update', $company);

        return Inertia::render('auth/Company/Edit', [
            'company' => $company,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCompanyRequest $request)
    {
        $company = auth()->user()->company()
            ->with('address')
            ->firstOrFail();

        Gate::authorize('update', $company);

        $data = $request->validated();

        DB::transaction(function () use ($data, $company) {
            $company->update([
                'name' => $data['name'],
                'profile' => $data['profile'] ?? null,
            ]);

            if ($company->address) {
                $company->address->update([
                    'street' => $data['street'],
                    'city' => $data['city'],
                    'street_number' => $data['street_number'],
                    'postal_code' => $data['postal_code'],
                ]);
            }
        });

        return redirect()
            ->route('my-company.show')
            ->with('success', 'Unternehmen erfolgreich aktualisiert.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Company $company)
    {
        Gate::authorize('delete', $company);

        $company->delete();

        return redirect()
            ->route('home')
            ->with('success', 'Unternehmen erfolgreich gelöscht.');
    }
}
