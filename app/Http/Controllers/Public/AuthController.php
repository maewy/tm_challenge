<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\RegisterRequest;
use App\Models\Address;
use App\Models\Company;
use App\Models\JobOffer;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function index() {}

    public function showRegister()
    {
        return Inertia::render('auth/register', [
            'companies' => Company::select('id', 'name')
                ->orderBy('name')
                ->get(),
        ]);
    }

    public function showLogin()
    {
        return Inertia::render('auth/login');
    }

    public function register(RegisterRequest $request)
    {
        $data = $request->validated();

        $user = DB::transaction(function () use ($data) {
            if ($data['create_company']) {
                $address = Address::create([
                    'street' => $data['street'],
                    'street_number' => $data['street_number'],
                    'postal_code' => $data['postal_code'],
                    'city' => $data['city'],
                ]);

                $company = Company::create([
                    'name' => $data['company_name'],
                    'profile' => $data['company_profile'],
                    'address_id' => $address->id,
                ]);

                $role = User::ROLE_ADMIN;
            } else {
                $company = Company::findOrfail($data['company_id']);

                $role = User::ROLE_EMPLOYEE;
            }

            $user = User::create([
                'username' => $data['username'],
                'first_name' => $data['first_name'],
                'last_name' => $data['last_name'],
                'profile' => $data['profile'],
                'email' => $data['email'],
                'password' => $data['password'],

            ]);

            $user->company()->associate($company);
            $user->role = $role;
            $user->save();

            return $user;
        });

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('dashboard');
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (! Auth::attempt($credentials, $request->boolean('remember'))) {
            return back()->withErrors([
                'email' => 'Email nicht gefunden.',
            ]);
        }

        $request->session()->regenerate();

        return redirect()->intended(route('dashboard'));
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }

    public function dashboard()
    {
        $user = auth()->user();

        $company = $user->company;

        $jobs = JobOffer::where('company_id', $user->company_id)
            ->latest()
            ->take(5)
            ->get();

        return Inertia::render('dashboard', [
            'company' => $company,
            'jobs' => $jobs,
        ]);
    }
}
