<?php

use App\Http\Controllers\Public\CompanyController as Company;
use App\Http\Controllers\Public\JobOfferController as Job;
use Illuminate\Support\Facades\Route;

Route::get('/', [Company::class, 'landing'])->name('home');

//Public
Route::get('/companies', [Company::class, 'index'])
    ->name('companies.index');
Route::get('/companies/{company}', [Company::class, 'show'])
    ->name('companies.show');

Route::get('/jobs', [Job::class, 'index'])
    ->name('jobs.index');
Route::get('/jobs/{jobOffer}', [Job::class, 'show'])
    ->name('jobs.show');
