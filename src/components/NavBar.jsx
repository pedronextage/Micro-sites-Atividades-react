import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar">
      <NavLink to="/Apresentacao">Apresentação</NavLink>
      <NavLink to="/RedeSocial">Rede Social</NavLink>
      <NavLink to="/Musica">Música</NavLink>
      <NavLink to="/Filmes">Filmes</NavLink>
    </nav>
  );
}

export default NavBar;