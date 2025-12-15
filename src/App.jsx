import { Routes, Route, NavLink } from 'react-router-dom'
import { GetProducts } from './pages/Termek'
import { EgyTermekKeres } from './pages/Egytermek' 
import { PostProducts } from './pages/Posttermek'

export default function App() {
  return (
    <>

      <nav className="navbar navbar-expand-sm navbar-light bg-light">
        <div className="container-fluid center">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Termékek</NavLink>
            </li>
            
            <li className="nav-item">
              <NavLink className="nav-link" to="/ujtermek">Új termék</NavLink>
              
            </li>
          </ul>
          
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<GetProducts />} />
        <Route path="/egytermek" element={<EgyTermekKeres />} /> 
        <Route path="/ujtermek" element={<PostProducts />} />
      </Routes>
    </>
  )
}