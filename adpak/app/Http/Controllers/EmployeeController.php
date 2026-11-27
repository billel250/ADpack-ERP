<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\Absence;
use Illuminate\Http\Request;
use Carbon\Carbon;

class EmployeeController extends Controller
{
    public function index()
    {
        $employees = Employee::with(['absences', 'overtimes'])->get();

        return $employees->map(function ($employee) {
            $now = Carbon::now();
            $currentMonthAbsences = $employee->absences->filter(function ($absence) use ($now) {
                $start = Carbon::parse($absence->start_date);
                $end = Carbon::parse($absence->end_date);
                // Si l'absence chevauche le mois en cours
                return $start->month <= $now->month && $start->year <= $now->year &&
                       $end->month >= $now->month && $end->year >= $now->year;
            });

            $totalDeductedDays = 0;
            foreach ($currentMonthAbsences as $absence) {
                // Seules les absences de type 'Non justifiée' entraînent une retenue sur salaire.
                if (stripos($absence->type, 'Non justifiée') === false && stripos($absence->type, 'Injustifiée') === false) {
                    continue;
                }

                $start = Carbon::parse($absence->start_date);
                $end = Carbon::parse($absence->end_date);
                $monthStart = $now->copy()->startOfMonth();
                $monthEnd = $now->copy()->endOfMonth();
                $effectiveStart = $start->lt($monthStart) ? $monthStart : $start;
                $effectiveEnd = $end->gt($monthEnd) ? $monthEnd : $end;
                $totalDeductedDays += $effectiveStart->diffInDays($effectiveEnd) + 1;
            }

            $currentMonthOvertimes = $employee->overtimes->filter(function ($overtime) use ($now) {
                $date = Carbon::parse($overtime->date);
                return $date->month == $now->month && $date->year == $now->year;
            });
            $totalOvertimeHours = $currentMonthOvertimes->sum('hours');

            $dailySalary = $employee->salary / 26;
            $hourlySalary = $dailySalary / 8;
            $deduction = round($totalDeductedDays * $dailySalary, 2);
            
            $bonus = 0;
            foreach ($currentMonthOvertimes as $ot) {
                // Si un prix manuel a été fourni, l'utiliser ; sinon utiliser le taux horaire calculé
                $rate = $ot->price ?: $hourlySalary;
                $bonus += $ot->hours * $rate;
            }
            $bonus = round($bonus, 2);
            $netSalary = round($employee->salary - $deduction + $bonus, 2);

            return [
                'id' => $employee->id,
                'first_name' => $employee->first_name,
                'last_name' => $employee->last_name,
                'email' => $employee->email,
                'phone' => $employee->phone,
                'address' => $employee->address,
                'date_of_birth' => $employee->date_of_birth,
                'hire_date' => $employee->hire_date,
                'position' => $employee->position,
                'salary' => $employee->salary,
                'status' => $employee->status,
                'absences' => $employee->absences,
                'overtimes' => $employee->overtimes,
                'absence_days_this_month' => $totalDeductedDays,
                'overtime_hours_this_month' => $totalOvertimeHours,
                'daily_rate' => round($dailySalary, 2),
                'hourly_rate' => round($hourlySalary, 2),
                'deduction' => $deduction,
                'bonus' => $bonus,
                'net_salary' => $netSalary,
                'created_at' => $employee->created_at,
                'updated_at' => $employee->updated_at,
            ];
        });
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'first_name' => 'required|string',
            'last_name' => 'required|string',
            'email' => 'required|email|unique:employees',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
            'date_of_birth' => 'nullable|date',
            'hire_date' => 'required|date',
            'position' => 'required|string',
            'salary' => 'required|numeric|min:0',
            'status' => 'in:active,inactive',
        ]);

        $employee = Employee::create($data);
        $employee->load('absences'); // Charger les absences pour la réponse

        return response()->json([
            ...$employee->toArray(),
            'absence_days_this_month' => 0,
            'deduction' => 0,
            'net_salary' => (float) $employee->salary,
        ], 201);
    }

    public function show($id)
    {
        return Employee::with('absences')->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $employee = Employee::findOrFail($id);

        $data = $request->validate([
            'first_name'    => 'sometimes|required|string|max:255',
            'last_name'     => 'sometimes|required|string|max:255',
            'email'         => 'sometimes|required|email|unique:employees,email,' . $id,
            'phone'         => 'nullable|string|max:20',
            'address'       => 'nullable|string|max:255',
            'date_of_birth' => 'nullable|date',
            'hire_date'     => 'sometimes|required|date',
            'position'      => 'sometimes|required|string|max:255',
            'salary'        => 'sometimes|required|numeric|min:0',
            'status'        => 'in:active,inactive',
        ]);

        $employee->update($data);
        return response()->json($employee);
    }

    public function destroy($id)
    {
        Employee::findOrFail($id)->delete();
        return response()->json(['message' => 'Employé supprimé']);
    }
}
