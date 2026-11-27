import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "./FacturesEnvoyer.css";

function FacturesEnvoyer() {
  const [commands, setCommands] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCommands = async () => {
      try {
        const res = await api.get("/commands?status=envoyer");
        setCommands(res.data);
      } catch (err) {
        console.error("Erreur fetch commandes envoyer:", err);
      }
    };
    fetchCommands();
  }, []);

  return (
    <div className="corporate-container">
      <h2 className="corporate-title">Liste des Commandes Envoyées</h2>

      <div className="table-container">
        <table className="corporate-table">
          <thead>
            <tr>
              <th>Référence</th>
              <th>Client</th>
              <th>Date Commande</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {commands.length ? (
              commands.map((cmd) => (
                <tr key={cmd.id}>
                  <td>{cmd.reference}</td>
                  <td>{cmd.client?.first_name} {cmd.client?.last_name}</td>
                  <td>{cmd.command_date ? new Date(cmd.command_date).toLocaleDateString("fr-FR") : "-"}</td>
                  <td>
                    <span className={`status-chip ${cmd.status}`}>
                      {cmd.status === 'envoyer' ? 'Envoyée' : cmd.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn-primary"
                      onClick={() => navigate(`/dashboard/factures/add-from-command/${cmd.id}`)}
                    >
                      Ajouter une Facture
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center">
                  Aucune commande envoyée
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FacturesEnvoyer;
