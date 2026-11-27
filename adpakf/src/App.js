import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Layout/Dashboard";
import DashboardHome from "./pages/Dashboard/Home/DashboardHome";
import ClientsAdd from "./pages/Dashboard/Clients/ClientsAdd";
import ClientsList from "./pages/Dashboard/Clients/ClientsList";
import CommandsAdd from "./pages/Dashboard/Commands/CommandsAdd";
import CommandsList from "./pages/Dashboard/Commands/CommandsList";
import ProductsStock from "./pages/Dashboard/Products/ProductsStock";
import ProductsAdd from "./pages/Dashboard/Products/ProductsAdd";
import ProductsList from "./pages/Dashboard/Products/ProductsList";
import Statistics from "./pages/Dashboard/Statistics/Statistics";
import EmployeesAdd from "./pages/Dashboard/Employees/EmployeesAdd";
import EmployeesList from "./pages/Dashboard/Employees/EmployeesList";
import CommandsTracking from "./pages/Dashboard/Commands/CommandsTracking";

import Login from "./pages/Login";


// Factures
import FacturesEnvoyer from "./pages/Dashboard/Factures/FacturesEnvoyer";
import FacturesList from "./pages/Dashboard/Factures/FacturesList";
import FacturesAddFromCommand from "./pages/Dashboard/Factures/FacturesAddFromCommand";
import FactureView from "./pages/Dashboard/Factures/FactureView";
import FactureEdit from "./pages/Dashboard/Factures/FactureEdit";

import ProtectedRoute from "./components/ProtectedRoute";
import UsersList from "./pages/Dashboard/Users/UsersList";
import UsersAdd from "./pages/Dashboard/Users/UsersAdd";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Page par défaut → Connexion */}
        <Route path="/" element={<Login />} />

        <Route path="/login" element={<Login />} />

        {/* Dashboard protégé — accessible seulement si connecté */}
        <Route path="/dashboard" element={<ProtectedRoute />}>
          <Route element={<Dashboard />}>
            <Route index element={<DashboardHome />} />
            
            {/* Commun à tous les rôles */}
            <Route element={<ProtectedRoute allowedRoles={["admin", "gestionnaire", "financier"]} />}>
               <Route path="commands/tracking" element={<CommandsTracking />} />
            </Route>

            {/* Administrateur seulement */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="users/list" element={<UsersList />} />
              <Route path="users/add" element={<UsersAdd />} />
              <Route path="statistics" element={<Statistics />} />
              <Route path="employees/add" element={<EmployeesAdd />} />
            </Route>

            {/* Administrateur & Gestionnaire */}
            <Route element={<ProtectedRoute allowedRoles={["admin", "gestionnaire"]} />}>
              <Route path="clients/add" element={<ClientsAdd />} />
              <Route path="clients/list" element={<ClientsList />} />
              
              <Route path="commands/add" element={<CommandsAdd />} />
              <Route path="commands/list" element={<CommandsList />} />
              
              <Route path="stock" element={<ProductsStock />} />
              <Route path="stock/add" element={<ProductsAdd />} />
              <Route path="stock/list" element={<ProductsList />} />
            </Route>

            {/* Administrateur & Financier */}
            <Route element={<ProtectedRoute allowedRoles={["admin", "financier"]} />}>
              <Route path="factures/envoyer" element={<FacturesEnvoyer />} />
              <Route path="factures/add/:id" element={<FacturesAddFromCommand />} />
              <Route path="factures/add-from-command/:commandId" element={<FacturesAddFromCommand />} />
              <Route path="factures/non-payees" element={<FacturesList status="created" />} />
              <Route path="factures/partiellement" element={<FacturesList status="partial" />} />
              <Route path="factures/payees" element={<FacturesList status="paid" />} />
              <Route path="factures/view/:id" element={<FactureView />} />
              <Route path="factures/edit/:id" element={<FactureEdit />} />
              <Route path="employees/list" element={<EmployeesList />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
