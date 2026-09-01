<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProductRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'name'           => ['required'],
            'expired_at'     => ['required'],
            'storage_id'     => ['nullable', 'exists:storages,id'],
            'quantity'       => ['nullable', 'numeric'],
//            'storages'       => ['nullable', 'array'],
//            'storages.*.id'  => ['nullable', 'exists:storages,id'],
        ];
    }

    public function authorize(): bool
    {
        return true;
    }
}
