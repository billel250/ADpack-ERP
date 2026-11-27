import { useEffect, useState } from "react";
import api from "../../../api/axios";
import "./ClientsList.css";

function ClientsList() {

  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");

  const [openEdit, setOpenEdit] = useState(false);
  const [currentClient, setCurrentClient] = useState(null);

  // ================= FETCH =================

  const fetchClients = async () => {
    try {

      const res = await api.get("/clients");
      setClients(res.data);

    } catch (error) {

      console.error(error);

    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // ================= ACTIONS =================

  const handleEdit = (client) => {

    setCurrentClient(client);
    setOpenEdit(true);

  };

  const handleUpdate = async () => {

    try {

      await api.put(`/clients/${currentClient.id}`, currentClient);

      setOpenEdit(false);

      fetchClients();

    } catch {

      alert("Erreur modification");

    }

  };

  const handleDelete = async (id) => {

    if (!window.confirm("Supprimer ce client ?")) return;

    try {

      await api.delete(`/clients/${id}`);

      fetchClients();

    } catch {

      alert("Erreur suppression");

    }

  };

  // ================= FILTER =================

  const filteredClients = clients.filter((c) =>
    `${c.first_name} ${c.last_name} ${c.email} ${c.company} ${c.nif}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // ================= UI =================

  return (

    <div className="clients-page">

      {/* HEADER */}

      <div className="clients-header">

        <div>

          <h2>Clients</h2>

          <p>Gestion des clients et sociétés</p>

        </div>



      </div>

      {/* SEARCH */}

      <div className="clients-search">

        <input
          type="text"
          placeholder="Rechercher client..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* TABLE */}

      <div className="table-container">

        <table className="clients-table">

          <thead>

            <tr>

              <th>Client</th>

              <th>Téléphone</th>

              <th>Société</th>
              <th>NIF</th>
              <th>Adresse</th>

              <th style={{ textAlign: "center" }}>Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredClients.length ? (

              filteredClients.map((client) => (

                <tr key={client.id}>

                  {/* CLIENT */}

                  <td>

                    <div className="client-info">

                      <div className="client-avatar">
                        {client.first_name?.charAt(0)}
                      </div>

                      <div>

                        <div className="client-name">
                          {client.first_name} {client.last_name}
                        </div>

                        <div className="client-email">
                          {client.email}
                        </div>

                      </div>

                    </div>

                  </td>

                  {/* PHONE */}

                  <td>
                    {client.phone || "-"}
                  </td>

                  {/* COMPANY */}

                  <td>
                    {client.company ? (
                      <span className="company-badge">
                        {client.company}
                      </span>
                    ) : "-"}
                  </td>

                  {/* NIF */}
                  <td>
                    {client.nif || "-"}
                  </td>

                  {/* ADDRESS */}
                  <td>
                    {client.address || "-"}
                  </td>

                  {/* ACTIONS */}

                  <td>

                    <div className="actions">

                      <button
                        className="btn-edit"
                        onClick={() => handleEdit(client)}
                      >
                        ✏
                      </button>

                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(client.id)}
                      >
                        🗑
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td colSpan="5" className="no-data">
                  Aucun client trouvé
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* MODAL EDIT */}

      {openEdit && currentClient && (

        <div className="modal-overlay">

          <div className="modal">

            <h3>Modifier Client</h3>

            <div className="form-grid">

              <input
                placeholder="Nom"
                value={currentClient.first_name}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                  setCurrentClient({
                    ...currentClient,
                    first_name: val
                  });
                }}
              />

              <input
                placeholder="Prénom"
                value={currentClient.last_name}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                  setCurrentClient({
                    ...currentClient,
                    last_name: val
                  });
                }}
              />

              <input
                placeholder="Téléphone"
                value={currentClient.phone || ""}
                onChange={(e) => {
                  let val = e.target.value.replace(/\D/g, "").slice(0, 10);
                  if (val.length >= 1 && val[0] !== "0") {
                    val = "";
                  } else if (val.length >= 2) {
                    const prefix = val.slice(0, 2);
                    if (!["05", "06", "07"].includes(prefix)) {
                      val = val.slice(0, 1);
                    }
                  }
                  setCurrentClient({
                    ...currentClient,
                    phone: val
                  });
                }}
              />

              <input
                placeholder="Email"
                value={currentClient.email || ""}
                onChange={(e) =>
                  setCurrentClient({
                    ...currentClient,
                    email: e.target.value
                  })
                }
              />

              <input
                placeholder="Société"
                value={currentClient.company || ""}
                onChange={(e) =>
                  setCurrentClient({
                    ...currentClient,
                    company: e.target.value
                  })
                }
              />

              <input
                placeholder="NIF (Numéros uniquement)"
                value={currentClient.nif || ""}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "");
                  setCurrentClient({
                    ...currentClient,
                    nif: val
                  });
                }}
              />

              <input
                placeholder="Adresse"
                value={currentClient.address || ""}
                onChange={(e) =>
                  setCurrentClient({
                    ...currentClient,
                    address: e.target.value
                  })
                }
              />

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

export default ClientsList;
