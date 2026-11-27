import { useEffect, useState } from "react";
import api from "../../../api/axios";
import { useNavigate } from "react-router-dom";
import "./FacturesList.css";

function FacturesList({ status }) {
  const [factures, setFactures] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const filteredFactures = factures.filter((f) => {
    const reference = (f.reference || "").toLowerCase();
    const clientName = `${f.client?.first_name} ${f.client?.last_name}`.toLowerCase();
    const companyName = (f.client?.company || "").toLowerCase();
    const term = searchTerm.toLowerCase();
    return reference.includes(term) || clientName.includes(term) || companyName.includes(term);
  });

  const fetchFactures = async () => {
    try {
      const res = await api.get("/factures?status=" + status);
      setFactures(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFactures();
  }, [status]);

  const getStatusClass = (status) => {
    if (status === "created") return "status-info";
    if (status === "partial") return "status-warning";
    return "status-success";
  };

  // Calculate total revenue from filtered list
  const totalRevenu = filteredFactures.reduce((sum, f) => {
    if (status === "paid") {
      return sum + parseFloat(f.total_amount || 0);
    } else if (status === "partial") {
      return sum + (parseFloat(f.total_amount || 0) - parseFloat(f.paid_amount || 0));
    }
    return sum;
  }, 0);

  const showRevenu = status === "paid" || status === "partial";

  const getRevenueLabel = () => {
    if (status === "paid") return "Total Revenu (Factures Payées)";
    if (status === "partial") return "Total du Reste";
    return "";
  };

  const getRevenueColor = () => {
    if (status === "paid") return "#ffffffff";
    if (status === "partial") return "#f97316";
    return "#3b82f6";
  };

  return (
    <div className="corp-container">
      <h2 className="corp-title">Liste des Factures</h2>

      {/* Revenue Summary Card */}
      {showRevenu && factures.length > 0 && (
        <div
          className="revenue-card"
          style={{ borderLeftColor: getRevenueColor() }}
        >
          <div className="revenue-label">{getRevenueLabel()}</div>
          <div
            className="revenue-amount"
            style={{ color: getRevenueColor() }}
          >
            {totalRevenu.toLocaleString("fr-DZ", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{" "}
            DA
          </div>
          <div className="revenue-count">
            {filteredFactures.length} facture{filteredFactures.length > 1 ? "s" : ""}
          </div>
        </div>
      )}

      <div className="search-container-facture">
        <input
          type="text"
          placeholder="Rechercher par référence ou client..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="facture-search-input"
        />
      </div>

      <div className="table-wrapper">
        <table className="corp-table">
          <thead>
            <tr>
              <th>Ref FAC</th>
              <th>Client</th>
              <th>HT</th>
              <th>TVA</th>
              <th>TTC</th>
              <th>Payé</th>
              <th>Reste</th>
              <th>Status</th>
              <th>Responsable</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredFactures.length ? filteredFactures.map(f => {
              const remaining = (f.total_amount - f.paid_amount).toFixed(2);

              return (
                <tr key={f.id}>
                  <td>{f.reference}</td>
                  <td>
                    <div style={{ fontWeight: '600' }}>{f.client?.first_name} {f.client?.last_name}</div>
                    {f.client?.company && <div style={{ fontSize: '0.8em', color: '#64748b' }}>{f.client.company}</div>}
                  </td>
                  <td>{f.subtotal_ht}</td>
                  <td>{f.tva_amount}</td>
                  <td>{f.total_amount}</td>
                  <td>{f.paid_amount}</td>
                  <td>{remaining}</td>
                  <td>
                    <span className={`status-chip ${getStatusClass(f.status)}`}>
                      {f.status === 'paid' ? 'Payée' : (f.status === 'partial' ? 'Paiement partiel' : 'Créée')}
                    </span>
                  </td>
                  <td>
                    <div className="user-info-mini">
                      <span className="user-name">{f.user?.name || "Admin"}</span>
                      <span className="user-role">({f.user?.role || "admin"})</span>
                    </div>
                  </td>
                  <td>
                    <button
                      className="btn-outline"
                      onClick={() => navigate(`/dashboard/factures/view/${f.id}`)}
                    >
                      Voir
                    </button>
                    {f.status !== "paid" && (
                      <button
                        className="btn-warning"
                        onClick={() => navigate(`/dashboard/factures/edit/${f.id}`)}
                      >
                        Paiement
                      </button>
                    )}
                  </td>
                </tr>
              )
            }) : (
              <tr>
                <td colSpan={9} align="center">
                  Aucune facture trouvée
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FacturesList;
