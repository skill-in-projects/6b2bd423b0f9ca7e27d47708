import { HashRouter, Link, NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Ideas from './pages/Ideas.jsx'
import './App.css'

export default function App() {
  return (
    <HashRouter>
      <div className="app">
        <header className="topbar">
          <Link to="/" className="brand">
            Idea Board
          </Link>
          <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/ideas">Ideas</NavLink>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ideas" element={<Ideas />} />
        </Routes>
      </div>
    </HashRouter>
  )
}
