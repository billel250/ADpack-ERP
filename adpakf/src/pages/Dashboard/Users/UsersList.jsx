import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./UsersList.css";

const UsersList = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    role: "",
    password: "",
    password_confirmation: "",
  });
  const [editLoading, setEditLoading] = useState(false);
  const [editErrors, setEditErrors] = useState({});

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      setError("Erreur lors de la récupération des utilisateurs");
    }
  };

  // ── Open Edit Modal ──────────────────────────────────────────
  const handleEditClick = (user) => {
    setEditUser(user);
    setEditForm({
      name: user.name,
      email: user.email,
      role: user.role,
      password: "",
      password_confirmation: "",
    });
    setEditErrors({});
    setError("");
    setSuccess("");
    setShowModal(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditLoading(true);
    setEditErrors({});
    setError("");
    setSuccess("");

    try {
      const payload = {
        name: editForm.name,
        email: editForm.email,
        role: editForm.role,
      };
      if (editForm.password) {
        payload.password = editForm.password;
        payload.password_confirmation = editForm.password_confirmation;
      }

      const res = await api.put(`/users/${editUser.id}`, payload);

      setUsers((prev) =>
        prev.map((u) => (u.id === editUser.id ? { ...u, ...res.data.user } : u))
      );
      setSuccess("Utilisateur modifié avec succès !");
      setShowModal(false);
    } catch (err) {
      if (err.response?.status === 422) {
        setEditErrors(err.response.data.errors || {});
      } else {
        setEditErrors({ general: "Erreur lors de la modification." });
      }
    } finally {
      setEditLoading(false);
    }
  };

  // ── Delete ───────────────────────────────────────────────────
  const handleDelete = async (userId) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet utilisateur ?")) return;
    try {
      setError("");
      setSuccess("");
      await api.delete(`/users/${userId}`);
      setSuccess("Utilisateur supprimé avec succès !");
      setUsers(users.filter((user) => user.id !== userId));
    } catch (err) {
      setError("Erreur lors de la suppression de l'utilisateur.");
    }
  };

  const roleLabel = (role) => {
    if (role === "admin") return "Administrateur";
    if (role === "gestionnaire") return "Gestionnaire";
    if (role === "financier") return "Financier";
    return role;
  };

  return (
    <div className="users-list-container">
      {/* Header */}
      <div className="ul-header">
        <h2>Liste des Utilisateurs</h2>
        <button className="btn-primary" onClick={() => navigate("/dashboard/users/add")}>
          + Ajouter Utilisateur
        </button>
      </div>

      {error   && <div className="alert-error">{error}</div>}
      {success && <div className="alert-success">{success}</div>}

      {/* Table */}
      <div className="users-table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Nom</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>Créé par</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-row">Aucun utilisateur trouvé.</td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={user.id}>
                  <td className="row-idx">{index + 1}</td>
                  <td className="user-name-cell">
                    <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                    <span>{user.name}</span>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`role-badge role-${user.role}`}>
                      {roleLabel(user.role)}
                    </span>
                  </td>
                  <td>
                    {user.creator ? (
                      <div className="creator-info">
                        <span className="creator-name">{user.creator.name}</span>
                        <span className="creator-role">{roleLabel(user.creator.role)}</span>
                      </div>
                    ) : (
                      <span className="no-creator">—</span>
                    )}
                  </td>
                  <td>
                    {user.role !== "admin" && (
                      <div className="action-btns">
                        <button
                          className="btn-edit"
                          onClick={() => handleEditClick(user)}
                          title="Modifier"
                        >
                          ✏️ Modifier
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDelete(user.id)}
                          title="Supprimer"
                        >
                          🗑️ Supprimer
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── Edit Modal ────────────────────────────────────────── */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Modifier l'utilisateur</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <form onSubmit={handleEditSubmit} className="modal-form">
              {editErrors.general && (
                <div className="alert-error">{editErrors.general}</div>
              )}

              <div className="form-group">
                <label>Nom complet</label>
                <input
                  type="text"
                  name="name"
                  value={editForm.name}
                  onChange={handleEditChange}
                  required
                />
                {editErrors.name && <small className="error-text">{editErrors.name[0]}</small>}
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={editForm.email}
                  onChange={handleEditChange}
                  required
                />
                {editErrors.email && <small className="error-text">{editErrors.email[0]}</small>}
              </div>

              <div className="form-group">
                <label>Rôle</label>
                <select name="role" value={editForm.role} onChange={handleEditChange} required>
                  <option value="gestionnaire">Gestionnaire</option>
                  <option value="financier">Financier</option>
                </select>
                {editErrors.role && <small className="error-text">{editErrors.role[0]}</small>}
              </div>

              <div className="form-group">
                <label>Nouveau mot de passe <span className="opt-label">(optionnel)</span></label>
                <input
                  type="password"
                  name="password"
                  value={editForm.password}
                  onChange={handleEditChange}
                  placeholder="Laisser vide pour ne pas changer"
                />
                {editErrors.password && <small className="error-text">{editErrors.password[0]}</small>}
              </div>

              {editForm.password && (
                <div className="form-group">
                  <label>Confirmer le mot de passe</label>
                  <input
                    type="password"
                    name="password_confirmation"
                    value={editForm.password_confirmation}
                    onChange={handleEditChange}
                  />
                </div>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowModal(false)}
                >
                  Annuler
                </button>
                <button type="submit" className="btn-primary" disabled={editLoading}>
                  {editLoading ? "Enregistrement..." : "Enregistrer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersList;
