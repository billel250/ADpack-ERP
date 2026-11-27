<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Client;

class ClientController extends Controller
{
    public function index()
    {
        return Client::all();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'first_name' => 'required|string',
            'last_name'  => 'required|string',
            'email'      => 'required|email|unique:clients,email',
            'phone'      => 'nullable|string',
            'company'    => 'nullable|string',
            'nif'        => 'nullable|string|regex:/^[0-9]+$/',
            'address'    => 'nullable|string',
        ]);

        return response()->json(Client::create($data), 201);
    }

    public function show($id)
    {
        return Client::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $client = Client::findOrFail($id);

        $data = $request->validate([
            'first_name' => 'sometimes|required|string',
            'last_name'  => 'sometimes|required|string',
            'email'      => 'sometimes|required|email|unique:clients,email,' . $client->id,
            'phone'      => 'nullable|string',
            'company'    => 'nullable|string',
            'nif'        => 'nullable|string|regex:/^[0-9]+$/',
            'address'    => 'nullable|string',
        ]);

        $client->update($data);

        return response()->json($client);
    }

    public function destroy($id)
    {
        $client = Client::findOrFail($id);
        $client->delete();

        return response()->json(['message' => 'Client supprimé avec succès']);
    }
}
