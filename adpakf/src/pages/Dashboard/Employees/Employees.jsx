import { useState, useEffect } from "react";
import api from "../../../api/axios";
import "./Employees.css";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Absence form state
  const [absenceForm, setAbsenceForm] = useState(null); // employee id or null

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

  const [absenceData, setAbsenceData] = useState({
    type: "",
    start_date: new Date().toLocaleDateString('en-CA'),
    end_date: new Date().toLocaleDateString('en-CA'),
    reason: "",
  });

  const fetchEmployees = async () => {
    try {
      const res = await api.get("/employees");
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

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
      await fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'ajout.");
    } finally {
      setLoading(false);
    }
  };

  const handleAbsenceSubmit = async (e, employeeId) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await api.post("/absences", {
        employee_id: employeeId,
        ...absenceData,
      });
      setSuccess("Absence enregistrée !");
      setAbsenceForm(null);
      setAbsenceData({ 
        type: "", 
        start_date: new Date().toLocaleDateString('en-CA'), 
        end_date: new Date().toLocaleDateString('en-CA'), 
        reason: "" 
      });
      await fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'ajout de l'absence.");
    }
  };

  const handleDeleteAbsence = async (absenceId) => {
    if (!window.confirm("Supprimer cette absence ?")) return;
    try {
      await api.delete(`/absences/${absenceId}`);
      setSuccess("Absence supprimée !");
      await fetchEmployees();
    } catch (err) {
      setError("Erreur suppression absence.");
    }
  };

  const fmt = (val) =>
    Number(val || 0).toLocaleString("fr-DZ", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const getCalculatedStatus = (emp) => {
    const today = new Date().toLocaleDateString('en-CA');
    const isAbsentToday = emp.absences?.some((abs) => {
      return today >= abs.start_date && today <= abs.end_date;
    });
    return isAbsentToday ? "inactive" : "active";
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  };

  return (
    <div className="employees-page">
      <h1>Gestion des Employés</h1>
      <p className="page-subtitle">Ajoutez et consultez les employés et leurs absences</p>

      {success && <div className="emp-alert success">{success}</div>}
      {error && <div className="emp-alert error">{error}</div>}

      {/* ========== ADD EMPLOYEE FORM ========== */}
      <div className="emp-form-card">
        <h2>➕ Ajouter un Employé</h2>
        <form onSubmit={handleSubmit}>
          <div className="emp-form-grid">
            <div className="emp-form-group">
              <label>Prénom</label>
              <input name="first_name" value={form.first_name} onChange={handleChange} required />
            </div>
            <div className="emp-form-group">
              <label>Nom</label>
              <input name="last_name" value={form.last_name} onChange={handleChange} required />
            </div>
            <div className="emp-form-group">
              <label>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="emp-form-group">
              <label>Téléphone</label>
              <input name="phone" value={form.phone} onChange={handleChange} />
            </div>
            <div className="emp-form-group">
              <label>Adresse</label>
              <input name="address" value={form.address} onChange={handleChange} />
            </div>
            <div className="emp-form-group">
              <label>Date de naissance</label>
              <input type="date" name="date_of_birth" value={form.date_of_birth} onChange={handleChange} />
            </div>
            <div className="emp-form-group">
              <label>Date d'embauche</label>
              <input type="date" name="hire_date" value={form.hire_date} onChange={handleChange} required />
            </div>
            <div className="emp-form-group">
              <label>Poste</label>
              <input name="position" value={form.position} onChange={handleChange} required />
            </div>
            <div className="emp-form-group">
              <label>Salaire (DA)</label>
              <input type="number" name="salary" value={form.salary} onChange={handleChange} min="0" step="0.01" required />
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
              {loading ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </div>

      {/* ========== EMPLOYEES CARDS ========== */}
      <h2 className="emp-section-title">📋 Liste des Employés ({employees.length})</h2>

      {employees.length === 0 ? (
        <div className="emp-empty">
          <div className="emp-empty-icon">👤</div>
          <p>Aucun employé enregistré pour le moment.</p>
        </div>
      ) : (
        <div className="emp-cards-grid">
          {employees.map((emp) => (
            <div className="emp-card" key={emp.id}>
              <div className="emp-card-header">
                <div className="emp-avatar">
                  {emp.first_name?.[0]}{emp.last_name?.[0]}
                </div>
                <div className="emp-card-header-info">
                  <div className="emp-card-name">{emp.first_name} {emp.last_name}</div>
                  <div className="emp-card-position">{emp.position}</div>
                </div>
                <span className={`emp-status-badge ${getCalculatedStatus(emp)}`}>
                  {getCalculatedStatus(emp) === "active" ? "Actif" : "Inactif"}
                </span>
              </div>

              <div className="emp-card-body">
                <div className="emp-info-grid">
                  <div className="emp-info-item">
                    <span className="emp-info-label">Email</span>
                    <span className="emp-info-value">{emp.email}</span>
                  </div>
                  <div className="emp-info-item">
                    <span className="emp-info-label">Téléphone</span>
                    <span className="emp-info-value">{emp.phone || "—"}</span>
                  </div>
                  <div className="emp-info-item">
                    <span className="emp-info-label">Adresse</span>
                    <span className="emp-info-value">{emp.address || "—"}</span>
                  </div>
                  <div className="emp-info-item">
                    <span className="emp-info-label">Date de naissance</span>
                    <span className="emp-info-value">{emp.date_of_birth || "—"}</span>
                  </div>
                  <div className="emp-info-item">
                    <span className="emp-info-label">Date d'embauche</span>
                    <span className="emp-info-value">{emp.hire_date}</span>
                  </div>
                  <div className="emp-info-item">
                    <span className="emp-info-label">Statut</span>
                    <span className="emp-info-value">{getCalculatedStatus(emp) === "active" ? "Actif" : "Inactif"}</span>
                  </div>
                </div>

                {/* Absence badge */}
                <div className="emp-absence-badge">
                  📅 Jours d'absence (ce mois) : {emp.absence_days_this_month || 0}
                </div>

                {/* Salary section */}
                <div className="emp-salary-section">
                  <div className="emp-salary-row">
                    <span className="emp-salary-label">Salaire brut</span>
                    <span className="emp-salary-val">{fmt(emp.salary)} DA</span>
                  </div>
                  <div className="emp-salary-row">
                    <span className="emp-salary-label">Déduction absences</span>
                    <span className="emp-salary-val deduction">-{fmt(emp.deduction)} DA</span>
                  </div>
                  <div className="emp-salary-row">
                    <span className="emp-salary-label">Salaire net</span>
                    <span className="emp-salary-val net">{fmt(emp.net_salary)} DA</span>
                  </div>
                </div>

                {/* Absences list */}
                {emp.absences && emp.absences.length > 0 && (
                  <div style={{ marginTop: "0.8rem" }}>
                    <span className="emp-info-label">Absences :</span>
                    <ul style={{ marginTop: "0.3rem", paddingLeft: "1rem", fontSize: "0.82rem", color: "#475569" }}>
                      {emp.absences.map((abs) => (
                        <li key={abs.id} style={{ marginBottom: "0.3rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span>{abs.type} du {formatDate(abs.start_date)} au {formatDate(abs.end_date)} {abs.reason && `(${abs.reason})`}</span>
                          <button
                            onClick={() => handleDeleteAbsence(abs.id)}
                            style={{ border: "none", background: "#fee2e2", color: "#dc2626", borderRadius: "6px", padding: "0.15rem 0.5rem", cursor: "pointer", fontSize: "0.75rem", fontWeight: 600 }}
                          >
                            ✕
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Add Absence toggle */}
                {absenceForm === emp.id ? (
                  <form onSubmit={(e) => handleAbsenceSubmit(e, emp.id)} style={{ marginTop: "1rem", background: "#f1f5f9", borderRadius: "10px", padding: "0.8rem" }}>
                    <div className="emp-form-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
                      <div className="emp-form-group">
                        <label>Type</label>
                        <select value={absenceData.type} onChange={(e) => setAbsenceData({ ...absenceData, type: e.target.value })} required>
                          <option value="">Choisir...</option>
                          <option value="Congé maladie">Congé maladie</option>
                          <option value="Absence injustifiée">Absence injustifiée</option>
                          <option value="Congé annuel">Congé annuel</option>
                          <option value="Autre">Autre</option>
                        </select>
                      </div>
                      <div className="emp-form-group">
                        <label>Motif</label>
                        <input value={absenceData.reason} onChange={(e) => setAbsenceData({ ...absenceData, reason: e.target.value })} />
                      </div>
                      <div className="emp-form-group">
                        <label>Date début</label>
                        <input type="date" value={absenceData.start_date} onChange={(e) => setAbsenceData({ ...absenceData, start_date: e.target.value })} required />
                      </div>
                      <div className="emp-form-group">
                        <label>Date fin</label>
                        <input type="date" value={absenceData.end_date} onChange={(e) => setAbsenceData({ ...absenceData, end_date: e.target.value })} required />
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.6rem", justifyContent: "flex-end" }}>
                      <button type="button" onClick={() => setAbsenceForm(null)} style={{ padding: "0.4rem 1rem", borderRadius: "8px", border: "1px solid #e2e8f0", background: "white", cursor: "pointer", fontSize: "0.85rem" }}>Annuler</button>
                      <button type="submit" className="emp-submit-btn" style={{ padding: "0.4rem 1rem", fontSize: "0.85rem" }}>Enregistrer</button>
                    </div>
                  </form>
                ) : (
                  <button
                    onClick={() => {
                      setAbsenceForm(emp.id);
                      setAbsenceData({ 
                        type: "", 
                        start_date: new Date().toLocaleDateString('en-CA'), 
                        end_date: new Date().toLocaleDateString('en-CA'), 
                        reason: "" 
                      });
                    }}
                    style={{ marginTop: "0.8rem", border: "1.5px dashed #cbd5e1", borderRadius: "10px", background: "transparent", color: "#6366f1", width: "100%", padding: "0.5rem", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem", fontFamily: "Inter, sans-serif" }}
                  >
                    + Ajouter une absence
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Employees;
