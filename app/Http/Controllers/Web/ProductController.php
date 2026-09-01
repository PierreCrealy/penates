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
        $or_storage = $storage ?? null;

        return Inertia::render('products/index', compact('products', 'storages', 'or_storage'));
    }

    public function show(Product $product)
    {
        return Inertia::render('products/show', compact('product'));
    }

    public function update(ProductRequest $request, Product $product)
    {
        $data = [
            'name'       => $request->input('name'),
            'expired_at' => $request->input('expired_at'),
        ];

        $product->update($data);
        $product->storages()->sync($request->input('storages'));

        return Inertia::render('products/update', compact('product'));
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

        return redirect()->route('products.index', ['storage' => $request->input('or_storage_id') ?? null]);
    }

    public function destroy(Product $product)
    {
        $storage = $product->storages->first();
        $product->delete();

        return redirect()->route('products.index', ['storage' => $storage]);
    }

}
