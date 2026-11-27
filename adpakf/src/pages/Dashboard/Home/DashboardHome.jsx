import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import { FaBoxes, FaPrint, FaCogs, FaCheckCircle } from "react-icons/fa";
import "./DashboardHome.css";
import heroImg from "../../../assets/images/hero.png";
import logoImg from "../../../assets/images/logo.png";

function DashboardHome() {
  return (
    <Box className="dashboard-home">
      <Box className="home-content">
        <Box className="home-header">
          <img src={logoImg} alt="ADpack Logo" className="home-logo-large" />
          <Typography variant="h2" className="logo-text">
            ADpack
          </Typography>
        </Box>

        <Box className="hero-container-full">
          <img src={heroImg} alt="Packaging Products" className="hero-image-full" />
          <Box className="hero-overlay-full">
            <Typography variant="h5" className="slogan-text-overlay">
              Solutions d'Emballage et d'Impression Industrielle
            </Typography>
            <Box className="home-values-row-minimal">
              <div className="value-item"><FaCheckCircle /> Qualité Certifiée</div>
              <div className="value-item"><FaBoxes /> Stock Permanent</div>
              <div className="value-item"><FaCheckCircle /> Livraison Rapide</div>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default DashboardHome;
