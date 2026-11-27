import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./UsersAdd.css";

function UsersAdd() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    role: "gestionnaire",
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "name") {
      newValue = value.replace(/[^a-zA-Z\s]/g, "");
    } else if (name === "password" || name === "password_confirmation") {
      newValue = value.replace(/[^a-zA-Z0-9]/g, "");
    }

    setForm({ ...form, [name]: newValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    setSuccess("");

    try {
      // On utilise la route open /register, mais comme on a le token, on garde notre session.
      const res = await api.post("/register", form);
      setSuccess("Utilisateur ajouté avec succès !");
      setForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
        role: "gestionnaire",
      });
      // Optionally redirect back to user list after a short delay
      setTimeout(() => navigate("/dashboard/users/list"), 2000);
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors);
      } else {
        setErrors({ general: "Erreur serveur lors de l'ajout de l'utilisateur." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="users-add-container">
      <div className="corporate-header">
        <h2>Ajouter un Utilisateur</h2>
        <span>Création d'un nouveau compte</span>
      </div>

      <div className="corporate-form">
        <form onSubmit={handleSubmit}>
          {errors.general && <div className="alert alert-error">{errors.general}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <div className="form-group">
            <label>Nom complet</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Nom complet"
              required
            />
            {errors.name && <small className="error-text">{errors.name[0]}</small>}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@entreprise.com"
              required
            />
            {errors.email && <small className="error-text">{errors.email[0]}</small>}
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimum 6 caractères"
              required
            />
            {errors.password && <small className="error-text">{errors.password[0]}</small>}
          </div>

          <div className="form-group">
            <label>Confirmer le mot de passe</label>
            <input
              type="password"
              name="password_confirmation"
              value={form.password_confirmation}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Rôle</label>
            <select name="role" value={form.role} onChange={handleChange} required>
              <option value="" disabled>Choisir un rôle</option>
              <option value="gestionnaire">Gestionnaire (Stock, Clients, Commandes)</option>
              <option value="financier">Financier (Factures, Paiements)</option>
            </select>
            {errors.role && <small className="error-text">{errors.role[0]}</small>}
          </div>

          <div className="actions mt-4">
            <button
              type="button"
              className="btn-outline"
              onClick={() => navigate("/dashboard/users/list")}
            >
              Annuler
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Création..." : "Créer l'utilisateur"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UsersAdd;
