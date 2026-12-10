<?php

use App\Http\Controllers\Auth\CompanyController as AuthCompany;
use App\Http\Controllers\Auth\JobOfferController as AuthJob;
use App\Http\Controllers\Public\AuthController as Auth;
use App\Http\Controllers\Public\CompanyController as Company;
use App\Http\Controllers\Public\JobOfferController as Job;
use Illuminate\Support\Facades\Route;

Route::get('/', [Company::class, 'landing'])->name('home');

Route::get('/register', [Auth::class, 'showRegister'])->name('register');
Route::post('/register', [Auth::class, 'register']);

Route::get('/login', [Auth::class, 'showLogin'])->name('login');
Route::post('/login', [Auth::class, 'login'])->middleware('throttle:5,1');

Route::get('/companies', [Company::class, 'index'])
    ->name('companies.index');
Route::get('/companies/{company}', [Company::class, 'show'])
    ->name('companies.show');

Route::get('/jobs', [Job::class, 'index'])
    ->name('jobs.index');
Route::get('/jobs/{jobOffer}', [Job::class, 'show'])
    ->name('jobs.show');

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [Auth::class, 'dashboard'])->name('dashboard');
    Route::post('/logout', [Auth::class, 'logout'])->name('logout');

    Route::prefix('my-company')->group(function () {
        Route::get('/', [AuthCompany::class, 'show'])->name('my-company.show');
        Route::get('/edit', [AuthCompany::class, 'edit'])->name('edit');
        Route::put('/', [AuthCompany::class, 'update'])->name('update');
    });
    Route::prefix('my-jobs')->name('my-jobs.')->group(function () {

        Route::get('/', [AuthJob::class, 'index'])->name('index');
        Route::get('/create', [AuthJob::class, 'create'])->name('create');
        Route::post('/', [AuthJob::class, 'store'])->name('store');
        Route::get('/{jobOffer}/edit', [AuthJob::class, 'edit'])->name('edit');
        Route::put('/{jobOffer}', [AuthJob::class, 'update'])->name('update');
        Route::delete('/{jobOffer}', [AuthJob::class, 'destroy'])->name('destroy');
        Route::get('/{jobOffer}', [AuthJob::class, 'show'])->name('show');
    });
});
