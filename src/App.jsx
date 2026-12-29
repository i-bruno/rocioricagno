import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
//Menú
import Inicio from './components/Inicio/Inicio';
import Textos from './components/Textos/Textos';
import Exposiciones from './components/Exposiciones/Exposiciones';
import Bio from './components/Bio/Bio';
import Contacto from './components/Contacto/Contacto';

//Obras
import Proyectoarana from './components/Proyectoarana/Proyectoarana';
import Silencio from './components/Silencio/Silencio';
import Capasabrigo from './components/Capasabrigo/Capasabrigo';
import Pielderio from './components/Pielderio/Pielderio';
import Sintesis from './components/Sintesis/Sintesis';
import Memoria from './components/Memoria/Memoria';
import Inestable from './components/Inestable/Inestable';
import Devastacion from './components/Devastacion/Devastacion';
import Devenirterritorio from './components/Devenirterritorio/Devenirterritorio';
import Seniorita from './components/Seniorita/Seniorita';
import Monte from './components/Monte/Monte';
import Construir from './components/Construir/Construir';
import Fondo from './components/Fondo/Fondo';
import Casa from './components/Casa/Casa';
//Página de error
import Error from './components/Error/Error';

//Catálogo
import Catalogo from './components/Catalogo/Catalogo';

import 'react-photo-view/dist/react-photo-view.css';




function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/bio" element={<Bio />} />

          <Route path="/proyectoarana" element={<Proyectoarana />} />
          {/* <Route path="/silencio" element={<Silencio />} /> */}
          <Route path="/capasabrigo" element={<Capasabrigo />} />
          <Route path="/pielderio" element={<Pielderio />} />
          <Route path="/sintesis" element={<Sintesis />} />
          <Route path="/memoria" element={<Memoria />} />
          <Route path="/inestable" element={<Inestable />} />
          <Route path="/devastacion" element={<Devastacion />} />
          <Route path="/devenirterritorio" element={<Devenirterritorio />} />
          <Route path="/seniorita" element={<Seniorita />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/exposiciones" element={<Exposiciones />} />
          <Route path="/monte" element={<Monte />} />
          <Route path="/construir" element={<Construir />} />
          <Route path="/fondo" element={<Fondo />} />
          <Route path="/casa" element={<Casa />} />
          <Route path="*" element={<Error />} />
          <Route path="/textos" element={<Textos />} />
          <Route path="/catalogo" element={<Catalogo />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
