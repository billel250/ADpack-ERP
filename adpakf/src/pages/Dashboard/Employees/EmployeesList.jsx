import { useState, useEffect } from "react";
import api from "../../../api/axios";
import "./Employees.css";
import "./EmployeesList.css";

function EmployeesList() {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  /* ── Absence / Overtime forms ─────────────────────────────── */
  const [absenceForm, setAbsenceForm] = useState(null);
  const [overtimeForm, setOvertimeForm] = useState(null);
  const [absenceData, setAbsenceData] = useState({ type: "", start_date: "", end_date: "" });
  const [overtimeData, setOvertimeData] = useState({ date: "", hours: 1, price: "", reason: "" });

  /* ── Edit modal state ─────────────────────────────────────── */
  const [showEditModal, setShowEditModal] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);
  const [editForm, setEditForm] = useState({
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
  const [editLoading, setEditLoading] = useState(false);
  const [editErrors, setEditErrors] = useState({});
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const userString = localStorage.getItem("user");
    const user = userString ? JSON.parse(userString) : null;
    setIsAdmin(user?.role === "admin");
  }, []);

  /* ── Helpers ──────────────────────────────────────────────── */
  const filteredEmployees = employees.filter((emp) => {
    const fullName = `${emp.first_name} ${emp.last_name}`.toLowerCase();
    const position = (emp.position || "").toLowerCase();
    const term = searchTerm.toLowerCase();
    return fullName.includes(term) || position.includes(term);
  });

  const fmt = (val) =>
    Number(val || 0).toLocaleString("fr-DZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const getCalculatedStatus = (emp) => {
    const today = new Date().toLocaleDateString("en-CA");
    const isAbsentToday = emp.absences?.some(
      (abs) => today >= abs.start_date && today <= abs.end_date
    );
    return isAbsentToday ? "inactive" : "active";
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  };

  /* ── Fetch ────────────────────────────────────────────────── */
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

  /* ── Open Edit Modal ──────────────────────────────────────── */
  const handleEditClick = (emp) => {
    setEditEmployee(emp);
    setEditForm({
      first_name:    emp.first_name    || "",
      last_name:     emp.last_name     || "",
      email:         emp.email         || "",
      phone:         emp.phone         || "",
      address:       emp.address       || "",
      date_of_birth: emp.date_of_birth || "",
      hire_date:     emp.hire_date     || "",
      position:      emp.position      || "",
      salary:        emp.salary        || "",
      status:        emp.status        || "active",
    });
    setEditErrors({});
    setError("");
    setSuccess("");
    setShowEditModal(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;
    if (name === "first_name" || name === "last_name") {
      newValue = value.replace(/[^a-zA-ZÀ-ÿ\s]/g, "");
    } else if (name === "phone") {
      newValue = value.replace(/\D/g, "").slice(0, 10);
    }
    setEditForm((prev) => ({ ...prev, [name]: newValue }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditLoading(true);
    setEditErrors({});
    setError("");
    setSuccess("");

    try {
      const payload = { ...editForm, salary: Number(editForm.salary) };
      await api.put(`/employees/${editEmployee.id}`, payload);
      setSuccess("Employé modifié avec succès !");
      setShowEditModal(false);
      await fetchEmployees();
    } catch (err) {
      if (err.response?.status === 422) {
        setEditErrors(err.response.data.errors || {});
      } else {
        setEditErrors({ general: err.response?.data?.message || "Erreur lors de la modification." });
      }
    } finally {
      setEditLoading(false);
    }
  };

  /* ── Delete Employee ──────────────────────────────────────── */
  const handleDeleteEmployee = async (empId, name) => {
    if (!window.confirm(`Voulez-vous vraiment supprimer l'employé "${name}" ?`)) return;
    try {
      setError("");
      setSuccess("");
      await api.delete(`/employees/${empId}`);
      setSuccess("Employé supprimé avec succès !");
      setEmployees((prev) => prev.filter((e) => e.id !== empId));
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la suppression.");
    }
  };

  /* ── Absence / Overtime handlers ──────────────────────────── */
  const handleAbsenceSubmit = async (e, employeeId) => {
    e.preventDefault();
    try {
      await api.post("/absences", { employee_id: employeeId, ...absenceData });
      setSuccess("Absence enregistrée !");
      setAbsenceForm(null);
      await fetchEmployees();
    } catch (err) {
      setError("Erreur lors de l'ajout.");
    }
  };

  const handleOvertimeSubmit = async (e, employeeId) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await api.post("/overtimes", {
        employee_id: employeeId,
        date:   overtimeData.date,
        hours:  Number(overtimeData.hours),
        price:  overtimeData.price ? Number(overtimeData.price) : null,
        reason: overtimeData.reason,
      });
      setSuccess("Heures supplémentaires ajoutées !");
      setOvertimeForm(null);
      setOvertimeData({ date: "", hours: 1, price: "", reason: "" });
      await fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'ajout des heures.");
    }
  };

  const handleDeleteAbsence = async (id) => {
    if (!window.confirm("Supprimer ?")) return;
    try {
      await api.delete(`/absences/${id}`);
      await fetchEmployees();
    } catch (err) {
      setError("Erreur suppression");
    }
  };

  const handleDeleteOvertime = async (id) => {
    if (!window.confirm("Supprimer ?")) return;
    try {
      await api.delete(`/overtimes/${id}`);
      await fetchEmployees();
    } catch (err) {
      setError("Erreur suppression");
    }
  };

  /* ── Render ───────────────────────────────────────────────── */
  return (
    <div className="employees-page horizontal-layout">
      <h1>Liste des Employés</h1>

      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Rechercher par nom ou poste..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {success && <div className="emp-alert success">{success}</div>}
      {error   && <div className="emp-alert error">{error}</div>}

      {filteredEmployees.length === 0 && (
        <div className="emp-empty-msg">Aucun employé trouvé.</div>
      )}

      <div className="emp-horizontal-list">
        {filteredEmployees.map((emp) => (
          <div className="emp-card horizontal" key={emp.id}>

            {/* ── Left side: avatar + status ── */}
            <div className="emp-card-header-side">
              <div className="emp-avatar large">
                {emp.first_name?.[0]}{emp.last_name?.[0]}
              </div>
              <span className={`emp-status-badge ${getCalculatedStatus(emp)}`}>
                {getCalculatedStatus(emp) === "active" ? "Actif" : "Inactif"}
              </span>
            </div>

            {/* ── Main content ── */}
            <div className="emp-card-main-content">

              {/* Info + Action Buttons row */}
              <div className="emp-top-row">
                <div className="emp-main-info">
                  <h3>{emp.first_name} {emp.last_name}</h3>
                  <span className="emp-pos">{emp.position}</span>
                  <div className="emp-details-row">
                    <span>📅 Recrutement: {emp.hire_date}</span>
                    <span>📞 {emp.phone || "—"}</span>
                    <span>📍 {emp.address || "—"}</span>
                  </div>
                </div>

                {/* ✏️ Modifier + 🗑️ Supprimer (Seulement pour admin) */}
                {isAdmin && (
                  <div className="emp-admin-actions">
                    <button
                      className="emp-btn-edit"
                      onClick={() => handleEditClick(emp)}
                      title="Modifier cet employé"
                    >
                      ✏️ Modifier
                    </button>
                    <button
                      className="emp-btn-delete"
                      onClick={() =>
                        handleDeleteEmployee(emp.id, `${emp.first_name} ${emp.last_name}`)
                      }
                      title="Supprimer cet employé"
                    >
                      🗑️ Supprimer
                    </button>
                  </div>
                )}
              </div>

              {/* Financial grid */}
              <div className="emp-financial-grid">
                <div className="fin-item">
                  <label>Salaire de base (Mensuel)</label>
                  <span>{fmt(emp.salary)} DA</span>
                </div>
                <div className="fin-item rate-daily">
                  <label>Taux Journalier (/26)</label>
                  <span className="pos-val">{fmt(emp.daily_rate)} DA</span>
                </div>
                <div className="fin-item rate-hourly">
                  <label>Taux Horaire (/8)</label>
                  <span className="pos-val">{fmt(emp.hourly_rate)} DA</span>
                </div>
                <div className="fin-item deduction">
                  <label>Absences ({emp.absence_days_this_month})</label>
                  <span>-{fmt(emp.deduction)} DA</span>
                </div>
                <div className="fin-item bonus">
                  <label>Heures Sup ({emp.overtime_hours_this_month})</label>
                  <span>+{fmt(emp.bonus)} DA</span>
                </div>
                <div className="fin-item net">
                  <label>Salaire NET</label>
                  <span className="net-val">{fmt(emp.net_salary)} DA</span>
                </div>
              </div>

              {/* Absence / Overtime quick actions */}
              <div className="emp-actions-row">
                <button
                  onClick={() => setAbsenceForm(absenceForm === emp.id ? null : emp.id)}
                  className="btn-small btn-absence"
                >
                  {absenceForm === emp.id ? "Fermer" : "+ Absence"}
                </button>
                <button
                  onClick={() => setOvertimeForm(overtimeForm === emp.id ? null : emp.id)}
                  className="btn-small btn-overtime"
                >
                  {overtimeForm === emp.id ? "Fermer" : "+ Heures Sup"}
                </button>
              </div>

              {absenceForm === emp.id && (
                <form onSubmit={(e) => handleAbsenceSubmit(e, emp.id)} className="mini-form">
                  <select
                    onChange={(e) => setAbsenceData({ ...absenceData, type: e.target.value })}
                    required
                  >
                    <option value="">Type d'absence...</option>
                    <option value="Maladie">Maladie</option>
                    <option value="Non justifiée">Non justifiée</option>
                    <option value="Congé">Congé</option>
                  </select>
                  <input
                    type="date"
                    onChange={(e) => setAbsenceData({ ...absenceData, start_date: e.target.value })}
                    required
                  />
                  <input
                    type="date"
                    onChange={(e) => setAbsenceData({ ...absenceData, end_date: e.target.value })}
                    required
                  />
                  <button type="submit">OK</button>
                </form>
              )}

              {overtimeForm === emp.id && (
                <form onSubmit={(e) => handleOvertimeSubmit(e, emp.id)} className="mini-form">
                  <input
                    type="date"
                    onChange={(e) => setOvertimeData({ ...overtimeData, date: e.target.value })}
                    required
                  />
                  <input
                    type="number"
                    step="0.5"
                    placeholder="Nb heures"
                    onChange={(e) => setOvertimeData({ ...overtimeData, hours: e.target.value })}
                    required
                  />
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Prix/h (Facultatif)"
                    onChange={(e) => setOvertimeData({ ...overtimeData, price: e.target.value })}
                  />
                  <button type="submit">OK</button>
                </form>
              )}

              {/* Logs */}
              <div className="emp-log-section">
                {emp.absences?.length > 0 && (
                  <div className="log-group red">
                    <strong>Absences:</strong>
                    {emp.absences.map((a) => (
                      <span key={a.id}>
                        {a.type} du {formatDate(a.start_date)} au {formatDate(a.end_date)}{" "}
                        <i onClick={() => handleDeleteAbsence(a.id)}>✕</i>
                      </span>
                    ))}
                  </div>
                )}
                {emp.overtimes?.length > 0 && (
                  <div className="log-group green">
                    <strong>Heures Sup:</strong>
                    {emp.overtimes.map((o) => (
                      <span key={o.id}>
                        {o.date} ({o.hours}h){" "}
                        <i onClick={() => handleDeleteOvertime(o.id)}>✕</i>
                      </span>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* ════════════ EDIT MODAL ════════════ */}
      {showEditModal && editEmployee && (
        <div className="emp-modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="emp-modal-card" onClick={(e) => e.stopPropagation()}>

            <div className="emp-modal-header">
              <div>
                <h3>Modifier l'employé</h3>
                <span className="emp-modal-subtitle">
                  {editEmployee.first_name} {editEmployee.last_name}
                </span>
              </div>
              <button className="emp-modal-close" onClick={() => setShowEditModal(false)}>✕</button>
            </div>

            <form onSubmit={handleEditSubmit} className="emp-modal-form">
              {editErrors.general && (
                <div className="emp-alert error">{editErrors.general}</div>
              )}

              <div className="emp-modal-grid">
                <div className="emp-mf-group">
                  <label>Prénom</label>
                  <input
                    name="first_name"
                    value={editForm.first_name}
                    onChange={handleEditChange}
                    required
                  />
                  {editErrors.first_name && <small className="emp-err">{editErrors.first_name[0]}</small>}
                </div>

                <div className="emp-mf-group">
                  <label>Nom</label>
                  <input
                    name="last_name"
                    value={editForm.last_name}
                    onChange={handleEditChange}
                    required
                  />
                  {editErrors.last_name && <small className="emp-err">{editErrors.last_name[0]}</small>}
                </div>

                <div className="emp-mf-group">
                  <label>Poste</label>
                  <input
                    name="position"
                    value={editForm.position}
                    onChange={handleEditChange}
                    required
                  />
                  {editErrors.position && <small className="emp-err">{editErrors.position[0]}</small>}
                </div>

                <div className="emp-mf-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={editForm.email}
                    onChange={handleEditChange}
                    required
                  />
                  {editErrors.email && <small className="emp-err">{editErrors.email[0]}</small>}
                </div>

                <div className="emp-mf-group">
                  <label>Téléphone</label>
                  <input
                    name="phone"
                    value={editForm.phone}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="emp-mf-group">
                  <label>Adresse</label>
                  <input
                    name="address"
                    value={editForm.address}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="emp-mf-group">
                  <label>Date de naissance</label>
                  <input
                    type="date"
                    name="date_of_birth"
                    value={editForm.date_of_birth}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="emp-mf-group">
                  <label>Date de recrutement</label>
                  <input
                    type="date"
                    name="hire_date"
                    value={editForm.hire_date}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="emp-mf-group">
                  <label>Salaire (DA)</label>
                  <input
                    type="number"
                    name="salary"
                    value={editForm.salary}
                    onChange={handleEditChange}
                    min="0"
                    step="0.01"
                    required
                  />
                  {editErrors.salary && <small className="emp-err">{editErrors.salary[0]}</small>}
                </div>

                <div className="emp-mf-group">
                  <label>Statut</label>
                  <select name="status" value={editForm.status} onChange={handleEditChange}>
                    <option value="active">Actif</option>
                    <option value="inactive">Inactif</option>
                  </select>
                </div>
              </div>

              <div className="emp-modal-actions">
                <button
                  type="button"
                  className="emp-btn-cancel"
                  onClick={() => setShowEditModal(false)}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="emp-btn-save"
                  disabled={editLoading}
                >
                  {editLoading ? "Enregistrement..." : "💾 Enregistrer"}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}

export default EmployeesList;
