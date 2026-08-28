<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class GroceryRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'name'    => ['required'],
            'checked' => ['required'],
        ];
    }
}
