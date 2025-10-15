import {BrowserRouter, Routes, Route} from 'react-router-dom';
import ListaCursos  from './pages/ListaCursos';

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path ='/' element={<ListaCursos/>}></Route>
      </Routes>
    
    </BrowserRouter>
    </>
  );
}

export default App;