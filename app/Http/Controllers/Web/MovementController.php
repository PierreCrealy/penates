<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\MovementRequest;
use App\Models\Movement;
use App\Models\Product;
use App\Models\Storage;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MovementController extends Controller
{
    public function index()
    {
        $movements = Movement::with(['product'])
                                ->orderBy('created_at', 'DESC')
                                ->get();

        $products = Product::query()->orderBy('name')->get();
        $storages = Storage::query()->orderBy('name')->get();

        return Inertia::render('movements/index', compact('movements', 'products', 'storages'));
    }

    public function show(Movement $movement)
    {
        return Inertia::render('movements/show', compact('movement'));
    }

    public function update(MovementRequest $request, Movement $movement)
    {
        $movement->update($request->validated());

        return redirect()->route('movements.index');
    }

    public function create()
    {
        $products = Product::query()->orderBy('name')->get();
        $storages = Storage::query()->orderBy('name')->get();

        return Inertia::render('movements/create', compact('products', 'storages'));
    }

    public function store(MovementRequest $request)
    {
        $before = Product::findOrFail($request->integer('product_id'))
                            ->movements()
                            ->sum('quantity');

        Movement::create([
            ...$request->validated(),
            'before' => $before,
            'after'  => $before + $request->float('quantity'),
        ]);

        return redirect()->route('movements.index');
    }

    public function destroy(Movement $movement)
    {
        $movement->delete();

        return redirect()->route('movements.index');
    }

}
