import { Routes, Route } from "react-router-dom"
import LandingPage from './app/page'
import LoginPage from "./app/login/page"
import RegisterPage from "./app/register/page"
import DashboardPage from "./app/citoyen/dashboard/page"
/* import NewReportPage from "./app/citoyen/new-report/page" */
import NewReportPage from "./app/citoyen/signalements/page"
import CitoyenClassement from "./app/classement/page"
import AdminDashboard from "./app/admin/dashboard/page"
import AdminSignalements from "./app/admin/signalements/page"
import AdminUtilisateurs from "./app/admin/utilisateurs/page"
import AdminStatistiques from "./app/admin/statistiques/page"
import SuperAdminDashboard from "./app/super-admin/dashboard/page"
import SuperAdminAdministrateurs from "./app/super-admin/administrateurs/page"
import SuperAdminParametres from "./app/super-admin/parametres/page"
import SuperAdminAudits from "./app/super-admin/audits/page"
import ProtectedRoute from "./src/components/ProtectedRoute"
import "./App.css"

function App() {
  return (
    <Routes>
      {/* Routes publiques */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Routes citoyen */}
      <Route path="/citoyen/dashboard" element={
         <ProtectedRoute allowedRoles={['user', 'admin', 'superadmin']}>
          <DashboardPage />
        </ProtectedRoute>
      } />
      <Route path="/citoyen/signalements" element={
        <ProtectedRoute allowedRoles={['user', 'admin', 'superadmin']}>
          <NewReportPage />
        </ProtectedRoute>
      } />
      <Route path="/citoyen/nouveau-signalement" element={
        <ProtectedRoute allowedRoles={['user', 'admin', 'superadmin']}>
          <CitoyenNouveauSignalement />
        </ProtectedRoute>
      } />
      <Route path="/citoyen/classement" element={
        <ProtectedRoute allowedRoles={['user', 'admin', 'superadmin']}>
          <CitoyenClassement />
        </ProtectedRoute>
      } />

      {/* Routes admin */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={['admin', 'superadmin']}>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/signalements" element={
        <ProtectedRoute allowedRoles={['admin', 'superadmin']}>
          <AdminSignalements />
        </ProtectedRoute>
      } />
      <Route path="/admin/utilisateurs" element={
        <ProtectedRoute allowedRoles={['admin', 'superadmin']}>
          <AdminUtilisateurs />
        </ProtectedRoute>
      } />
      <Route path="/admin/statistiques" element={
        <ProtectedRoute allowedRoles={['admin', 'superadmin']}>
          <AdminStatistiques />
        </ProtectedRoute>
      } />

      {/* Routes super-admin */}
      <Route path="/super-admin/dashboard" element={
        <ProtectedRoute allowedRoles={['superadmin']}>
          <SuperAdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/super-admin/administrateurs" element={
        <ProtectedRoute allowedRoles={['superadmin']}>
          <SuperAdminAdministrateurs />
        </ProtectedRoute>
      } />
      <Route path="/super-admin/parametres" element={
        <ProtectedRoute allowedRoles={['superadmin']}>
          <SuperAdminParametres />
        </ProtectedRoute>
      } />
      <Route path="/super-admin/audits" element={
        <ProtectedRoute allowedRoles={['superadmin']}>
          <SuperAdminAudits />
        </ProtectedRoute>
      } />
    </Routes>
  )
}

export default App