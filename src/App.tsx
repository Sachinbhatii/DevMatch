import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Login from "./pages/Login"
import NotFound from "./pages/NotFound"
import Swipe from "./pages/Swipe"
import Matches from "./pages/Matches"
import Profile from "./pages/Profile"
import Discover from "./pages/Discover"
import Leaderboard from "./pages/Leaderboard"
import Admin from "./pages/Admin"
import Layout from "./components/Layout"

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Home />} />
      <Route element={<Layout />}>
        <Route path="/swipe" element={<Swipe />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/matches/:matchId" element={<Matches />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/admin" element={<Admin />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
