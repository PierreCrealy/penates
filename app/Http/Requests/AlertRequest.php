<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AlertRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'type' => ['required'],
            'product_id' => ['nullable', 'exists:products'],
            'reference' => ['required'],
            'title' => ['required'],
            'content' => ['nullable'],
            'url' => ['nullable'],
            'seen_at' => ['nullable', 'date'],
        ];
    }

    public function authorize(): bool
    {
        return true;
    }
}
