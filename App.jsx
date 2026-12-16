import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import Home from './Home'
import About from './About'
import Contact from './Contact'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <nav className="navbar">
          <h2>Nexora Technology</h2>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </nav>

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  )
}

export default App