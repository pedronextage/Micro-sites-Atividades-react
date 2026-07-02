import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { Routes, Route, NavLink } from 'react-router-dom';

import Apresentacao from './components/Apresentacao';
import RedeSocial from './components/RedeSocial';
import Musica from './components/Musica';
import Filmes from './components/Filmes';

function App() {
  return (
    <>
      <nav className="navbar-custom">
        <NavLink
          to="/Apresentacao"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Apresentação
        </NavLink>

        <NavLink
          to="/RedeSocial"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Rede Social
        </NavLink>

        <NavLink
          to="/Musica"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Música
        </NavLink>

        <NavLink
          to="/Filmes"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Filmes
        </NavLink>
      </nav>

      <main className="conteudo">
        <Routes>
          <Route path="/" element={<Apresentacao />} />
          <Route path="/Apresentacao" element={<Apresentacao />} />
          <Route path="/RedeSocial" element={<RedeSocial />} />
          <Route path="/Musica" element={<Musica />} />
          <Route path="/Filmes" element={<Filmes />} />
        </Routes>
      </main>
    </>
  );
}

export default App;