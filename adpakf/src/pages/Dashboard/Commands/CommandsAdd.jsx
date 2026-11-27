import { useEffect, useState } from "react";
import api from "../../../api/axios";
import "./CommandsAdd.css";

function CommandsAdd() {
  const [clients, setClients] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    client_id: "",
    reference: "",
    command_date: "",
  });

  const [items, setItems] = useState([{ product_id: "", quantity: "", price: "", unit_of_measure: "Kg" }]);

  const steps = ["Informations Client", "Produits"];

  // Fetch Data
  const fetchData = async () => {
    const [clientsRes, productsRes, refRes] = await Promise.all([
      api.get("/clients"),
      api.get("/products"),
      api.get("/commands/latest-ref"),
    ]);

    setClients(clientsRes.data);
    setProducts(productsRes.data);
    setForm((f) => ({ ...f, reference: refRes.data.next_ref }));
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Helpers
  const addItem = () => setItems([...items, { product_id: "", quantity: "", price: "", unit_of_measure: "Kg" }]);
  const removeItem = (index) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const updateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;

    if (field === "product_id" || field === "unit_of_measure") {
      const product = products.find((p) => p.id === Number(newItems[index].product_id));
      if (product) {
        const uom = newItems[index].unit_of_measure || product.unit_of_measure || "Kg";
        newItems[index].unit_of_measure = uom;
        newItems[index].price = (uom === "Kg" || uom.toLowerCase() === "kg") ? product.sale_price_kg : product.sale_price_piece;
      } else {
        newItems[index].price = "";
      }
    }

    setItems(newItems);
  };

  const nextStep = () => {
    setError("");
    if (activeStep === 0) {
      if (!form.client_id) return setError("Veuillez sélectionner un client.");
      if (!form.command_date) return setError("Veuillez renseigner la date de commande.");
    }
    if (activeStep === 1) {
      if (items.some((i) => !i.product_id || Number(i.quantity) <= 0))
        return setError("Veuillez vérifier les produits et les quantités.");
      
      // Stock Validation
      for (const item of items) {
        const product = products.find(p => p.id === Number(item.product_id));
        if (product && Number(item.quantity) > product.quantity) {
          return setError(`Stock insuffisant pour "${product.name}". Disponible: ${product.quantity}`);
        }
      }
    }

    if (activeStep === steps.length - 1) handleSubmit();
    else setActiveStep((s) => s + 1);
  };

  const prevStep = () => setActiveStep((s) => s - 1);

  // Submit
  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const cmdRes = await api.post("/commands", {
        client_id: form.client_id,
        command_date: form.command_date,
      });

      await api.post(`/commands/${cmdRes.data.id}/products`, {
        items: items.map((i) => ({
          product_id: i.product_id,
          quantity_used: Number(i.quantity),
          unit_of_measure: i.unit_of_measure,
        })),
      });

      setSuccess(true);
      setActiveStep(0);
      setItems([{ product_id: "", quantity: "", price: "", unit_of_measure: "Kg" }]);
      setForm({ client_id: "", command_date: "", reference: form.reference });

      fetchData();
    } catch (e) {
      if (e.response && e.response.data) {
        // Validation errors (422) return an object `errors` or a `message`
        if (e.response.data.errors) {
          const firstError = Object.values(e.response.data.errors)[0][0];
          setError(`Erreur: ${firstError}`);
        } else if (e.response.data.message) {
          setError(`Erreur: ${e.response.data.message}`);
        } else {
          setError("Erreur lors de l'enregistrement de la commande.");
        }
      } else {
        setError("Erreur réseau ou serveur.");
      }
    } finally {
      setLoading(false);
    }
  };

  const total = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  return (
    <div className="corporate-container">
      <div className="corporate-header">
        <h2>Nouvelle Commande</h2>
        <span>Création d'une commande client</span>
      </div>

      <div className="corporate-stepper">
        {steps.map((s, i) => (
          <div key={i} className={`corporate-step ${activeStep === i ? "active" : ""}`}>
            {s}
          </div>
        ))}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">Commande créée avec succès</div>}

      {/* STEP 1: Client as Table */}
      {activeStep === 0 && (
        <div className="corporate-form">
          <table className="product-table">
            <thead>
              <tr>
                <th>Champ</th>
                <th>Valeur</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Client</td>
                <td>
                  <select value={form.client_id} onChange={(e) => setForm({ ...form, client_id: e.target.value })}>
                    <option value="">-- Sélectionner Client --</option>
                    {clients.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.first_name} {c.last_name}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
              <tr>
                <td>Référence</td>
                <td>
                  <input type="text" value={form.reference} readOnly />
                </td>
              </tr>
              <tr>
                <td>Date de commande</td>
                <td>
                  <input type="date" value={form.command_date} onChange={(e) => setForm({ ...form, command_date: e.target.value })} />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* STEP 2: Produits */}
      {activeStep === 1 && (
        <div className="corporate-form">
          <table className="product-table">
            <thead>
              <tr>
                <th>Produit</th>
                <th>U.M</th>
                <th>Quantité</th>
                <th>Prix Unitaire</th>
                <th>Somme</th>
                <th style={{ width: "50px" }}></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index}>
                  <td>
                    <select value={item.product_id} onChange={(e) => updateItem(index, "product_id", e.target.value)}>
                      <option value="">-- Sélectionner Produit --</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td>
                    <select value={item.unit_of_measure || "Kg"} onChange={(e) => updateItem(index, "unit_of_measure", e.target.value)} className="products-input">
                      <option value="Kg">Kg</option>
                      <option value="pieces">pièces</option>
                    </select>
                  </td>

                  <td>
                    <input type="number" value={item.quantity} onChange={(e) => updateItem(index, "quantity", e.target.value)} step="0.01" />
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <input type="text" value={item.price} readOnly style={{ width: '80px' }} />
                      <span style={{ fontSize: '12px', color: '#666' }}>DA / {item.unit_of_measure}</span>
                    </div>
                  </td>
                  <td>
                    <input type="text" value={(Number(item.price || 0) * Number(item.quantity || 0)).toFixed(2)} readOnly />
                  </td>
                  <td>
                    <button className="btn-delete-item" onClick={() => removeItem(index)}>
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <button className="btn-outline" onClick={addItem}>
            Ajouter Produit
          </button>

          <div className="total-display">Total: {total.toFixed(2)}</div>
        </div>
      )}

      <div className="actions">
        {activeStep > 0 && <button className="btn-outline" onClick={prevStep}>Retour</button>}
        <button className="btn-primary" onClick={nextStep} disabled={loading}>
          {loading ? "..." : activeStep === 1 ? "Valider" : "Suivant"}
        </button>
      </div>
    </div>
  );
}

export default CommandsAdd;
