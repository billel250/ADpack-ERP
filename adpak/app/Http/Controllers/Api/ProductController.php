<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Product;

class ProductController extends Controller
{
    public function index()
    {
        return Product::all();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'           => 'required|unique:products',
            'unit_of_measure'=> 'nullable|string',
            'category'       => 'nullable|string',
            'quantity'       => 'required|numeric|min:0',
            'purchase_price' => 'required|numeric',
            'sale_price'     => 'nullable|numeric',
            'sale_price_kg'  => 'required|numeric',
            'sale_price_piece'=> 'required|numeric',
            'alert_quantity' => 'required|numeric|min:0',
        ]);

        return response()->json(Product::create($data), 201);
    }

    public function update(Request $request, $id)
    {
        $product = Product::findOrFail($id);
        $product->update($request->all());

        return response()->json($product);
    }

    public function destroy($id)
    {
        $product = Product::findOrFail($id);
        $product->delete();

        return response()->json(['message' => 'Produit supprimé avec succès']);
    }

    public function lowStockCount()
    {
        $count = Product::whereRaw('quantity <= alert_quantity')->count();
        return response()->json(['low_stock_count' => $count]);
    }
}
