<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Command;
use App\Models\Product;
use Illuminate\Http\Request;

class CommandController extends Controller
{
    // ================== LISTE ==================
    public function index(Request $request)
    {
        $query = Command::with(['client', 'products', 'factures', 'user'])->latest();

        if ($request->has('status')) {
            $query->where('status', $request->query('status'));
        }

        return $query->get();
    }
    
    // ================== AFFICHAGE ==================
    public function show($id)
    {
        try {
            $command = Command::with('client','products')->findOrFail($id);
            return response()->json($command);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    // ================== COMPTE NON LUS ==================
    public function unreadCount()
    {
        $count = Command::where('is_read', false)
                        ->where('status', 'envoyer')
                        ->count();
        return response()->json(['unread_count' => $count]);
    }
    // ================== CRÉER UNE COMMANDE VIDE ==================
    public function store(Request $request)
    {
        $data = $request->validate([
            'client_id'    => 'required|exists:clients,id',
            'command_date' => 'required|date',
        ]);

        $year = date('Y');
        $last = Command::where('reference', 'like', "$year - %")->orderBy('id', 'desc')->first();
        if ($last) {
            $parts = explode(' - ', $last->reference);
            $next = intval($parts[1]) + 1;
        } else {
            $next = 1;
        }

        $command = Command::create([
            'client_id'    => $data['client_id'],
            'command_date' => $data['command_date'],
            'reference'    => $year . ' - ' . str_pad($next, 5, '0', STR_PAD_LEFT),
            'status'       => 'en attente',
            'type'         => 'standard',
            'quantity'     => 0,
            'is_read'      => false,
            'user_id'      => auth()->id(),
        ]);

        return response()->json($command, 201);
    }

    // ================== METTRE À JOUR LA COMMANDE ==================
    public function update(Request $request, $id)
    {
       $command = Command::findOrFail($id);

       $data = $request->validate([
          'client_id'    => 'required|exists:clients,id',
          'quantity' => 'sometimes|integer|min:1',
          'command_date' => 'sometimes|date',
          'type' => 'sometimes|string|max:255',
        ]);

        $command->update($data);

        return response()->json([
          'message' => 'Commande mise à jour avec succès',
          'command' => $command,
        ]);
    }


    // ================== AJOUTER DES PRODUITS À LA COMMANDE ==================
public function attachProducts(Request $request, $id)
{
    $command = Command::findOrFail($id);

    $data = $request->validate([
        'items' => 'required|array|min:1',
        'items.*.product_id' => 'required|exists:products,id',
        'items.*.quantity_used' => 'required|numeric|min:0.01',
        'items.*.unit_of_measure' => 'nullable|string',
    ]);

    \DB::transaction(function () use ($command, $data) {
        $command->products()->detach(); // On vide tout d'abord pour tout ré-attacher proprement
        
        foreach ($data['items'] as $item) {
            $product = Product::findOrFail($item['product_id']);
            
            if ($product->quantity < $item['quantity_used']) {
                throw new \Exception("Stock insuffisant pour le produit {$product->name}");
            }

            $uom = $item['unit_of_measure'] ?? $product->unit_of_measure ?? 'Kg';
            $price = (strtolower($uom) === 'kg' || strtolower($uom) === 'kg') ? $product->sale_price_kg : $product->sale_price_piece;

            $command->products()->attach($product->id, [
                'quantity_used'   => $item['quantity_used'],
                'price_unit'      => $price,
                'unit_of_measure' => $uom,
            ]);
        }
    });

    return response()->json([
        'message' => 'Produits ajoutés à la commande avec succès'
    ]);
}



    // ================== ENVOYER LA COMMANDE ==================
    public function send($id)
    {
        $command = Command::findOrFail($id);

        if ($command->status === 'envoyer') {
            return response()->json(['message'=>'Commande déjà envoyée'],400);
        }

        $command->update([
            'status' => 'envoyer',
            'is_read' => false, // Défini comme non lu lors de l'envoi pour déclencher la notification
        ]);

        return response()->json(['message'=>'Commande envoyée avec succès']);
    }

    // ================== SUPPRIMER LA COMMANDE ==================
    public function destroy($id)
    {
        $command = Command::with('products')->findOrFail($id);

        $command->products()->detach();
        $command->delete();

        return response()->json(['message'=>'Commande supprimée']);
    }

    // ================== DERNIÈRE RÉFÉRENCE ==================
    // ================== MISE À JOUR DU SUIVI ==================
    public function updateTracking(Request $request, $id)
    {
        $command = Command::findOrFail($id);

        $data = $request->validate([
            'trip_status'         => 'sometimes|string|in:pas_encore,en_cours,termine',
            'delivery_method'     => 'sometimes|string|in:societe,livreur',
            'transmission_status' => 'sometimes|string|in:en_attente,envoye',
            'dispatch_date'       => 'sometimes|nullable|date',
            'dispatch_method'     => 'sometimes|nullable|string',
        ]);

        $command->update($data);

        return response()->json([
            'message' => 'Suivi mis à jour avec succès',
            'command' => $command->load('client', 'products', 'factures'),
        ]);
    }

    public function latestRef()
    {
        $year = date('Y');
        $last = Command::where('reference', 'like', "$year - %")->orderBy('id', 'desc')->first();
        if ($last) {
            $parts = explode(' - ', $last->reference);
            $next = intval($parts[1]) + 1;
        } else {
            $next = 1;
        }
        return response()->json(['next_ref' => $year . ' - ' . str_pad($next, 5, '0', STR_PAD_LEFT)]);
    }
}
