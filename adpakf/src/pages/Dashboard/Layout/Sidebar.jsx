import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaTimes, FaUsers, FaUserPlus, FaListUl, FaClipboardList, FaPlus, FaReceipt, FaBoxes, FaSignOutAlt, FaChartBar, FaIdCard, FaTruck } from "react-icons/fa";
import "./Sidebar.css";
import api from "../../../api/axios";
import logo from "../../../assets/images/logo.png";

function Sidebar({ isOpen, setOpen }) {
  const navigate = useNavigate();
  const [openClients, setOpenClients] = useState(true);
  const [openCommands, setOpenCommands] = useState(true);
  const [openFactures, setOpenFactures] = useState(true);
  const [openStock, setOpenStock] = useState(true);
  const [openUsers, setOpenUsers] = useState(true);
  const [openEmployees, setOpenEmployees] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [products, setProducts] = useState([]);

  // Computed state for low stock count
  const lowStockCount = products.filter(p => p.quantity <= 50).length;

  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;
  const role = user?.role || "user";

  const isAdmin = role === "admin";
  const isGestionnaire = role === "gestionnaire";
  const isFinancier = role === "financier";

  // Fetch counts
  useEffect(() => {
    const fetchUnreadCount = async () => {
      if (!(isAdmin || isFinancier)) return;
      try {
        const res = await api.get("/commands/unread-count");
        setUnreadCount(res.data.unread_count);
      } catch (err) { console.error("Erreur unread:", err); }
    };

    const fetchProductsForStock = async () => {
      if (!(isAdmin || isGestionnaire)) return;
      try {
        const res = await api.get("/products");
        setProducts(res.data);
      } catch (err) { console.error("Erreur fetching products:", err); }
    };

    fetchUnreadCount();
    fetchProductsForStock();

    const interval = setInterval(() => {
      fetchUnreadCount();
      fetchProductsForStock();
    }, 30000);

    window.addEventListener('factureCreated', fetchUnreadCount);
    window.addEventListener('commandSent', fetchUnreadCount);
    window.addEventListener('stockUpdated', fetchProductsForStock);

    return () => {
      clearInterval(interval);
      window.removeEventListener('factureCreated', fetchUnreadCount);
      window.removeEventListener('commandSent', fetchUnreadCount);
      window.removeEventListener('stockUpdated', fetchProductsForStock);
    };
  }, [isAdmin, isFinancier, isGestionnaire]);

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="logo">
        <button className="sidebar-close-btn" onClick={() => setOpen(false)}>
          <FaTimes />
        </button>
        <img src={logo} alt="ADpack Logo" className="sidebar-logo-img" />
        <div className="logo-info">
          <span>ADpack</span>
          <div className={`user-role-badge role-${role}`}>
            {role === "admin" ? "Administrateur" :
             role === "gestionnaire" ? "Gestionnaire" :
             role === "financier" ? "Financier" :
             role.charAt(0).toUpperCase() + role.slice(1)}
          </div>
        </div>
      </div>

      <nav>
        {isAdmin && (
          <NavLink
            to="/dashboard/statistics"
            className={({ isActive }) => isActive ? "menu-main active" : "menu-main"}
          >
            <FaChartBar className="icon-clients" />
            <span>Statistiques</span>
          </NavLink>
        )}

        {/* Utilisateurs (Admin Only) */}
        {isAdmin && (
          <>
            <button
              className="menu-main"
              onClick={() => setOpenUsers(!openUsers)}
            >
              <FaUsers className="icon-clients" />
              <span>Utilisateurs</span>
            </button>


            {openUsers && (
              <div className="submenu">
                <NavLink
                  to="/dashboard/users/add"
                  className={({ isActive }) =>
                    isActive ? "submenu-link active" : "submenu-link"
                  }
                >
                  <FaUserPlus className="icon-add" />
                  <span>Ajouter Utilisateur</span>
                </NavLink>

                <NavLink
                  to="/dashboard/users/list"
                  className={({ isActive }) =>
                    isActive ? "submenu-link active" : "submenu-link"
                  }
                >
                  <FaListUl className="icon-list" />
                  <span>Liste Utilisateurs</span>
                </NavLink>
              </div>
            )}
          </>
        )}

        {/* Employés (Admin & Financier) */}
        {(isAdmin || isFinancier) && (
          <>
            <button
              className="menu-main"
              onClick={() => setOpenEmployees(!openEmployees)}
            >
              <FaIdCard className="icon-clients" />
              <span>Employés</span>
            </button>

            {openEmployees && (
              <div className="submenu">
                {isAdmin && (
                  <NavLink
                    to="/dashboard/employees/add"
                    className={({ isActive }) =>
                      isActive ? "submenu-link active" : "submenu-link"
                    }
                  >
                    <FaPlus className="icon-add" />
                    <span>ajouter Employee</span>
                  </NavLink>
                )}

                <NavLink
                  to="/dashboard/employees/list"
                  className={({ isActive }) =>
                    isActive ? "submenu-link active" : "submenu-link"
                  }
                >
                  <FaListUl className="icon-list" />
                  <span>liste des Employés</span>
                </NavLink>
              </div>
            )}
          </>
        )}

        {/* Clients */}
        {(isAdmin || isGestionnaire) && (
          <>
            <button
              className="menu-main"
              onClick={() => setOpenClients(!openClients)}
            >
              <FaUsers className="icon-clients" />
              <span>Clients</span>
            </button>

            {openClients && (
              <div className="submenu">
                <NavLink
                  to="/dashboard/clients/add"
                  className={({ isActive }) =>
                    isActive ? "submenu-link active" : "submenu-link"
                  }
                >
                  <FaUserPlus className="icon-add" />
                  <span>Ajouter Client</span>
                </NavLink>

                <NavLink
                  to="/dashboard/clients/list"
                  className={({ isActive }) =>
                    isActive ? "submenu-link active" : "submenu-link"
                  }
                >
                  <FaListUl className="icon-list" />
                  <span>Liste des Clients</span>
                </NavLink>
              </div>
            )}
          </>
        )}

        {/* Commandes sans badge */}
        {(isAdmin || isGestionnaire) && (
          <>
            <button
              className="menu-main"
              onClick={() => setOpenCommands(!openCommands)}
            >
              <FaClipboardList className="icon-commands" />
              <span>Commandes</span>
            </button>

            {openCommands && (
              <div className="submenu">
                <NavLink
                  to="/dashboard/commands/add"
                  className={({ isActive }) =>
                    isActive ? "submenu-link active" : "submenu-link"
                  }
                >
                  <FaPlus className="icon-add" />
                  <span>Ajouter Commande</span>
                </NavLink>

                <NavLink
                  to="/dashboard/commands/list"
                  className={({ isActive }) =>
                    isActive ? "submenu-link active" : "submenu-link"
                  }
                >
                  <FaListUl className="icon-list" />
                  <span>Liste des Commandes</span>
                </NavLink>

                <NavLink
                  to="/dashboard/commands/tracking"
                  className={({ isActive }) =>
                    isActive ? "submenu-link active" : "submenu-link"
                  }
                >
                  <FaTruck className="icon-tracking" />
                  <span>Suivi Les Commandes</span>
                </NavLink>
              </div>
            )}
          </>
        )}

        {/* Factures avec badge notification */}
        {(isAdmin || isFinancier) && (
          <>
            <button
              className="menu-main"
              onClick={() => setOpenFactures(!openFactures)}
            >
              <FaReceipt className="icon-factures" />
              <span>Factures</span>
              {unreadCount > 0 && (
                <span className="notification-badge red">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </button>

            {openFactures && (
              <div className="submenu">
                  <NavLink
                    to="/dashboard/factures/envoyer"
                    className={({ isActive }) =>
                      isActive ? "submenu-link active submenu-link-with-badge" : "submenu-link submenu-link-with-badge"
                    }
                  >
                    <div className="submenu-link-badge-left">
                      <FaClipboardList className="icon-commands" />
                      <span>Liste des Factures (Envoyées)</span>
                    </div>
                    {unreadCount > 0 && (
                      <span className="submenu-badge red">
                        {unreadCount > 99 ? '99+' : unreadCount}
                      </span>
                    )}
                  </NavLink>

                {(isAdmin || isFinancier) && (
                  <>


                    <NavLink
                      to="/dashboard/factures/partiellement"
                      className={({ isActive }) =>
                        isActive ? "submenu-link active" : "submenu-link"
                      }
                    >
                      <FaListUl className="icon-list" />
                      <span>Paiement partiel</span>
                    </NavLink>

                    <NavLink
                      to="/dashboard/factures/payees"
                      className={({ isActive }) =>
                        isActive ? "submenu-link active" : "submenu-link"
                      }
                    >
                      <FaListUl className="icon-list" />
                      <span>Payée</span>
                    </NavLink>
                  </>
                )}
              </div>
            )}
          </>
        )}

        {/* Stock */}
        {(isAdmin || isGestionnaire) && (
          <>
            <button
              className="menu-main"
              onClick={() => setOpenStock(!openStock)}
            >
              <FaBoxes className="icon-stock" />
              <span>Stock</span>
              {lowStockCount > 0 && (
                <span className="notification-badge orange">
                  {lowStockCount}
                </span>
              )}
            </button>

            {openStock && (
              <div className="submenu">
                <NavLink
                  to="/dashboard/stock/add"
                  className={({ isActive }) =>
                    isActive ? "submenu-link active" : "submenu-link"
                  }
                >
                  <FaPlus className="icon-add" />
                  <span>Ajouter Produit</span>
                </NavLink>

                <NavLink
                  to="/dashboard/stock/list"
                  className={({ isActive }) =>
                    isActive ? "submenu-link active submenu-link-with-badge" : "submenu-link submenu-link-with-badge"
                  }
                >
                  <div className="submenu-link-badge-left">
                    <FaListUl className="icon-list" />
                    <span>Liste des Produits</span>
                  </div>
                  {lowStockCount > 0 && (
                    <span className="submenu-badge orange">
                      {lowStockCount}
                    </span>
                  )}
                </NavLink>
              </div>
            )}
          </>
        )}

        {/* Logout Button */}
        <button
          className="menu-main btn-logout"
          onClick={() => {
            localStorage.removeItem("user");
            localStorage.removeItem("token");
            navigate("/login");
          }}
        >
          <FaSignOutAlt />
          <span>Déconnexion</span>
        </button>

      </nav>
    </aside>
  );
}

export default Sidebar;
