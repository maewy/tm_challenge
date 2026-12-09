<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class RegisterRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'username' => 'required|min:3|max:255|unique:users',
            'first_name' => 'nullable|max:255',
            'last_name' => 'nullable|max:255',
            'profile' => 'nullable|min:20|max:1000',
            'email' => 'required|email|max:255|unique:users',
            'password' => 'required|min:8|confirmed',
            'create_company' => 'required|boolean',

            'company_id' => 'required_if:create_company,false|nullable|exists:companies,id',

            'company_name' => 'required_if:create_company,true|nullable|string|max:255|unique:companies,name',
            'company_profile' => 'nullable|string|max:255',

            'street' => 'required_if:create_company,true|nullable|string|max:255',
            'street_number' => 'required_if:create_company,true|nullable|string|max:50',
            'postal_code' => 'required_if:create_company,true|nullable|string|max:20',
            'city' => 'required_if:create_company,true|nullable|string|max:255',
        ];
    }

    public function attributes(): array
    {
        return [
            'username' => 'Benutzername',
            'first_name' => 'Vorname',
            'last_name' => 'Nachname',
            'profile' => 'Profilbeschreibung',
            'email' => 'E-Mail-Adresse',
            'password' => 'Passwort',
            'password_confirmation' => 'Passwortbestätigung',
            'create_company' => 'Unternehmenserstellung',
            'company_id' => 'Unternehmen',
            'company_name' => 'Unternehmensname',
            'company_profile' => 'Unternehmensbeschreibung',
            'street' => 'Straße',
            'street_number' => 'Hausnummer',
            'postal_code' => 'Postleitzahl',
            'city' => 'Ort',
        ];
    }

    public function messages(): array
    {
        return [
            'required' => 'Das Feld :attribute ist erforderlich.',
            'required_if' => 'Das Feld :attribute ist erforderlich.',
            'nullable' => '',
            'min' => ':attribute muss mindestens :min Zeichen lang sein.',
            'max' => ':attribute darf maximal :max Zeichen lang sein.',
            'unique' => ':attribute ist bereits vergeben.',
            'exists' => 'Das ausgewählte :attribute existiert nicht.',
            'email' => 'Bitte gib eine gültige :attribute ein.',
            'confirmed' => ':attribute stimmt nicht mit der Bestätigung überein.',
            'boolean' => 'Die Auswahl für :attribute ist ungültig.',
            'username.unique' => 'Dieser Benutzername ist bereits vergeben.',
            'email.unique' => 'Diese E-Mail-Adresse wird bereits verwendet.',
            'company_name.unique' => 'Dieser Unternehmensname ist bereits vergeben.',
        ];
    }


}
