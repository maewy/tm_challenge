<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreJobOfferRequest;
use App\Http\Requests\UpdateJobOfferRequest;
use App\Models\JobOffer;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;

class JobOfferController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $jobs = JobOffer::where('company_id', auth()->user()->company_id)
            ->latest()
            ->paginate(3);

        return Inertia::render('auth/JobOffers/Index', [
            'jobs' => $jobs,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        Gate::authorize('create', JobOffer::class);

        return Inertia::render('auth/JobOffers/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreJobOfferRequest $request)
    {
        Gate::authorize('create', JobOffer::class);

        $user = request()->user();

        $data = $request->validated();

        $jobOffer = DB::transaction(function () use ($data, $user) {

            $jobOffer = new JobOffer([
                'title' => $data['title'],
                'description' => $data['description'],
                'due_to' => $data['due_to'],
                'location' => $data['location'],
            ]);

            $jobOffer->company_id = auth()->user()->company_id;
            $jobOffer->user()->associate($user);
            $jobOffer->save();

            return $jobOffer;
        });

        return redirect()
            ->route('my-jobs.show', $jobOffer)
            ->with('success', 'Stellenausschreibung erfolgreich erstellt.');
    }

    /**
     * Display the specified resource.
     */
    public function show(JobOffer $jobOffer)
    {
        $jobOffer->load('company');

        return Inertia::render('auth/JobOffers/Show', [
            'job' => $jobOffer,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(JobOffer $jobOffer)
    {
        Gate::authorize('update', $jobOffer);

        return Inertia::render('auth/JobOffers/Edit', [
            'job' => $jobOffer,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateJobOfferRequest $request, JobOffer $jobOffer)
    {

        Gate::authorize('update', $jobOffer);

        $data = $request->validated();

        DB::transaction(function () use ($data, $jobOffer) {
            $jobOffer->update([
                'title' => $data['title'],
                'description' => $data['description'],
                'due_to' => $data['due_to'],
                'location' => $data['location'],
            ]);
        });

        return redirect()
            ->route('my-jobs.show', $jobOffer)
            ->with('message', 'Stellenausschreibung erfolgreich aktualisiert.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(JobOffer $jobOffer)
    {
        Gate::authorize('delete', $jobOffer);

        $jobOffer->delete();

        return redirect()
            ->route('my-jobs.index')
            ->with('message', 'Stellenausschreibung erfolgreich gelöscht.');

    }
}
