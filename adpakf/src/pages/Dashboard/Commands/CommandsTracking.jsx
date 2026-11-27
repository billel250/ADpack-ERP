import { useState, useEffect } from "react";
import api from "../../../api/axios";
import { FaTruck, FaEnvelope, FaCheckCircle, FaClock, FaExclamationCircle, FaUser, FaBuilding, FaPhone } from "react-icons/fa";
import "./CommandsTracking.css";

function CommandsTracking() {
  const [commands, setCommands] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [transmissionFilter, setTransmissionFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const getPaymentStatus = (command) => {
    if (!command.factures || command.factures.length === 0) return { label: "Non facturée", class: "unbilled" };

    const statuses = command.factures.map(f => {
      const paid = Number(f.paid_amount);
      const total = Number(f.total_amount);
      if (paid >= total) return "paid";
      if (paid > 0) return "partial";
      return "unpaid";
    });

    if (statuses.every(s => s === "paid")) return { label: "Payée (Total)", class: "paid" };
    if (statuses.some(s => s === "partial" || s === "paid")) return { label: "Payée (Partiel)", class: "partial" };
    return { label: "Non payée", class: "unpaid" };
  };

  const filteredCommands = commands.filter((cmd) => {
    // Basic search filtering
    const reference = (cmd.reference || "").toLowerCase();
    const clientName = `${cmd.client?.first_name} ${cmd.client?.last_name}`.toLowerCase();
    const term = searchTerm.toLowerCase();
    const matchesSearch = reference.includes(term) || clientName.includes(term);

    // Payment filtering
    const payStatus = getPaymentStatus(cmd);
    const matchesPayment = paymentFilter === "all" || payStatus.class === paymentFilter;

    // Status filtering
    const matchesStatus = statusFilter === "all" || cmd.trip_status === statusFilter;

    // Transmission filtering
    const matchesTransmission = transmissionFilter === "all" || cmd.transmission_status === transmissionFilter;

    return matchesSearch && matchesPayment && matchesStatus && matchesTransmission;
  });

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isFinancier = user.role === "financier";

  const fetchCommands = async () => {
    try {
      const res = await api.get("/commands");
      // filter only those sent or being processed
      setCommands(res.data.filter(c => c.status === 'envoyer' || c.status === 'envoyée'));
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Erreur lors du chargement des commandes.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommands();
  }, []);

  const handleUpdate = async (id, field, value) => {
    try {
      await api.put(`/commands/${id}/tracking`, { [field]: value });
      setSuccess("Suivi mis à jour !");
      fetchCommands();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Erreur lors de la mise à jour.");
      setTimeout(() => setError(""), 3000);
    }
  };


  const notifyViaGmail = (command) => {
    const client = command.client;
    if (!client.email) {
      alert("Le client n'a pas d'adresse email enregistrée.");
      return;
    }

    const subject = encodeURIComponent(`Votre commande ${command.reference} est prête - ADpack`);
    const body = encodeURIComponent(
      `Bonjour ${client.first_name} ${client.last_name},\n\n` +
      `Nous avons le plaisir de vous informer que votre commande est prête.\n\n` +
      `Nous vous prions de bien vouloir nous indiquer une date qui vous convient pour la réception de votre commande, ainsi que votre mode de livraison préféré (remise en main propre ou envoi via un service de livraison).\n\n` +
      `Nous restons dans l’attente de votre confirmation afin d’organiser la livraison dans les meilleures conditions.\n\n` +
      `Cordialement,\nL’équipe ADpack`
    );

    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${client.email}&su=${subject}&body=${body}`, '_blank');
  };

  if (loading) return <div className="loading-container"><div className="loader"></div></div>;

  return (
    <div className="tracking-page">
      <div className="tracking-header">
        <h1> Suivi des Commandes & Livraisons</h1>
        <p>Gérez le statut des commandes, les livraisons et informez vos clients par email.</p>
        
        <div className="search-bar-inline filters-wrapper">
          <div className="search-input-group">
            <input
              type="text"
              placeholder="Rechercher par référence ou client..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="tracking-search-input"
            />
          </div>

          <div className="filter-select-group">
            <select 
              value={paymentFilter} 
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="tracking-filter-select"
            >
              <option value="all">Tous les Paiements</option>
              <option value="paid">Payée</option>
              <option value="partial">Partiel</option>
            </select>

            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="tracking-filter-select"
            >
              <option value="all">Tous les Statuts</option>
              <option value="pas_encore">Pas encore</option>
              <option value="en_cours">En cours</option>
              <option value="termine">Terminé</option>
            </select>

            <select 
              value={transmissionFilter} 
              onChange={(e) => setTransmissionFilter(e.target.value)}
              className="tracking-filter-select"
            >
              <option value="all">Toutes les Transmissions</option>
              <option value="en_attente">En attente</option>
              <option value="envoye">Envoyé</option>
            </select>
          </div>
        </div>
      </div>

      {success && <div className="alert-msg success">{success}</div>}
      {error && <div className="alert-msg error">{error}</div>}

      <div className="tracking-table-container">
        <table className="tracking-table">
          <thead>
            <tr>
              <th>Référence</th>
              <th>Client / Entreprise</th>
              <th>Date</th>
              <th>Paiement</th>
              <th>Statut de la commande</th>
              <th>Service Livraison</th>
              <th>Transmission</th>
              <th>Date d'envoi</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCommands.map((cmd) => {
              const payStatus = getPaymentStatus(cmd);
              return (
                <tr key={cmd.id}>
                  <td className="col-ref">
                    <span className="ref-text">{cmd.reference}</span>
                  </td>
                  <td className="col-client">
                    <div className="client-cell">
                      <div className="client-name">{cmd.client.first_name} {cmd.client.last_name}</div>
                      <div className="client-meta">
                        <span className="client-company">{cmd.client.company || "Individuel"}</span>
                        <span className="client-phone">{cmd.client.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="col-date">
                    {new Date(cmd.command_date).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="col-payment">
                    <span className={`payment-badge-small ${payStatus.class}`}>
                      {payStatus.label}
                    </span>
                  </td>
                  <td className="col-status">
                    <select
                      value={cmd.trip_status}
                      onChange={(e) => handleUpdate(cmd.id, 'trip_status', e.target.value)}
                      className={`status-select-mini ${cmd.trip_status}`}
                      disabled={isFinancier}
                    >
                      <option value="pas_encore">Pas encore</option>
                      <option value="en_cours">En cours</option>
                      <option value="termine">Terminé</option>
                    </select>
                  </td>
                  <td className="col-delivery">
                    <select
                      value={cmd.delivery_method || ""}
                      onChange={(e) => handleUpdate(cmd.id, 'delivery_method', e.target.value)}
                      className="table-select"
                      disabled={isFinancier}
                    >
                      <option value="">Sélectionner...</option>
                      <option value="societe">Société</option>
                      <option value="livreur">Livreur</option>
                    </select>
                  </td>
                  <td className="col-transmission">
                    <select
                      value={cmd.transmission_status}
                      onChange={(e) => handleUpdate(cmd.id, 'transmission_status', e.target.value)}
                      className="table-select"
                      disabled={isFinancier}
                    >
                      <option value="en_attente">Attente</option>
                      <option value="envoye">Envoyé</option>
                    </select>
                  </td>
                  <td className="col-dispatch">
                    <input
                      type="date"
                      value={cmd.dispatch_date ? cmd.dispatch_date.split('T')[0] : ""}
                      onChange={(e) => handleUpdate(cmd.id, 'dispatch_date', e.target.value)}
                      className="table-input-date"
                      disabled={isFinancier}
                    />
                  </td>
                  <td className="col-actions">
                    {!isFinancier && (
                      <button className="gmail-icon-btn" title="Notifier par Gmail" onClick={() => notifyViaGmail(cmd)}>
                        <FaEnvelope />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {commands.length === 0 && (
        <div className="empty-state">
          <FaTruck className="empty-icon" />
          <h3>Aucune commande en cours de livraison</h3>
          <p>Les commandes apparaîtront ici une fois qu'elles seront envoyées par le gestionnaire.</p>
        </div>
      )}
    </div>
  );
}

export default CommandsTracking;
