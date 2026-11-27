import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../../api/axios";
import "./FactureView.css";
import { FaFilePdf, FaPrint, FaCogs, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import logoImg from "../../../assets/images/logo1.png";

function FactureView() {
  const { id } = useParams();
  const [facture, setFacture] = useState(null);

  const fetchFacture = () => {
    api.get(`/factures/${id}`)
      .then(res => setFacture(res.data))
      .catch(err => console.error(err));
  };

  const downloadPDF = async () => {
    try {
      const response = await api.get(`/factures/${id}/pdf`, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      const filename = (facture?.reference || "").replace(/\//g, "-");
      link.setAttribute("download", `Facture-${filename}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (error) {
      console.error("Erreur PDF", error);
    }
  };

  useEffect(() => {
    fetchFacture();
  }, [id]);

  if (!facture) return <div className="facture-loading-container"><div className="loader-spinner"></div></div>;

  const remaining = (facture.total_amount - facture.paid_amount).toFixed(2);
  const isPaid = Number(remaining) <= 0;

  const fmt = (v) => Number(v || 0).toLocaleString('fr-DZ', { minimumFractionDigits: 2 });

  return (
    <div className="facture-page-container">
      <div className="facture-wrapper animate-slide-up">

        {/* TOP ACTIONS BAR */}
        <div className="facture-actions-header">
          <div className="invoice-status-tag">
            {isPaid ? <span className="status-badge paid"><FaCheckCircle /> PAYÉE</span> : <span className="status-badge pending"><FaExclamationCircle /> EN ATTENTE</span>}
          </div>
          <div className="header-buttons">
            <button className="pdf-button" onClick={downloadPDF}><FaFilePdf /> Télécharger PDF</button>
          </div>
        </div>

        {/* INVOICE HEADER */}
        <div className="invoice-main-header">
          <div className="company-brand">
            <img src={logoImg} alt="ADpack Logo" className="invoice-logo-img" />
            <div>
              <h1>ADPACK</h1>
              <div className="company-info">
                <p>Emballage et Impression Industrielle</p>
                <p>Constantine, Algérie</p>
                <p>Email: contact@adpack.dz</p>
                <p>Tél: +213 555 55 55 55</p>
              </div>
            </div>
          </div>
          <div className="invoice-meta">
            <h2>FACTURE</h2>
            <p className="invoice-ref">Ref FAC : {facture.reference}</p>
            <p className="invoice-date">Date: {new Date(facture.created_at).toLocaleDateString('fr-FR')}</p>
          </div>
        </div>

        {/* INVOICE INFO BLOCKS */}
        <div className="billing-section">
          <div className="invoice-box">
            <h4 className="box-label">CLIENT</h4>
            <div className="box-content">
              <strong>{facture.client?.first_name} {facture.client?.last_name}</strong>
              {facture.client?.company && <p className="client-company-name"><strong>Société:</strong> {facture.client.company}</p>}
              {facture.client?.nif && <p className="client-nif"><strong>NIF:</strong> {facture.client.nif}</p>}
              {facture.client?.phone && <p className="client-phone"><strong>Tél:</strong> {facture.client.phone}</p>}
              <p>{facture.client?.address}</p>
            </div>
          </div>

          <div className="invoice-box">
            <h4 className="box-label">FACTURE</h4>
            <div className="box-content">
              <p>Ref FAC : <strong>{facture.reference}</strong></p>
              <p>Date : {new Date(facture.created_at).toLocaleDateString('fr-FR')}</p>
              <div className="status-container">
                <span className={`status-pill ${facture.status}`}>
                  {facture.status === 'paid' ? 'PAYÉE' : (facture.status === 'partial' ? 'PAIEMENT PARTIEL' : 'CRÉÉE')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ITEMS SECTION */}
        <div className="items-table-container">
          <table className="items-table">
            <thead>
              <tr>
                <th>Produit</th>
                <th>Qté</th>
                <th>PU</th>
                <th style={{ textAlign: 'right' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {facture.commands?.map(command => (
                command.products?.map(product => (
                  <tr key={`${command.id}-${product.id}`}>
                    <td>{product.name} ({product.pivot.unit_of_measure || "Kg"})</td>
                    <td>{product.pivot.quantity_used} {product.pivot.unit_of_measure || "Kg"}</td>
                    <td>{fmt(product.pivot.price_unit)} DA / {product.pivot.unit_of_measure || "Kg"}</td>
                    <td style={{ textAlign: 'right' }}>{fmt(product.pivot.quantity_used * product.pivot.price_unit)} DA</td>
                  </tr>
                ))
              ))}
            </tbody>
          </table>
        </div>

        {/* SUMMARY SECTION */}
        <div className="invoice-summary-container">
          <div className="summary-table">
            <div className="summary-row">
              <span>Total</span>
              <strong>{fmt(facture.total_amount)} DA</strong>
            </div>
            <div className="summary-row line-below">
              <span>Payé</span>
              <strong>{fmt(facture.paid_amount)} DA</strong>
            </div>
            <div className="summary-row total-row-final">
              <span>Reste</span>
              <strong>{fmt(remaining)} DA</strong>
            </div>
          </div>
        </div>

        {/* INVOICE FOOTER */}
        <div className="invoice-footer-minimal">
          <p>Merci pour votre confiance — ADpack © 2026</p>
          <p>Cette facture fait foi pour toute réclamation.</p>
        </div>
      </div>
    </div>
  );
}

export default FactureView;
