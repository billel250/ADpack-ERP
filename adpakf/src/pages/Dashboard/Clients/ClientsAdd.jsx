import { useState } from "react";
import api from "../../../api/axios";
import "./ClientsAdd.css";

function ClientsAdd() {

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    company: "",
    nif: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "first_name" || name === "last_name") {
      newValue = value.replace(/[^a-zA-Z\s]/g, "");
    } else if (name === "phone") {
      newValue = value.replace(/\D/g, "").slice(0, 10);
      if (newValue.length >= 1 && newValue[0] !== "0") {
        newValue = "";
      } else if (newValue.length >= 2) {
        const prefix = newValue.slice(0, 2);
        if (!["05", "06", "07"].includes(prefix)) {
          newValue = newValue.slice(0, 1);
        }
      }
    } else if (name === "nif") {
      newValue = value.replace(/\D/g, "");
    }

    setFormData({ ...formData, [name]: newValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess(false);

    try {

      await api.post("/clients", formData);

      setSuccess(true);

      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        company: "",
        nif: "",
        address: "",
      });

    } catch (err) {
      setError("Erreur lors de l'enregistrement du client.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="client-page">

      <div className="client-header">
        <h2>Nouveau Client</h2>
        <p>Création d’une fiche client</p>
      </div>

      <div className="client-card">

        {success && (
          <div className="alert success">
            Client enregistré avec succès
          </div>
        )}

        {error && (
          <div className="alert error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <h3 className="section-title">Informations du client</h3>

          <div className="form-grid">

            <div className="input-group">
              <label>Nom</label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Prénom</label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Téléphone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Société</label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>NIF (Numéros uniquement)</label>
              <input
                type="text"
                name="nif"
                value={formData.nif}
                onChange={handleChange}
              />
            </div>

            <div className="input-group full">
              <label>Adresse</label>
              <textarea
                name="address"
                rows="3"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="form-actions">

            <button
              type="button"
              className="btn-secondary"
              onClick={() =>
                setFormData({
                  first_name: "",
                  last_name: "",
                  email: "",
                  phone: "",
                  company: "",
                  nif: "",
                  address: "",
                })
              }
            >
              Réinitialiser
            </button>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
            >
              {loading ? "Enregistrement..." : "Enregistrer le client"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default ClientsAdd;
