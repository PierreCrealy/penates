<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $firstToExpireSoon = Product::with(['storages'])
                                        ->orderBy('expired_at', 'ASC')
                                        ->orderByDesc('quantity')
                                        ->first();

        return Inertia::render('stock', compact('firstToExpireSoon'));
    }
}
