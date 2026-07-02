import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import AppRoutes from "./routes"
import { Route, Routes, useNavigate } from 'react-router-dom';
import Apresentacao from './components/Apresentacao';
import RedeSocial from './components/RedeSocial';
import Musica from './components/Musica';
import Filmes from './components/Filmes';


function App() {
  const navigate = useNavigate();

  const irParaApresentacao = () => {
      navigate('/Apresentacao');
  }
  const irParaRedeSocial = () =>{
    navigate('/RedeSocial')
  }
  const irParaMusica = () =>{
    navigate('/Musica')
  }
   const irParaFilmes = () =>{
    navigate('/Filmes')
  }
  return (
    <div className='nav'>
      <button className="fixed-button1" onClick={irParaApresentacao}>
        Apresentação
      </button>
      <Routes>
        <Route path='/Apresentacao' element={<Apresentacao />} />
      </Routes>
      <button className="fixed-button2" onClick={irParaRedeSocial}>
        Rede Social
      </button>
      <Routes>
        <Route path='/RedeSocial' element={<RedeSocial />} />
      </Routes>
      <button className="fixed-button3" onClick={irParaMusica}>
        Música
      </button>
      <Routes>
        <Route path='/Musica' element={<Musica />} />
      </Routes>
      <button className="fixed-button4" onClick={irParaFilmes}>
        Filmes
      </button>
      <Routes>
        <Route path='/Filmes' element={<Filmes />} />
      </Routes>
      </div>

  ) 

  
}

export default App;
