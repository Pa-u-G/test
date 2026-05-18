import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Components públics (botiga)
import DashboardTienda from "./pages/store/dashboardTienda/dashboard";
import CategoryPage from './pages/store/category/CategoryPage';
import Solutions from './pages/store/solutions/solutions';

// Components d'admin (protegits)
import Dashboard from "./pages/dashboard";
import Categories from "./pages/categorias/categories";
import Caracteristicas from "./pages/caracteristicas/caracteristicas";
import CharacteristicTypeShow from "./pages/caracteristicas/show";
import Products from "./pages/products/Products";
import Create_product from "./pages/products/Create";
import Edit_product from "./pages/products/Edit";
import Packs from "./pages/Packs/packs";
import PackShow from "./pages/Packs/packShow";
import Pack_create from "./pages/Packs/create";
import Pack_edit from "./pages/Packs/edit";
import SolutionsShow from "./pages/solutions/solutions";
import SolutionDetail from "./pages/solutions/SolutionDetail";

// Components de client (protegits - només usuaris loguejats)
import PerfilCliente from "./pages/store/perfil/Perfil";

// Altres
import Icons from "./assets/icons";
import Login from "./pages/login/Login";
import Register from "./pages/login/Register"; // ← AFEGIR AIXÒ

import ProductPage from './pages/store/products/ProductPage'
import ProductsPage from './pages/store/products/Products';

function App() {
  return (
    <AuthProvider>
      <Icons />
      <BrowserRouter>
        <Routes>
          {/* RUTES PÚBLIQUES (tothom pot veure) */}
          <Route path="/" element={<DashboardTienda />} />
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route path="/product/:id" element={< ProductPage />}/>
          <Route path="/products/" element={< ProductsPage />}/>
          <Route path="/solutions" element={<Solutions />} />
          
          {/* RUTES DE LOGIN I REGISTER */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} /> {/* ← AFEGIR AIXÒ */}
          
          {/* RUTES PROTEGIDES DE CLIENT (qualsevol usuari loguejat) */}
          <Route path="/perfil" element={
            <ProtectedRoute allowedRoles={['cliente', 'admin']}>
              <PerfilCliente />
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
