import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./FacturesAddFromCommand.css";

function FacturesAddFromCommand() {
  const { commandId } = useParams();
  const navigate = useNavigate();

  const [command, setCommand] = useState(null);
  const [paidAmount, setPaidAmount] = useState(0);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchCommand = async () => {
      try {
        const res = await api.get(`/commands/${commandId}`);

        const updatedProducts = res.data.products.map((p) => ({
          ...p,
          pivot: {
            ...p.pivot,
            price_unit: Number(p.pivot.price_unit) || 0,
            quantity_used: Number(p.pivot.quantity_used) || 0,
            tva_rate: Number(p.pivot.tva_rate) || 19,
          },
        }));

        setCommand(res.data);
        setProducts(updatedProducts);
      } catch (err) {
        console.error("Erreur fetch commande:", err);
        alert("Erreur lors de la récupération de la commande.");
      }
    };
    fetchCommand();
  }, [commandId]);

  if (!command) return <div className="corporate-loading">Chargement...</div>;

  const subtotal = products.reduce((sum, p) => sum + p.pivot.price_unit * p.pivot.quantity_used, 0);
  const totalTVA = products.reduce(
    (sum, p) => sum + (p.pivot.price_unit * p.pivot.quantity_used * p.pivot.tva_rate) / 100,
    0
  );
  const totalTTC = subtotal + totalTVA;
  const remainingAmount = totalTTC - (paidAmount || 0);

  const handleTvaChange = (index, value) => {
    const updated = [...products];
    updated[index].pivot.tva_rate = Number(value) || 0;
    setProducts(updated);
  };
  
  const handlePriceChange = (index, value) => {
    const updated = [...products];
    updated[index].pivot.price_unit = Number(value) || 0;
    setProducts(updated);
  };

  const handleSubmit = async () => {
    if (!paidAmount || Number(paidAmount) <= 0) {
      alert("Veuillez saisir un montant payé valide pour créer la facture.");
      return;
    }

    try {
      const currentPaid = Number(paidAmount);
      let status = "created";
      if (currentPaid >= totalTTC) {
        status = "paid";
      } else if (currentPaid > 0) {
        status = "partial";
      }

      const payload = {
        command_ids: [command.id],
        paid_amount: currentPaid,
        status: status,
        products: products.map((p) => ({
          product_id: p.id,
          command_id: command.id,
          price_unit: Number(p.pivot.price_unit) || 0,
          quantity_used: Number(p.pivot.quantity_used) || 0,
          tva_rate: Number(p.pivot.tva_rate) || 0,
          unit_of_measure: p.pivot.unit_of_measure || "Kg",
        })),
      };

      await api.post("/factures", payload);
      window.dispatchEvent(new Event('factureCreated'));
      window.dispatchEvent(new Event('stockUpdated'));

      alert("Facture créée avec succès !");
      navigate("/dashboard/factures/non-payees");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Erreur lors de la création de la facture.");
    }
  };

  return (
    <div className="corporate-container">
      <h2 className="corporate-title">
        Créer une Facture pour {command.client?.first_name} {command.client?.last_name}
        <div style={{ fontSize: '0.6em', color: '#64748b', marginTop: '5px' }}>
          {command.client?.company && <span>Société: {command.client.company} | </span>}
          {command.client?.phone && <span>Tél: {command.client.phone}</span>}
        </div>
      </h2>

      <p className="corporate-subtitle">Référence Commande: {command.reference}</p>

      <div className="table-wrapper">
        <table className="corporate-table">
          <thead>
            <tr>
              <th>Produit</th>
              <th>Unité</th>
              <th>Quantité</th>
              <th>Prix Unitaire</th>
              <th>TVA</th>
              <th>Total HT</th>
              <th>Total TTC</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, index) => {
              const lineHT = p.pivot.price_unit * p.pivot.quantity_used;
              const lineTTC = lineHT + (lineHT * p.pivot.tva_rate) / 100;
              const rowKey = `${p.id}-${p.pivot.unit_of_measure || index}`;
              return (
                <tr key={rowKey}>
                  <td>{p.name}</td>
                  <td>{p.pivot.unit_of_measure || "Kg"}</td>
                  <td>{p.pivot.quantity_used}</td>
                  <td>
                    <input
                      type="number"
                      step="0.01"
                      className="corporate-price-input"
                      value={p.pivot.price_unit}
                      onChange={(e) => handlePriceChange(index, e.target.value)}
                    />
                  </td>
                  <td>
                    <select
                      className="corporate-tva-select"
                      value={p.pivot.tva_rate}
                      onChange={(e) => handleTvaChange(index, e.target.value)}
                    >
                      <option value={0}>0%</option>
                      <option value={19}>19%</option>
                    </select>
                  </td>
                  <td>{lineHT.toFixed(2)}</td>
                  <td>{lineTTC.toFixed(2)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="totals">
        <p>Subtotal HT: {subtotal.toFixed(2)}</p>
        <p>Total TVA: {totalTVA.toFixed(2)}</p>
        <h3>Total TTC: {totalTTC.toFixed(2)}</h3>
      </div>

      <div className="payment-section">
        <div className="input-group">
          <label>Montant Payé</label>
          <input
            type="number"
            value={paidAmount}
            onChange={(e) => setPaidAmount(Number(e.target.value) || 0)}
          />
        </div>
        <div className="input-group">
          <label>Reste à Payer</label>
          <input type="number" value={remainingAmount.toFixed(2)} readOnly />
        </div>
      </div>

      <button className="btn-primary" onClick={handleSubmit}>
        Créer Facture
      </button>
    </div>
  );
}

export default FacturesAddFromCommand;
