<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Student;

class StudentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Student::orderBy('id','desc')->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $r)
    {
        $r->validate([
            'first_name'=>'required',
            'last_name'=>'required',
            'email'=>'required|email|unique:students',
        ]);
        $student = Student::create($r->only(['first_name','last_name','email','course','year_level']));
        return response()->json($student,201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        return Student::findOrFail($id);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $r, $id)
    {
        $student = Student::findOrFail($id);
        $r->validate([
            'first_name'=>'required',
            'last_name'=>'required',
            'email'=>"required|email|unique:students,email,{$id}",
        ]);
        $student->update($r->only(['first_name','last_name','email','course','year_level']));
        return response()->json($student);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        Student::findOrFail($id)->delete();
        return response()->json(['message'=>'Deleted']);
    }
}
