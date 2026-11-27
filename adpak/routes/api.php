<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Api\ClientController;
use App\Http\Controllers\Api\CommandController;
use App\Http\Controllers\Api\FactureController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\AbsenceController;
use App\Http\Controllers\OvertimeController;

// Authentication
Route::post('/register', [RegisterController::class, 'register']);
Route::post('/login', [LoginController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Read access for commands
    Route::middleware('role:admin,gestionnaire,financier')->group(function () {
        Route::get('/commands/latest-ref', [CommandController::class, 'latestRef']);
        Route::get('/commands/unread-count', [CommandController::class, 'unreadCount']);
        Route::get('commands', [CommandController::class, 'index']);
        Route::get('commands/{id}', [CommandController::class, 'show']);
    });

    // Admin & Gestionnaire
    Route::middleware('role:admin,gestionnaire')->group(function () {
        Route::apiResource('clients', ClientController::class);
        
        Route::apiResource('commands', CommandController::class)->except(['index', 'show']);
        Route::post('/commands/{id}/send', [CommandController::class, 'send']);
        Route::post('/commands/{id}/products', [CommandController::class, 'attachProducts']);
        Route::put('/commands/{id}/tracking', [CommandController::class, 'updateTracking']);
        
        Route::get('/products/low-stock-count', [ProductController::class, 'lowStockCount']);
        Route::apiResource('products', ProductController::class);
    });

    // Admin & Financier
    Route::middleware('role:admin,financier')->group(function () {
        Route::get('/factures/latest-ref', [FactureController::class, 'latestRef']);
        Route::apiResource('factures', FactureController::class);
        Route::get('/factures/{id}/pdf', [FactureController::class, 'generatePDF']);
        
        Route::post('/payments/{factureId}', [PaymentController::class, 'store']);

        // Employees, Absences & Overtimes
        Route::apiResource('employees', EmployeeController::class);
        Route::apiResource('absences', AbsenceController::class);
        Route::apiResource('overtimes', OvertimeController::class);
    });

    // Admin only
    Route::middleware('role:admin')->group(function () {
        Route::get('/statistics', [\App\Http\Controllers\Api\StatisticsController::class, 'index']);
        Route::get('/users', [UserController::class, 'index']);
        Route::put('/users/{id}/role', [UserController::class, 'updateRole']);
        Route::put('/users/{id}', [UserController::class, 'update']);
        Route::delete('/users/{id}', [UserController::class, 'destroy']);
    });
});
