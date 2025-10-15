import {BrowserRouter, Routes, Route} from 'react-router-dom';
import ListaCursos  from './pages/ListaCursos';
import CrearCurso from './pages/CrearCurso';

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path ='/' element={<ListaCursos/>}></Route>
        <Route path ='/crearCurso' element={<CrearCurso/>}></Route>
        {/*<Route path ='/*' element= {<Error404/>}></Route>*/}
      </Routes>
    
    </BrowserRouter>
    </>
  );
}

export default App;