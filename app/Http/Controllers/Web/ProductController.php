<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProductRequest;
use App\Models\Product;
use App\Models\Storage;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index(?Storage $storage = null)
    {
        $products   = Product::with(['movements', 'storages'])
                            ->when($storage, fn($query) => $query->whereHas('storages', fn($query) => $query->where('storage_id', $storage->id)))
                            ->get();

        $storages   = Storage::query()->orderBy('name')->get();
        $currentStorage = $storage ?? null;

        return Inertia::render('products/index', compact('products', 'storages', 'currentStorage'));
    }

    public function show(Product $product)
    {
        return Inertia::render('products/show', compact('product'));
    }

    public function update(ProductRequest $request, Product $product)
    {
        $product->update($request->validated());

        if ($request->input('storage_id')) {
            //$product->storages()->detach();
            $product->storages()->sync($request->input('storage_id'), ['created_at' => now(), 'updated_at' => now()]);
        }

        return redirect()->route('products.index', ['storage' => $request->input('storage_id')]);
    }

    public function create()
    {
        return Inertia::render('products/create');
    }

    public function store(ProductRequest $request)
    {
        $newProduct = Product::create([
            ...$request->validated(),
        ]);

        if ($request->input('storage_id')) {
            $newProduct->storages()->attach($request->input('storage_id'), ['created_at' => now(), 'updated_at' => now()]);
        }

        if ($request->input('quantity')) {
            $newProduct->movements()->create([
                'product_id' => $newProduct->id,
                'storage_id' => $request->input('storage_id'),
                'quantity'   => $request->input('quantity'),
                'before'     => 0,
                'after'      => $request->input('quantity'),
            ]);
        }

        return redirect()->route('products.index', ['storage' => $request->input('current_storage_id') ?? null]);
    }

    public function destroy(Product $product)
    {
        $storage = $product->storages->first();
        $product->delete();

        return redirect()->route('products.index', ['storage' => $storage]);
    }

}
