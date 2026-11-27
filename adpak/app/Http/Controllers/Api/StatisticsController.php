<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Command;
use App\Models\Facture;

class StatisticsController extends Controller
{
    public function index(Request $request)
    {
        $startDate = $request->input('start_date');
        $endDate = $request->input('end_date');

        $commandsQuery = Command::query();
        $facturesQuery = Facture::query();

        if ($startDate && $endDate) {
            $commandsQuery->whereBetween('updated_at', [$startDate . ' 00:00:00', $endDate . ' 23:59:59']);
            $facturesQuery->whereBetween('updated_at', [$startDate . ' 00:00:00', $endDate . ' 23:59:59']);
        } elseif ($startDate) {
            $commandsQuery->whereDate('updated_at', '>=', $startDate);
            $facturesQuery->whereDate('updated_at', '>=', $startDate);
        } elseif ($endDate) {
            $commandsQuery->whereDate('updated_at', '<=', $endDate);
            $facturesQuery->whereDate('updated_at', '<=', $endDate);
        }

        // Données financières globales
        $totalTTC = (float)$facturesQuery->sum('total_amount');
        $totalPaid = (float)$facturesQuery->sum('paid_amount');
        $totalDebt = max(0, $totalTTC - $totalPaid);

        // Calculer la croissance (par rapport aux 30 derniers jours)
        $prevMonthPaid = Facture::whereBetween('updated_at', [
            now()->subDays(60)->format('Y-m-d'), 
            now()->subDays(30)->format('Y-m-d')
        ])->sum('paid_amount');
        
        $currentMonthPaid = Facture::whereDate('updated_at', '>=', now()->subDays(30))->sum('paid_amount');
        $growth = $prevMonthPaid > 0 ? (($currentMonthPaid - $prevMonthPaid) / $prevMonthPaid) * 100 : 0;

        // Sparkline des 7 derniers jours
        $sparkline = [];
        for ($i = 6; $i >= 0; $i--) {
            $date = now()->subDays($i)->format('Y-m-d');
            $sparkline[] = (float)Facture::whereDate('updated_at', $date)->sum('paid_amount');
        }

        // Nombres par statut
        $paidCount = (clone $facturesQuery)->where('status', 'paid')->count();
        $partialCount = (clone $facturesQuery)->where('status', 'partial')->count();
        $unpaidCount = (clone $facturesQuery)->where('status', 'unpaid')->count();

        return response()->json([
            'commands_count' => $commandsQuery->count(),
            'total_revenue' => $totalPaid,
            'total_potential' => $totalTTC,
            'total_debt' => $totalDebt,
            'growth' => round($growth, 1),
            'sparkline' => $sparkline,
            
            'paid_count' => $paidCount,
            'partial_count' => $partialCount,
            'unpaid_count' => $unpaidCount,
            'success_rate' => $facturesQuery->count() > 0 ? round(($paidCount / $facturesQuery->count()) * 100, 1) : 0,
            
            'financial_breakdown' => [
                ['name' => 'Encaissé', 'value' => (float)$totalPaid, 'color' => '#10b981'],
                ['name' => 'Dette', 'value' => (float)$totalDebt, 'color' => '#ef4444'],
            ]
        ]);
    }
}
