<?php

use App\Http\Controllers\Web\AlertController;
use App\Http\Controllers\Web\GroceryController;
use App\Http\Controllers\Web\HomeController;
use App\Http\Controllers\Web\MovementController;
use App\Http\Controllers\Web\ProductController;
use App\Http\Controllers\Web\SettingController;
use App\Http\Controllers\Web\StorageController;
use Illuminate\Support\Facades\Route;

// Route::inertia('/', 'welcome')->name('home');

Route::redirect('/', '/home');

/*
|--------------------------------------------------------------------------
| Faces recto / verso
|--------------------------------------------------------------------------
|
| Les deux faces de la pile de feuilles. Chaque face est une page Inertia
| autonome ; leur apparence (tonalite, presence de la sidebar) est declaree
| cote client dans resources/js/lib/faces.ts, indexee par nom de composant.
|
*/

Route::group(['prefix' => '', 'middleware' => []], function () {

    Route::group(['prefix' => 'home', 'as' => 'home.'], function () {
        Route::get('', [HomeController::class, 'index'])->name('index');
    });

    Route::group(['prefix' => 'products', 'as' => 'products.'], function () {
        Route::get('{storage?}', [ProductController::class, 'index'])->name('index');
        Route::get('create', [ProductController::class, 'create'])->name('create');
        Route::post('', [ProductController::class, 'store'])->name('store');
        Route::get('{product}/show', [ProductController::class, 'show'])->name('show');
        Route::put('{product}', [ProductController::class, 'update'])->name('update');
        Route::delete('{product}', [ProductController::class, 'destroy'])->name('destroy');
    });

    Route::group(['prefix' => 'movements', 'as' => 'movements.'], function () {
        Route::get('', [MovementController::class, 'index'])->name('index');
        Route::get('create', [MovementController::class, 'create'])->name('create');
        Route::post('', [MovementController::class, 'store'])->name('store');
        Route::get('{movement}/show', [MovementController::class, 'show'])->name('show');
        Route::put('{movement}', [MovementController::class, 'update'])->name('update');
        Route::delete('{movement}', [MovementController::class, 'destroy'])->name('destroy');
    });

    Route::group(['prefix' => 'storages', 'as' => 'storages.'], function () {
        Route::get('', [StorageController::class, 'index'])->name('index');
        Route::get('create', [StorageController::class, 'create'])->name('create');
        Route::post('', [StorageController::class, 'store'])->name('store');
        Route::get('{storage}/show', [StorageController::class, 'show'])->name('show');
        Route::put('{storage}', [StorageController::class, 'update'])->name('update');
        Route::delete('{storage}', [StorageController::class, 'destroy'])->name('destroy');
    });

    Route::group(['prefix' => 'groceries', 'as' => 'groceries.'], function () {
        Route::get('', [GroceryController::class, 'index'])->name('index');
        Route::post('', [GroceryController::class, 'store'])->name('store');
        Route::put('{grocery}', [GroceryController::class, 'update'])->name('update');
        Route::delete('{grocery}', [GroceryController::class, 'destroy'])->name('destroy');
        Route::delete('', [GroceryController::class, 'destroyAll'])->name('destroy-all');
    });

    Route::group(['prefix' => 'alerts', 'as' => 'alerts.'], function () {
        Route::get('', [AlertController::class, 'index'])->name('index');
        Route::put('seen-all', [AlertController::class, 'seenAll'])->name('seen-all');
        Route::put('{alert}', [AlertController::class, 'seen'])->name('seen');
    });

    Route::group(['prefix' => 'settings', 'as' => 'settings.'], function () {
        Route::get('', [SettingController::class, 'index'])->name('index');
        Route::put('', [SettingController::class, 'update'])->name('update');
        Route::put('reset', [SettingController::class, 'reset'])->name('reset');
    });
});
