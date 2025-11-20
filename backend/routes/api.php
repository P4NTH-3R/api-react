<?php
use App\Http\Controllers\Api\StudentController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

Route::post('/register',[AuthController::class,'register']);
Route::post('/login',[AuthController::class,'login']);

// Sanctum CSRF cookie route is handled by the package at /sanctum/csrf-cookie

Route::middleware('auth:sanctum')->group(function(){
    Route::get('/user',[AuthController::class,'me']);
    Route::post('/logout',[AuthController::class,'logout']);

    Route::apiResource('students', StudentController::class);
});
