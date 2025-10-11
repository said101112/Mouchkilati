import { Routes, Route } from "react-router-dom"
import LandingPage from '../app/page'
import LoginPage from "../app/login/page"
import RegisterPage from "../app/register/page"
import DashboardPage from "../app/dashboard/page"
import LeaderboardPage from "./components/LeaderboardPage"
import NewReportPage from "./components/NewReportPage"
import "./App.css"

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />
      <Route path="/new-report" element={<NewReportPage />} />
    </Routes>
  )
}

export default App
