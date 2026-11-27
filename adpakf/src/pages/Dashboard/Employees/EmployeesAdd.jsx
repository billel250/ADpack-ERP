import { useState } from "react";
import api from "../../../api/axios";
import "./Employees.css";

function EmployeesAdd() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address: "",
    date_of_birth: "",
    hire_date: "",
    position: "",
    salary: "",
    status: "active",
  });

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
    }

    setForm({ ...form, [name]: newValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await api.post("/employees", {
        ...form,
        salary: Number(form.salary),
      });
      setSuccess("Employé ajouté avec succès !");
      setForm({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        address: "",
        date_of_birth: "",
        hire_date: "",
        position: "",
        salary: "",
        status: "active",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'ajout.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="employees-page">
      <h1>Ajouter un Employé</h1>
      <p className="page-subtitle">Remplissez les informations du nouvel employé</p>

      {success && <div className="emp-alert success">{success}</div>}
      {error && <div className="emp-alert error">{error}</div>}

      <div className="emp-form-card">
        <h2> Informations de l'Employé</h2>
        <form onSubmit={handleSubmit}>
          <div className="emp-form-grid">
            <div className="emp-form-group">
              <label>Prénom</label>
              <input name="first_name" value={form.first_name} onChange={handleChange} required placeholder="prénom" />
            </div>
            <div className="emp-form-group">
              <label>Nom</label>
              <input name="last_name" value={form.last_name} onChange={handleChange} required placeholder="nom" />
            </div>

            <div className="emp-form-group">
              <label>Poste</label>
              <input name="position" value={form.position} onChange={handleChange} required placeholder="Ex: Technicien" />
            </div>
            <div className="emp-form-group">
              <label>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="example@gmail.com" />
            </div>

            <div className="emp-form-group">
              <label>Téléphone</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="0555..." />
            </div>
            <div className="emp-form-group">
              <label>Adresse</label>
              <input name="address" value={form.address} onChange={handleChange} placeholder="Ville, cité" />
            </div>

            <div className="emp-form-group">
              <label>Date de naissance</label>
              <input type="date" name="date_of_birth" value={form.date_of_birth} onChange={handleChange} />
            </div>
            <div className="emp-form-group">
              <label>Date de recrutement</label>
              <input type="date" name="hire_date" value={form.hire_date} onChange={handleChange} required />
            </div>

            <div className="emp-form-group">
              <label>Salaire (DA)</label>
              <input type="number" name="salary" value={form.salary} onChange={handleChange} min="0" step="0.01" required placeholder="0.00" />
            </div>
            <div className="emp-form-group">
              <label>Statut</label>
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="active">Actif</option>
                <option value="inactive">Inactif</option>
              </select>
            </div>
          </div>

          <div className="emp-form-footer">
            <button type="submit" className="emp-submit-btn" disabled={loading}>
              {loading ? "Enregistrement en cours..." : "Enregistrer l'employé"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeesAdd;
