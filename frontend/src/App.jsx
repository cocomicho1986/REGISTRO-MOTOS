// frontend/src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from "./hooks/useAuth";
import Layout from './components/Layout/Layout'; 
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ProfileView from './components/ProfileView';
import MenuPrincipal from './components/MenuPrincipal';
import MotoListPublica from './components/MotoListPublica';
import MotoListAdmin from './components/MotoListAdmin';
import MotoForm from './components/MotoForm';
import GemaListPublica from './components/GemaListPublica';
import GemaListAdmin from './components/GemaListAdmin';
import GemaForm from './components/GemaForm';
import RunaListPublica from './components/RunaListPublica';
import RunaListAdmin from './components/RunaListAdmin';
import RunaForm from './components/RunaForm';
import RocaListPublica from './components/RocaListPublica';
import RocaListAdmin from './components/RocaListAdmin';
import RocaForm from './components/RocaForm';
import ArmaListPublica from './components/ArmaListPublica';
import ArmaListAdmin from './components/ArmaListAdmin';
import ArmaForm from './components/ArmaForm';
import UsuarioListAdmin from './components/UsuarioListAdmin';
import UsuarioForm from './components/UsuarioForm';
import './assets/styles/layout/app.css';

function PublicRoute({ children }) {
  return children;
}

function PrivateRoute({ children }) {
  const { usuario, loading } = useAuth();
  
  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Cargando...</div>;
  }
  
  if (!usuario) {
    return <Navigate to="/login" />;
  }
  
  return children;
}

function AppContent() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route 
          path="/" 
          element={
            <PublicRoute>
              <MenuPrincipal />
            </PublicRoute>
          } 
        />

        <Route 
          path="/gema" 
          element={
            <PublicRoute>
              <GemaListPublica />
            </PublicRoute>
          } 
        />

        <Route 
          path="/runa" 
          element={
            <PublicRoute>
              <RunaListPublica />
            </PublicRoute>
          } 
        />

        <Route 
          path="/roca" 
          element={
            <PublicRoute>
              <RocaListPublica />
            </PublicRoute>
          } 
        />

       <Route 
          path="/arma" 
          element={
            <PublicRoute>
              <ArmaListPublica />
            </PublicRoute>
          } 
        />

        {/* Rutas Admin: Gemas */}
        <Route 
          path="/admin/gemas" 
          element={
            <PrivateRoute>
              <GemaListAdmin />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/admin/gemas/nueva" 
          element={
            <PrivateRoute>
              <GemaForm />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/admin/gemas/editar/:id" 
          element={
            <PrivateRoute>
              <GemaForm />
            </PrivateRoute>
          } 
        />

        {/* Rutas Admin: Runas */}
        <Route 
          path="/admin/runas" 
          element={
            <PrivateRoute>
              <RunaListAdmin />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/admin/runas/nueva" 
          element={
            <PrivateRoute>
              <RunaForm />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/admin/runas/editar/:id" 
          element={
            <PrivateRoute>
              <RunaForm />
            </PrivateRoute>
          } 
        />

        {/* Rutas Admin: Rocas */}
        <Route 
          path="/admin/rocas" 
          element={
            <PrivateRoute>
              <RocaListAdmin />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/admin/rocas/nueva" 
          element={
            <PrivateRoute>
              <RocaForm />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/admin/rocas/editar/:id" 
          element={
            <PrivateRoute>
              <RocaForm />
            </PrivateRoute>
          } 
        />

         {/* Rutas Admin: Armas */}
        <Route 
          path="/admin/armas" 
          element={
            <PrivateRoute>
              <ArmaListAdmin />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/admin/armas/nueva" 
          element={
            <PrivateRoute>
              <ArmaForm />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/admin/armas/editar/:id" 
          element={
            <PrivateRoute>
              <ArmaForm />
            </PrivateRoute>
          } 
        />
        
        {/* Rutas Admin: Motos */}
        <Route 
          path="/admin/motos" 
          element={
            <PrivateRoute>
              <MotoListAdmin />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/admin/motos/nueva" 
          element={
            <PrivateRoute>
              <MotoForm />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/admin/motos/editar/:id" 
          element={
            <PrivateRoute>
              <MotoForm />
            </PrivateRoute>
          } 
        />
        
        {/* Rutas Admin: Usuarios */}
        <Route 
          path="/admin/usuarios" 
          element={
            <PrivateRoute>
              <UsuarioListAdmin />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/admin/usuarios/nueva" 
          element={
            <PrivateRoute>
              <UsuarioForm />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/admin/usuarios/editar/:id" 
          element={
            <PrivateRoute>
              <UsuarioForm />
            </PrivateRoute>
          } 
        />
        
        <Route 
          path="/profile" 
          element={
            <PrivateRoute>
              <ProfileView />
            </PrivateRoute>
          } 
        />
      </Route>
      
      <Route path="/login" element={<LoginForm />} />
      <Route path="/register" element={<RegisterForm />} />
      
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;