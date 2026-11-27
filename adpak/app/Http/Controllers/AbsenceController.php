<?php

namespace App\Http\Controllers;

use App\Models\Absence;
use Illuminate\Http\Request;

class AbsenceController extends Controller
{
    public function index()
    {
        return Absence::with('employee')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'type' => 'required|string',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'reason' => 'nullable|string',
        ]);

        $absence = Absence::create($data);
        
        // Automatiquement changer le statut de l'employé à 'inactive'
        $absence->employee->update(['status' => 'inactive']);

        return response()->json($absence->load('employee'), 201);
    }

    public function destroy($id)
    {
        $absence = Absence::findOrFail($id);
        $employee = $absence->employee;
        
        $absence->delete();

        // Une fois l'absence supprimée, on remet l'employé en 'actif'
        $employee->update(['status' => 'active']);

        return response()->json(['message' => 'Absence supprimée, statut employé mis à jour']);
    }
}
