<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <title>Facture {{ $facture->reference }}</title>
    <style>
        @page {
            margin: 20px;
        }

        body {
            font-family: 'Helvetica', 'Arial', sans-serif;
            font-size: 11px;
            color: #334155;
            margin: 0;
            padding: 30px;
            background: #ffffff;
            line-height: 1.4;
        }

        /* HEADER */
        .header {
            margin-bottom: 20px;
        }

        .header table {
            width: 100%;
            border-collapse: collapse;
        }

        .logo-container {
            width: 50%;
            vertical-align: top;
        }

        .company-info {
            text-align: right;
            vertical-align: top;
            font-size: 11px;
            color: #64748b;
        }

        .company-name-title {
            font-size: 20px;
            font-weight: bold;
            color: #1e3a8a;
            margin-bottom: 5px;
        }

        .invoice-title-container {
            margin: 40px 0;
        }

        .invoice-label {
            font-size: 38px;
            font-weight: 800;
            color: #1e293b;
            letter-spacing: -1px;
        }

        .invoice-meta {
            text-align: right;
            vertical-align: bottom;
            font-size: 14px;
        }

        /* INFO BLOCKS */
        .info-table {
            width: 100%;
            margin-bottom: 30px;
        }

        .info-table td {
            vertical-align: top;
        }

        .section-header {
            font-size: 9px;
            font-weight: 800;
            color: #94a3b8;
            text-transform: uppercase;
            margin-bottom: 10px;
        }

        .client-info {
            font-size: 13px;
            color: #000;
        }

        .client-name {
            font-size: 16px;
            font-weight: bold;
            color: #1e293b;
            margin-bottom: 4px;
        }

        .status-box {
            text-align: right;
        }

        .status-badge {
            display: inline-block;
            padding: 6px 15px;
            border-radius: 6px;
            font-weight: bold;
            font-size: 11px;
            text-transform: uppercase;
        }

        .status-paid {
            background-color: #f0fdf4;
            color: #16a34a;
        }

        .status-partial {
            background-color: #fffbeb;
            color: #d97706;
        }

        .status-created {
            background-color: #eff6ff;
            color: #2563eb;
        }

        /* TABLE */
        .items-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }

        .items-table th {
            background-color: #f8fafc;
            color: #475569;
            text-transform: uppercase;
            font-size: 9px;
            font-weight: 800;
            text-align: left;
            padding: 12px 15px;
            border-bottom: 1px solid #e2e8f0;
        }

        .items-table td {
            padding: 15px;
            border-bottom: 1px solid #f1f5f9;
            font-size: 11px;
        }

        .text-right {
            text-align: right;
        }

        .font-bold {
            font-weight: bold;
        }

        /* TOTALS */
        .totals-section {
            width: 100%;
            margin-top: 30px;
        }

        .totals-table {
            width: 320px;
            float: right;
            border-collapse: collapse;
        }

        .totals-table td {
            padding: 8px 15px;
            font-size: 13px;
        }

        .total-label {
            color: #64748b;
            font-weight: 500;
        }

        .total-value {
            text-align: right;
            color: #1e293b;
            font-weight: bold;
        }

        .reste-box {
            background-color: #1e40af;
            color: white;
            padding: 15px !important;
            border-radius: 0 0 8px 8px;
        }

        .reste-box td {
            color: white;
            font-size: 18px;
            padding: 15px !important;
            font-weight: 900;
        }

        /* SIGNATURES */
        .signatures {
            margin-top: 80px;
            width: 100%;
        }

        .sig-box {
            width: 50%;
            vertical-align: top;
        }

        .sig-label {
            font-weight: 800;
            font-size: 12px;
            margin-bottom: 70px;
            color: #1e293b;
        }

        .sig-line {
            width: 180px;
            border-top: 1px dashed #cbd5e1;
        }

        /* FOOTER */
        .footer {
            position: fixed;
            bottom: 0px;
            width: 100%;
            text-align: center;
            font-size: 10px;
            color: #1e40af;
            line-height: 1.6;
            padding-bottom: 10px;
        }

        .footer strong {
            color: #1e40af;
            font-size: 12px;
        }
    </style>
</head>

