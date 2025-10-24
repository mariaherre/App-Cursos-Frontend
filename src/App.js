import {BrowserRouter, Routes, Route} from 'react-router-dom';
import ListaCursos  from './pages/ListaCursos';
import CrearCurso from './pages/CrearCurso';
import UpdateCurso from './pages/UpdateCurso';
import Error404 from './pages/Error404';

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path ='/' element={<ListaCursos/>}></Route>
        <Route path ='/crearCurso' element={<CrearCurso/>}></Route>
        <Route path ='/updateCurso/:idCurso' element={<UpdateCurso/>}></Route>
        <Route path ='/*' element= {<Error404/>}></Route>
      </Routes>
    
    </BrowserRouter>
    </>
  );
}

export default App;