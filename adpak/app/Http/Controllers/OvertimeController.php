<?php

namespace App\Http\Controllers;

use App\Models\Overtime;
use Illuminate\Http\Request;

class OvertimeController extends Controller
{
    public function index()
    {
        return Overtime::with('employee')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'date' => 'required|date',
            'hours' => 'required|numeric|min:0.5',
            'price' => 'nullable|numeric|min:0',
            'reason' => 'nullable|string',
        ]);

        $overtime = Overtime::create($data);
        
        $overtime->employee->update(['status' => 'active']);

        return response()->json($overtime, 201);
    }

    public function destroy($id)
    {
        Overtime::findOrFail($id)->delete();
        return response()->json(['message' => 'Heures supplémentaires supprimées']);
    }
}
