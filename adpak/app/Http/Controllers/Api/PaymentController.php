<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Facture;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PaymentController extends Controller
{
    public function store(Request $request, $factureId)
    {
        $facture = Facture::findOrFail($factureId);

        //  منع الدفع إذا كانت الفاتورة مسددة
        if ($facture->status === 'paid') {
            return response()->json([
                'message' => 'Facture déjà payée'
            ], 403);
        }

        $remaining = $facture->total_amount - $facture->paid_amount;

        //  Validation قوية
        $request->validate([
            'amount' => [
                'required',
                'numeric',
                'min:0.01',
                function ($attr, $value, $fail) use ($remaining) {
                    if ($value > $remaining) {
                        $fail('Le montant dépasse le reste à payer');
                    }
                }
            ],
            'payment_date' => 'required|date'
        ]);

        DB::transaction(function () use ($request, $facture) {

            // ➕ حفظ الدفعة
            Payment::create([
                'facture_id'   => $facture->id,
                'amount'       => $request->amount,
                'payment_date' => $request->payment_date,
            ]);

            // ➕ تحديث المبلغ المدفوع
            $facture->paid_amount += $request->amount;

            //  منع تجاوز المبلغ بسبب rounding
            if ($facture->paid_amount > $facture->total_amount) {
                $facture->paid_amount = $facture->total_amount;
            }

            //  تحديث الحالة
            if ($facture->paid_amount <= 0) {

                $facture->status = 'created';

            } elseif ($facture->paid_amount < $facture->total_amount) {

                $facture->status = 'partial';

            } else {

                $facture->status = 'paid';

            }

            $facture->save();
        });

        return response()->json([
            'message' => 'Paiement ajouté avec succès'
        ]);
    }
}