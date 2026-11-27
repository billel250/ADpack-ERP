import { useEffect, useState } from "react";
import api from "../../../api/axios";
import "./CommandsList.css";

function CommandsList() {

  const [commands, setCommands] = useState([]);
  const [clients, setClients] = useState([]);
  const [products, setProducts] = useState([]);
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");

  const [sendingId, setSendingId] = useState(null);

  const [openEdit, setOpenEdit] = useState(false);

  const [editData, setEditData] = useState({
    id: null,
    client_id: "",
    command_date: "",
  });

  // ================= FETCH =================

  const fetchCommands = async () => {
    try {
      const res = await api.get("/commands");
      setCommands(res.data);
    } catch (error) {
      console.error("Erreur fetch commands:", error);
    }
  };

  const fetchClients = async () => {
    try {
      const res = await api.get("/clients");
      setClients(res.data);
    } catch (error) {
      console.error("Erreur fetch clients:", error);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.error("Erreur fetch products:", error);
    }
  };

  useEffect(() => {
    fetchCommands();
    fetchClients();
    fetchProducts();
  }, []);

  // ================= DELETE =================

  const handleDelete = async (id) => {

    if (!window.confirm("Supprimer cette commande ?")) return;

    try {
      await api.delete(`/commands/${id}`);
      fetchCommands();
    } catch {
      alert("Erreur suppression");
    }

  };

  // ================= SEND =================

  const handleSendCommand = async (cmd) => {

    if (cmd.status === "envoyer") return;

    if (!window.confirm("Envoyer cette commande ?")) return;

    try {

      setSendingId(cmd.id);

      await api.post(`/commands/${cmd.id}/send`);

      // Trigger an immediate custom event so Sidebar updates the notification badge
      window.dispatchEvent(new Event('commandSent'));

      fetchCommands();

    } catch (err) {

      alert(err.response?.data?.message || "Erreur lors de l'envoi");

    } finally {

      setSendingId(null);

    }

  };

  // ================= EDIT =================

  const handleOpenEdit = (cmd) => {

    setEditData({
      id: cmd.id,
      client_id: cmd.client?.id || "",
      command_date: cmd.command_date || "",
    });

    setItems(
      cmd.products?.map((p) => ({
        product_id: p.id,
        quantity_used: p.pivot.quantity_used,
        unit_of_measure: p.pivot.unit_of_measure || "Kg",
      })) || []
    );

    setOpenEdit(true);

  };

  const handleUpdate = async () => {

    if (!editData.client_id || !editData.command_date) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    try {

      await api.put(`/commands/${editData.id}`, {
        client_id: editData.client_id,
        command_date: editData.command_date,
      });

      await api.post(`/commands/${editData.id}/products`, {
        items: items
      });

      setOpenEdit(false);

      fetchCommands();

    } catch {

      alert("Erreur lors de la mise à jour");

    }

  };

  // ================= FILTER =================

  const filteredCommands = commands.filter((cmd) =>
    `${cmd.client?.first_name} ${cmd.client?.last_name} ${cmd.reference}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // ================= UI =================

  return (

    <div className="commands-page">

      <div className="commands-header">

        <div>
          <div className="commands-title">
            Commandes
          </div>

          <div className="commands-subtitle">
            Gestion des commandes clients
          </div>
        </div>

        <div className="commands-search">
          <input
            placeholder="Rechercher commande..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

      </div>

      <table className="commands-table">

        <thead>

          <tr>
            <th>Client</th>
            <th>Référence</th>
            <th>Produits</th>
            <th>Date</th>
            <th>Responsable</th>
            <th>Statut</th>
            <th style={{ textAlign: "center" }}>Actions</th>
          </tr>

        </thead>

        <tbody>

          {filteredCommands.length ? (

            filteredCommands.map((cmd) => (

              <tr key={cmd.id}>

                <td>
                  <div style={{ fontWeight: '600' }}>{cmd.client?.first_name} {cmd.client?.last_name}</div>
                  {cmd.client?.company && <div style={{ fontSize: '0.85em', color: '#64748b' }}>{cmd.client.company}</div>}
                </td>

                <td>
                  <b>{cmd.reference}</b>
                </td>

                <td>

                  {cmd.products?.length ? (

                    cmd.products.map((p, idx) => (
                      <span
                        key={`${p.id}-${idx}`}
                        className="product-chip"
                      >
                        {p.name} x{p.pivot.quantity_used} {p.pivot.unit_of_measure || "Kg"}
                      </span>
                    ))

                  ) : "-"}

                </td>

                <td>

                  {cmd.command_date
                    ? new Date(cmd.command_date)
                        .toLocaleDateString("fr-FR")
                    : "-"}

                </td>

                <td>
                  <div className="user-badge-cell">
                    <strong>{cmd.user?.name || "Admin"}</strong>
                    <span className="user-role-tag">{cmd.user?.role || "admin"}</span>
                  </div>
                </td>

                <td>
                    <span
                      className={
                        (cmd.status === "envoyer" || cmd.status === "envoyée")
                          ? "status status-envoyer"
                          : "status status-attente"
                      }
                    >
                      {(cmd.status === 'envoyer' || cmd.status === 'envoyée') ? 'Envoyée' : 'En attente'}
                    </span>
                </td>

                <td>

                  <div className="actions">

                    <button
                      className="action-btn"
                      onClick={() => handleOpenEdit(cmd)}
                    >
                      ✏
                    </button>

                    <button
                      className="action-btn action-delete"
                      onClick={() => handleDelete(cmd.id)}
                    >
                      🗑
                    </button>

                    <button
                      className="action-btn action-send"
                      disabled={
                        cmd.status === "envoyer" ||
                        sendingId === cmd.id
                      }
                      onClick={() => handleSendCommand(cmd)}
                    >
                      {sendingId === cmd.id ? "..." : "📤"}
                    </button>

                  </div>

                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td colSpan="6" style={{ textAlign: "center" }}>
                Aucune commande trouvée
              </td>

            </tr>

          )}

        </tbody>

      </table>

      {openEdit && (

        <div className="modal-overlay">

          <div className="modal">

            <h3>Modifier la commande</h3>

            <div className="form-group">

              <label>Client</label>

              <select
                value={editData.client_id}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    client_id: e.target.value,
                  })
                }
              >

                <option value="">Choisir</option>

                {clients.map((c) => (

                  <option key={c.id} value={c.id}>
                    {c.first_name} {c.last_name}
                  </option>

                ))}

              </select>

            </div>

            <div className="form-group">

              <label>Date de commande</label>

              <input
                type="date"
                value={editData.command_date}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    command_date: e.target.value,
                  })
                }
              />

            </div>

            <div className="form-group">

              <label>Produits</label>

              {items.map((item, index) => (

                <div key={index} className="product-row">

                  <select
                    value={item.product_id}
                    onChange={(e) => {
                      const newItems = [...items];
                      const prodId = e.target.value;
                      newItems[index].product_id = prodId;
                      const product = products.find(p => p.id == prodId);
                      newItems[index].unit_of_measure = product ? (product.unit_of_measure || "Kg") : "Kg";
                      setItems(newItems);
                    }}
                  >

                    <option value="">Choisir produit</option>

                    {products.map((p) => (

                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>

                    ))}

                  </select>

                  <input
                    type="number"
                    min="1"
                    value={item.quantity_used}
                    onChange={(e) => {
                      const newItems = [...items];
                      newItems[index].quantity_used = e.target.value;
                      setItems(newItems);
                    }}
                    step="0.01"
                  />
                  <span className="unit-label">{item.unit_of_measure || "Kg"}</span>

                </div>

              ))}

              <button
                className="btn-add-product"
                onClick={() =>
                  setItems([
                    ...items,
                    { product_id: "", quantity_used: 1 },
                  ])
                }
              >
                + Ajouter produit
              </button>

            </div>

            <div className="modal-actions">

              <button
                className="btn-cancel"
                onClick={() => setOpenEdit(false)}
              >
                Annuler
              </button>

              <button
                className="btn-save"
                onClick={handleUpdate}
              >
                Sauvegarder
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}

export default CommandsList;