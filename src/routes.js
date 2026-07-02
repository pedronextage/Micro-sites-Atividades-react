import {BrowserRouter as Router, Route, Routes, BrowserRouter} from 'react-router-dom';
import Apresentacao from './Pages/Apresentacao';
import RedeSocial from './Pages/RedeSocial';
import Musica from './Pages/Musica';
import Filmes from './components/Filmes';

function AppRoutes(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Apresentacao />}/>
                <Route path="/Apresentacao" element={<Apresentacao />} />
                <Route path='/' element={<RedeSocial />}/>
                <Route path="/RedeSocial" element={<RedeSocial />} />
                <Route path='/' element={<Musica />}/>
                <Route path="/Musica" element={<Musica />} />
                <Route path='/' element={<Filmes />}/>
                <Route path="/Filmes" element={<Filmes />} />
            </Routes>
        </BrowserRouter>
    )
}
export default AppRoutes;