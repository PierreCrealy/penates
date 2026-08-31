<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\GroceryRequest;
use App\Http\Requests\MovementRequest;
use App\Models\Grocery;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class GroceryController extends Controller
{
    public function index()
    {
        $groceries = Grocery::orderBy('checked', 'ASC')->orderBy('name', 'ASC')->get();

        return Inertia::render('shopping-list', compact('groceries'));
    }


    public function update(GroceryRequest $request, Grocery $grocery)
    {
        $data = [
            'name'    => $request->input('name'),
            'checked' => $request->input('checked'),
        ];

        $grocery->update($data);

        return redirect()->route('groceries.index');
    }

    public function store(GroceryRequest $request)
    {
        $data = [
            'name'    => $request->input('name'),
            'checked' => $request->input('checked'),
        ];

        Grocery::create($data);

        return redirect()->route('groceries.index');
    }

    public function destroy(Grocery $grocery)
    {
        $grocery->delete();

        return redirect()->route('groceries.index');
    }

    public function destroyAll()
    {
        Grocery::truncate();

        return redirect()->route('groceries.index');
    }

}
