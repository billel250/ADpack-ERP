import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Divider,
  Chip,
} from "@mui/material";
import api from "../../../api/axios";

function FactureEdit() {
  const { id } = useParams();
  const [facture, setFacture] = useState(null);
  const [amount, setAmount] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchFacture = async () => {
    try {
      const res = await api.get(`/factures/${id}`);
      setFacture(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFacture();
  }, [id]);

  const remaining = facture
    ? facture.total_amount -
      facture.paid_amount -
      parseFloat(amount || 0)
    : 0;

  const handleAddPayment = async () => {
    if (!amount || !paymentDate)
      return alert("Veuillez saisir le montant et la date.");
    if (parseFloat(amount) > facture.total_amount - facture.paid_amount)
      return alert(
        `Le montant dépasse le reste à payer (${facture.total_amount -
          facture.paid_amount})`
      );

    setLoading(true);
    try {
      const res = await api.post(`/payments/${id}`, {
        amount: parseFloat(amount),
        payment_date: paymentDate,
      });

      setFacture(res.data.facture);
      setAmount("");
      setPaymentDate("");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Erreur lors de l'ajout du paiement.");
    } finally {
      setLoading(false);
    }
  };

  if (!facture) return <Typography>Paiement enregistré avec succès</Typography>;

  return (
    <Paper sx={{ p: 4, maxWidth: 900, mx: "auto", borderRadius: 2, border: "1px solid #e5e7eb" }}>
      {/* HEADER */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>
          Facture {facture.reference}
        </Typography>
        <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
          <Chip label={`Total: ${facture.total_amount}`} color="primary" />
          <Chip label={`Payé: ${facture.paid_amount}`} color="success" />
          <Chip label={`Reste: ${facture.total_amount - facture.paid_amount}`} color="warning" />
        </Box>
      </Box>

      {/* PAYMENT FORM */}
      {facture.status !== "paid" && (
        <Paper sx={{ p: 3, mb: 4, border: "1px solid #d1d5db", borderRadius: 2, bgcolor: "#f9fafb" }}>
          <Typography fontWeight={600} mb={2}>
            Ajouter un paiement
          </Typography>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <TextField
              type="number"
              label="Montant"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              size="small"
              sx={{ flex: 1, minWidth: 150 }}
            />
            <TextField
              type="date"
              label="Date de paiement"
              value={paymentDate}
              onChange={(e) => setPaymentDate(e.target.value)}
              size="small"
              InputLabelProps={{ shrink: true }}
              sx={{ minWidth: 180 }}
            />
            <Button
              variant="contained"
              onClick={handleAddPayment}
              disabled={loading}
              sx={{ minWidth: 160 }}
            >
              {loading ? "Enregistrement..." : "Ajouter Paiement"}
            </Button>
          </Box>
          {/* Live Remaining */}
          <Typography variant="body2" color="text.secondary" mt={2}>
            Nouveau reste à payer : {remaining >= 0 ? remaining : 0}
          </Typography>
        </Paper>
      )}

      {/* EXISTING PAYMENTS */}
      <Typography variant="subtitle1" fontWeight={600} mb={1}>
        Paiements existants
      </Typography>
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table size="small">
          <TableHead sx={{ bgcolor: "#f3f4f6" }}>
            <TableRow>
              <TableCell>Montant</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Statut</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {facture.payments?.length ? (
              facture.payments.map((p) => (
                <TableRow key={p.id} hover>
                  <TableCell>{p.amount}</TableCell>
                  <TableCell>{new Date(p.payment_date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Chip
                      label="Validé"
                      size="small"
                      color="success"
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} align="center">
                  Aucun paiement
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

export default FactureEdit;
