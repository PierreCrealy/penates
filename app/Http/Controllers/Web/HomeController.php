<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $firstToExpireSoon = Product::query()
                                ->with(['storages', 'movements'])
                                ->withSum('movements', 'quantity')
                                ->having('movements_sum_quantity', '>', 0)
                                ->orderBy('expired_at')
                                ->orderByDesc('movements_sum_quantity')
                                ->first();

        return Inertia::render('stock', compact('firstToExpireSoon'));
    }
}
