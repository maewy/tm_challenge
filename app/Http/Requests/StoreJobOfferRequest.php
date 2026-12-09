<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreJobOfferRequest extends FormRequest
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
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'due_to' => 'required|date|after:today',
            'location' => 'required|string|max:255',
            'employment_type' => 'required|string|max:255',
        ];
    }

    public function attributes(): array
    {
        return [
            'title' => 'Stellentitel',
            'description' => 'Stellenbeschreibung',
            'due_to' => 'Bewerbungsfrist',
            'location' => 'Arbeitsort',
        ];
    }

    public function messages(): array
    {
        return [
            'required' => ':attribute ist erforderlich.',
            'string' => ':attribute muss ein gültiger Text sein.',
            'max' => ':attribute darf maximal :max Zeichen enthalten.',
            'min' => ':attribute muss mindestens :min Zeichen enthalten.',
            'date' => ':attribute muss ein gültiges Datum sein.',
            'after' => ':attribute muss in der Zukunft liegen.',
        ];
    }

}