<body>

    <div class="header">
        <table>
            <tr>
                <td class="logo-container">
                    @php
                        $path = public_path('logo/logo1.png');
                        $base64 = "";
                        $gd = extension_loaded('gd');
                        if ($gd && file_exists($path)) {
                            try {
                                $data = file_get_contents($path);
                                $base64 = 'data:image/png;base64,' . base64_encode($data);
                            } catch (\Exception $e) {
                            }
                        }
                    @endphp
                    @if($gd && $base64)
                        <img src="{{ $base64 }}" style="max-height: 90px;">
                    @else
                        <div class="company-name-title">ADpack</div>
                    @endif
                </td>
                <td class="company-info">
                    Imprimerie & Packaging<br>
                    Alger, Constantine<br>
                    Tél : +213 542 70 15 22<br>
                    Email : contact@adpack.dz
                </td>
            </tr>
        </table>
    </div>

    <div class="invoice-title-container">
        <table style="width:100%;">
            <tr>
                <td>
                    <h1 class="invoice-label">FACTURE</h1>
                </td>
                <td class="invoice-meta">
                    fac N°: <strong>{{ $facture->reference }}</strong><br>
                    Date : <strong>{{ $facture->created_at->format('d/m/Y') }}</strong>
                </td>
            </tr>
        </table>
    </div>

    <div style="border-top: 1px solid #f1f5f9; margin-bottom: 30px;"></div>

    <table class="info-table">
        <tr>
            <td style="width: 60%;">
                <div class="section-header">FACTURER </div>
                <div class="client-info">
                    <div class="client-name">{{ $facture->client->first_name }} {{ $facture->client->last_name }}</div>
                    @if($facture->client->company)
                        <div style="font-weight: bold; margin-bottom: 3px;">Société: {{ $facture->client->company }}</div>
                    @endif
                    @if($facture->client->nif)
                        <div style="font-weight: bold; margin-bottom: 3px;">NIF: {{ $facture->client->nif }}</div>
                    @endif
                    @if($facture->client->phone)
                        Tél: {{ $facture->client->phone }}<br>
                    @endif
                    {{ $facture->client->address }}
                    @if($facture->commands->count() > 0)
                        <div style="margin-top: 8px; font-weight: bold; color: #1e3a8a;">
                            @foreach($facture->commands as $cmd)
                                CMD : {{ $cmd->reference }}<br>
                            @endforeach
                        </div>
                    @endif
                </div>
            </td>
            <td class="status-box">
                <div class="section-header">ÉTAT DE PAIEMENT</div>
                <div class="status-badge status-{{ $facture->status }}">
                    @if($facture->status === 'paid') PAYÉE
                    @elseif($facture->status === 'partial') PARTIEL
                    @else CRÉÉE @endif
                </div>
            </td>
        </tr>
    </table>

    <table class="items-table">
        <thead>
            <tr>
                <th>DÉSIGNATION DU PRODUIT</th>
                <th class="text-right">QTÉ</th>
                <th class="text-right">PRIX UNITAIRE</th>
                <th class="text-right">MONTANT TOTAL</th>
            </tr>
        </thead>
        <tbody>
            @foreach($facture->commands as $command)
                @foreach($command->products as $product)
                    <tr>
                        <td>
                            <div class="font-bold">{{ $product->name }} ({{ $product->pivot->unit_of_measure ?? 'Kg' }})</div>
                            <div style="font-size: 9px; color: #64748b;">CMD : {{ $command->reference }}</div>
                        </td>
                        <td class="text-right">
                            {{ $product->pivot->quantity_used }}
                            {{ $product->pivot->unit_of_measure ?? 'Kg' }}
                        </td>
                        <td class="text-right">
                            {{ number_format($product->pivot->price_unit, 2) }} DA / {{ $product->pivot->unit_of_measure ?? 'Kg' }}
                        </td>
                        <td class="text-right font-bold">
                            {{ number_format($product->pivot->quantity_used * $product->pivot->price_unit, 2) }} DA
                        </td>
                    </tr>
                @endforeach
            @endforeach
        </tbody>
    </table>

    @php
        $ttc = $facture->total_amount;
        $ht = $ttc / 1.19;
        $tva = $ttc - $ht;
    @endphp

    <div class="totals-section">
        <table class="totals-table">
            <tr>
                <td class="total-label">Total HT</td>
                <td class="total-value">{{ number_format($ht, 2) }} DA</td>
            </tr>
            <tr>
                <td class="total-label">TVA (19%)</td>
                <td class="total-value">{{ number_format($tva, 2) }} DA</td>
            </tr>
            <tr>
                <td class="total-label">Total TTC</td>
                <td class="total-value">{{ number_format($ttc, 2) }} DA</td>
            </tr>
            <tr>
                <td class="total-label">Montant Payé</td>
                <td class="total-value" style="color: #16a34a;">{{ number_format($facture->paid_amount, 2) }} DA</td>
            </tr>
            <tr class="reste-box">
                <td>Reste à Payer</td>
                <td class="text-right">{{ number_format($ttc - $facture->paid_amount, 2) }} DA</td>
            </tr>
        </table>
        <div style="clear: both;"></div>
    </div>

    <!-- SIGNATURES -->
    <table class="signatures">
        <tr>
            <td class="sig-box">
                <div class="sig-label">Signature (client)</div>
                <div class="sig-line"></div>
            </td>
            <td class="sig-box" style="text-align: right;">
                <div class="sig-label" style="text-align: right;">Signature & Cachet</div>
                <div class="sig-line" style="margin-left: auto;"></div>
            </td>
        </tr>
    </table>

    <div class="footer">
        <strong>Merci pour votre confiance !</strong><br>
        ADpack — Solutions d'Imprimerie et Packaging<br>
        Ceci est un document officiel généré le {{ date('d/m/Y à H:i') }}<br>
        © {{ date('Y') }} ADpack. Tous droits réservés.
    </div>

</body>

</html>

</html>