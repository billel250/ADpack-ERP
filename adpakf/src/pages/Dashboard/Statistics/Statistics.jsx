import React, { useState, useEffect, useCallback } from "react";
import { Box, Typography, Grid, Paper, TextField, Button, CircularProgress } from "@mui/material";
import { FaShoppingCart, FaMoneyBillWave, FaCheckCircle, FaWallet } from "react-icons/fa";
import api from "../../../api/axios";
import "./Statistics.css";

function Statistics() {
  const [stats, setStats] = useState({
    commands_count: 0,
    total_revenue: 0,
    total_potential: 0,
    total_debt: 0,
    growth: 0,
    sparkline: [],
    paid_count: 0,
    partial_count: 0,
    unpaid_count: 0,
    success_rate: 0,
    financial_breakdown: []
  });
  const [loading, setLoading] = useState(false);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const fetchStatistics = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (startDate) params.start_date = startDate;
      if (endDate) params.end_date = endDate;

      const response = await api.get("/statistics", { params });
      setStats(response.data);
    } catch (error) {
      console.error("Erreur lors de la récupération des statistiques:", error);
    } finally {
      setLoading(false);
    }
  }, [startDate, endDate]);

  useEffect(() => {
    fetchStatistics();
  }, [fetchStatistics]);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchStatistics();
  };

  const handleClear = () => {
    setStartDate("");
    setEndDate("");
  };

  const fmt = (val) => Number(val || 0).toLocaleString('fr-DZ', { minimumFractionDigits: 2 });

  return (
    <Box className="statistics-container">
      <Box className="statistics-header">
        <Typography variant="h4" className="page-title">
          Dashboard Analytique
        </Typography>
        <Typography variant="subtitle1" className="page-subtitle">
          Analyse segmentée de votre activité financière et commerciale
        </Typography>
      </Box>

      {/* Filtre de Date */}
      <Paper elevation={0} className="filter-card colored-filter">
        <form onSubmit={handleFilter} className="filter-form">
          <Typography variant="h6" className="filter-title">
            Période d'Analyse
          </Typography>
          <Box className="filter-inputs">
            <TextField
              label="Date de début"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              variant="outlined"
              size="small"
              className="date-input"
            />
            <TextField
              label="Date de fin"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              variant="outlined"
              size="small"
              className="date-input"
            />
            <Button
              variant="contained"
              color="primary"
              type="submit"
              className="filter-btn"
              disabled={loading}
            >
              Appliquer
            </Button>
            <Button
              variant="outlined"
              onClick={handleClear}
              className="filter-btn reset-btn"
              disabled={loading}
            >
              Réinitialiser
            </Button>
          </Box>
        </form>
      </Paper>

      {loading ? (
        <Box className="loader-container">
          <CircularProgress sx={{ color: '#004a77' }} />
        </Box>
      ) : (
        <Grid container spacing={2} className="stats-grid">

          {/* LIGNE SUPÉRIEURE : 2 Cartes côte à côte (largeur 6/12) */}
          {[
            { label: "Somme Encaissée", val: `${fmt(stats.total_revenue)} DA`, sub: "Récupération Réelle", icon: FaCheckCircle, color: 'green' },
            { label: "Somme Non Encaissée", val: `${fmt(stats.total_debt)} DA`, sub: "Dette Client Totale", icon: FaWallet, color: 'red' },
          ].map((item, idx) => (
            <Grid item xs={12} md={6} key={`top-${idx}`}>
              <Paper className={`requested-card vibrant-border interior-color ${item.color}`}>
                <div className="card-left-icon">
                  <item.icon />
                </div>
                <div className="card-right-info">
                  <Typography className="card-label">{item.label}</Typography>
                  <Typography className="card-value">{item.val}</Typography>
                  {item.sub && <Typography className="card-sub">{item.sub}</Typography>}
                </div>
              </Paper>
            </Grid>
          ))}

           {/* LIGNE INFÉRIEURE : 3 Cartes côte à côte (largeur 4/12) */}
          {[
            { label: "Total des Commandes", val: stats.commands_count, sub: "Volume Global enregistré", icon: FaShoppingCart, color: 'blue' },
            { label: "Factures Payées", val: stats.paid_count, sub: `Dossiers totalement réglés`, icon: FaCheckCircle, color: 'purple' },
            { label: "Paiements Partiels", val: stats.partial_count, sub: `Dossiers non clôturés`, icon: FaMoneyBillWave, color: 'orange' }
          ].map((item, idx) => (
            <Grid item xs={12} sm={6} md={4} key={`bottom-${idx}`}>
              <Paper className={`requested-card vibrant-border interior-color ${item.color}`}>
                <div className="card-left-icon">
                  <item.icon />
                </div>
                <div className="card-right-info">
                  <Typography className="card-label">{item.label}</Typography>
                  <Typography className="card-value">{item.val}</Typography>
                  {item.sub && <Typography className="card-sub">{item.sub}</Typography>}
                </div>
              </Paper>
            </Grid>
          ))}

        </Grid>
      )}
    </Box>
  );
}

export default Statistics;
