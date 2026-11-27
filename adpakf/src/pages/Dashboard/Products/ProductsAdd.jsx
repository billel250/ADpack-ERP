import { useState } from "react";
import api from "../../../api/axios";
import "./ProductAdd.css";

function ProductAdd() {
  const [form, setForm] = useState({
    name: "",
    unit_of_measure: "Kg",
    category: "",
    quantity: "",
    purchase_price: "",
    sale_price_kg: "",
    sale_price_piece: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      await api.post("/products", {
        name: form.name,
        unit_of_measure: form.unit_of_measure,
        category: form.category,
        quantity: Number(form.quantity),
        purchase_price: Number(form.purchase_price),
        sale_price_kg: Number(form.sale_price_kg),
        sale_price_piece: Number(form.sale_price_piece),
        alert_quantity: 10, // Seuil d'alerte par défaut à 10 unités pour éviter les notifications immédiates
      });

      setSuccess(true);

      window.dispatchEvent(new Event('stockUpdated'));

      setForm({
        name: "",
        unit_of_measure: "Kg",
        category: "",
        quantity: "",
        purchase_price: "",
        sale_price_kg: "",
        sale_price_piece: "",
      });
    } catch (err) {
      if (err.response?.data?.errors) {
        const firstError = Object.values(err.response.data.errors)[0][0];
        setError(firstError);
      } else {
        setError(err.response?.data?.message || "Erreur lors de l'ajout du produit.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="product-add-container">
      <div className="product-add-header">Ajouter un produit</div>

      {error && <div className="product-add-alert product-add-alert-error">{error}</div>}
      {success && <div className="product-add-alert product-add-alert-success">Produit ajouté avec succès</div>}

      <form className="product-add-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nom du produit</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Catégorie</label>
          <input type="text" name="category" value={form.category} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Unité de mesure de base (Stock)</label>
          <select name="unit_of_measure" value={form.unit_of_measure} onChange={handleChange} required>
            <option value="Kg">Kg</option>
            <option value="pieces">pièces</option>
          </select>
        </div>

        <div className="form-group">
          <label>Quantité en stock</label>
          <input type="number" name="quantity" value={form.quantity} onChange={handleChange} min="0" required />
        </div>

        <div className="form-group">
          <label>Prix d'achat</label>
          <input type="number" name="purchase_price" value={form.purchase_price} onChange={handleChange} min="0" step="0.01" required />
        </div>

        <div className="form-group">
          <label>Prix de vente (Kg)</label>
          <input type="number" name="sale_price_kg" value={form.sale_price_kg} onChange={handleChange} min="0" step="0.01" required />
        </div>

        <div className="form-group">
          <label>Prix de vente (Pièce)</label>
          <input type="number" name="sale_price_piece" value={form.sale_price_piece} onChange={handleChange} min="0" step="0.01" required />
        </div>

        <button type="submit" className="product-add-button" disabled={loading}>
          {loading ? <span className="spinner"></span> : "Enregistrer"}
        </button>
      </form>
    </div>
  );
}

export default ProductAdd;
