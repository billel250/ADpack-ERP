<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Facture;
use App\Models\Command;
use Illuminate\Support\Facades\DB;
use PDF;

class FactureController extends Controller
{

    /*
    |--------------------------------------------------------------------------
    | LISTE
    |--------------------------------------------------------------------------
    */

    public function index(Request $request)
    {
        $status = $request->query('status');

        $query = Facture::with(['client', 'user']);

        switch ($status) {

            case 'created':
                $query->where('paid_amount', 0);
                break;

            case 'partial':
                $query->where('paid_amount', '>', 0)
                      ->whereColumn('paid_amount', '<', 'total_amount');
                break;

            case 'paid':
                $query->whereColumn('paid_amount', '>=', 'total_amount');
                break;
        }

        return $query->orderBy('created_at', 'desc')->get();
    }


    /*
    |--------------------------------------------------------------------------
    | ENREGISTREMENT (avec TVA)
    |--------------------------------------------------------------------------
    */

    public function store(Request $request)
    {
        $request->validate([
            'command_ids'   => 'required|array|min:1',
            'command_ids.*' => 'exists:commands,id',
            'paid_amount'   => 'nullable|numeric|min:0',
            'products'      => 'required|array|min:1',
            'products.*.product_id'   => 'required|exists:products,id',
            'products.*.command_id'   => 'required|exists:commands,id',
            'products.*.price_unit'   => 'required|numeric|min:0',
            'products.*.quantity_used'=> 'required|numeric|min:0',
            'products.*.tva_rate'     => 'required|numeric|min:0',
            'products.*.unit_of_measure' => 'nullable|string',
        ]);

        DB::transaction(function () use ($request, &$facture) {

            $firstCommand = Command::findOrFail($request->command_ids[0]);
            $client_id = $firstCommand->client_id;

            $year = date('Y');
            $lastFacture = Facture::where('reference', 'like', "$year/%")->orderBy('id','desc')->first();

            if ($lastFacture) {
                $parts = explode('/', $lastFacture->reference);
                $nextNumber = intval($parts[1]) + 1;
            } else {
                $nextNumber = 1;
            }

            $reference = $year . '/' . str_pad($nextNumber, 5, '0', STR_PAD_LEFT);

            $facture = Facture::create([
                'client_id'    => $client_id,
                'reference'    => $reference,
                'subtotal_ht'  => 0,
                'tva_amount'   => 0,
                'total_amount' => 0,
                'paid_amount'  => 0,
                'status'       => 'created',
                'user_id'      => auth()->id(),
            ]);

            $subtotalHT = 0;
            $totalTVA   = 0;

            foreach ($request->command_ids as $commandId) {

                $command = Command::with('products')->findOrFail($commandId);

                $command->update(['status' => 'envoyée']);

                $pivotPrice = 0;
                $pivotAmount = 0;

                foreach ($request->products as $prod) {

                    if ($prod['command_id'] == $commandId) {

                        $product = $command->products()->findOrFail($prod['product_id']);
                        $uom = $prod['unit_of_measure'] ?? 'Kg';

                        $lineHT  = $prod['price_unit'] * $prod['quantity_used'];
                        $lineTVA = $lineHT * ($prod['tva_rate'] / 100);

                        $subtotalHT += $lineHT;
                        $totalTVA   += $lineTVA;

                        $command->products()
                                ->wherePivot('unit_of_measure', $uom)
                                ->updateExistingPivot($product->id, [
                            'price_unit' => $prod['price_unit'],
                            'quantity_used' => $prod['quantity_used'],
                            'tva_rate' => $prod['tva_rate'],
                        ]);

                        $pivotPrice += $prod['price_unit'];
                        $pivotAmount += $lineHT;

                        $product->decrement('quantity', $prod['quantity_used']);
                    }
                }

                $facture->commands()->attach($commandId, [
                    'price_unit' => $pivotPrice,
                    'command_amount' => $pivotAmount,
                ]);
            }

            $totalTTC = round($subtotalHT + $totalTVA, 2);

            $facture->subtotal_ht  = round($subtotalHT, 2);
            $facture->tva_amount   = round($totalTVA, 2);
            $facture->total_amount = $totalTTC;

            $paid = $request->paid_amount ?? 0;

            if ($paid > $totalTTC) {
                abort(422, 'Le montant payé dépasse le total TTC');
            }

            $facture->paid_amount = $paid;

            if ($paid <= 0) {

                $facture->status = 'created';

            } elseif ($paid < $totalTTC) {

                $facture->status = 'partial';

            } else {

                $facture->paid_amount = $totalTTC;
                $facture->status = 'paid';

            }

            $facture->save();
        });

        return response()->json(
            $facture->load(['client','commands.products','payments']),
            201
        );
    }



    /*
    |--------------------------------------------------------------------------
    | AFFICHAGE
    |--------------------------------------------------------------------------
    */

    public function show($id)
    {
        return Facture::with([
            'client',
            'commands.products',
            'payments'
        ])->findOrFail($id);
    }


    /*
    |--------------------------------------------------------------------------
    | SUPPRESSION
    |--------------------------------------------------------------------------
    */

    public function destroy($id)
    {
        $facture = Facture::with('commands.products')->findOrFail($id);

        DB::transaction(function () use ($facture) {

            foreach ($facture->commands as $command) {

                foreach ($command->products as $product) {

                    $product->increment('quantity', $product->pivot->quantity_used);

                }
            }

            $facture->commands()->detach();

            $facture->delete();
        });

        return response()->json([
            'message' => 'Facture supprimée avec succès'
        ]);
    }


    /*
    |--------------------------------------------------------------------------
    | GÉNÉRATION PDF
    |--------------------------------------------------------------------------
    */

    public function generatePDF($id)
    {
        $facture = Facture::with([
            'client',
            'commands.products',
            'payments'
        ])->findOrFail($id);

        $pdf = PDF::loadView('factures.pdf', compact('facture'))
                  ->setPaper('A4', 'portrait');

        $filename = str_replace('/', '-', $facture->reference);
        return $pdf->stream("Facture-{$filename}.pdf");
    }

    public function latestRef()
    {
        $year = date('Y');
        $last = Facture::where('reference', 'like', "$year/%")->orderBy('id', 'desc')->first();
        if ($last) {
            $parts = explode('/', $last->reference);
            $next = intval($parts[1]) + 1;
        } else {
            $next = 1;
        }
        return response()->json(['next_ref' => $year . '/' . str_pad($next, 5, '0', STR_PAD_LEFT)]);
    }

}