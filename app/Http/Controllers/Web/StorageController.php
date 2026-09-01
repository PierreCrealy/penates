<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorageRequest;
use App\Models\Storage;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class StorageController extends Controller
{
    public function index()
    {
        $storages = Storage::with(['products', 'movements'])->get();

        return Inertia::render('storages/index', compact('storages'));
    }

    public function show(Storage $storage)
    {
        return Inertia::render('storages/show', compact('storage'));
    }

    public function update(StorageRequest $request, Storage $storage)
    {
        $storage->update([
            'name' => $request->input('name'),
            'slug' => Str::slug($request->input('name')),
        ]);

        $storage->products()->sync($request->input('products'));

        return Inertia::render('storages/update', compact('storage'));
    }

    public function create()
    {
        return Inertia::render('storages/create');
    }

    public function store(StorageRequest $request)
    {
        $newStorage = Storage::create([
            ...$request->validated(),
            'slug' => Str::slug($request->input('name')),
        ]);

        if ($request->input('products')) {
            $newStorage->products()->attach($request->input('products'), ['created_at' => now(), 'updated_at' => now()]);
        }

        return redirect()->route('storages.index');
    }

    public function destroy(Storage $storage)
    {
        $storage->products()->delete();
        $storage->delete();

        return redirect()->route('storages.index');
    }

}
