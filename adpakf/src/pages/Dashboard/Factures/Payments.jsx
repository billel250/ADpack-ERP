import { useEffect, useState } from "react";
import { TextField, Button, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Box } from "@mui/material";
import api from "../../../api/axios";

function Payments({ factureId, onFactureUpdate }) {
  const [payments, setPayments] = useState([]);
  const [amount, setAmount] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [facture, setFacture] = useState(null);
  const [loading, setLoading] = useState(false);

  // ================== Fetch Facture & Payments ==================
  const fetchFacture = async () => {
    try {
      const res = await api.get(`/factures/${factureId}`);
      setFacture(res.data);
      setPayments(res.data.payments || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFacture();
  }, [factureId]);

  // ================== Add Payment ==================
  const handleAddPayment = async () => {
    if (!amount || !paymentDate) return alert("Veuillez saisir le montant et la date.");

    const remaining = facture.total_amount - facture.paid_amount;
    if (parseFloat(amount) > remaining) {
      return alert(`Le montant dépasse le reste à payer (${remaining})`);
    }

    setLoading(true);
    try {
      const res = await api.post(`/payments/${factureId}`, {
        amount: parseFloat(amount),
        payment_date: paymentDate,
      });

      setPayments(res.data.facture.payments);
      setFacture(res.data.facture);

      // Reset inputs
      setAmount("");
      setPaymentDate("");

      // Notify parent to refresh facture list
      if (onFactureUpdate) onFactureUpdate(res.data.facture);

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Erreur lors de l'ajout du paiement.");
    } finally {
      setLoading(false);
    }
  };

  if (!facture) return <Typography>Chargement de la facture...</Typography>;

  const remaining = facture.total_amount - facture.paid_amount;

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" fontWeight={700} mb={2}>
        Paiements pour la facture {facture.reference} (Reste: {remaining})
      </Typography>

      {/* Formulaire paiement */}
      {facture.status !== "paid" && (
        <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
          <TextField
            type="number"
            label="Montant"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            size="small"
          />
          <TextField
            type="date"
            label="Date de paiement"
            value={paymentDate}
            onChange={(e) => setPaymentDate(e.target.value)}
            size="small"
            InputLabelProps={{ shrink: true }}
          />
          <Button variant="contained" onClick={handleAddPayment} disabled={loading}>
            {loading ? "Enregistrement..." : "Ajouter Paiement"}
          </Button>
        </Box>
      )}

      {/* Liste des paiements */}
      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead sx={{ bgcolor: "#f3f4f6" }}>
            <TableRow>
              <TableCell>Montant</TableCell>
              <TableCell>Date de Paiement</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {payments.length ? (
              payments.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{p.amount}</TableCell>
                  <TableCell>{new Date(p.payment_date).toLocaleDateString()}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={2} align="center">
                  Aucun paiement enregistré
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

export default Payments;
