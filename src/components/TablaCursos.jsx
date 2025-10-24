import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import SpinnerApi from '../components/SpinnerApi';
import { Grid } from 'gridjs-react';
import "gridjs/dist/theme/mermaid.css";
import { h } from 'gridjs';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Swal from 'sweetalert2';
import { activarOinactivar, getCursos, getCursosId} from '../services/CursosServices.js';
import { setEstadoConsultaApiActivo, setEstadoConsultaApiInactivo } from '../store/spinnerSlice.js';
import { setCursos, setCursoSeleccionado } from '../store/cursoSlice.js';

export default function TablasCursos() {
  const estadoConsultaApi = useSelector((state) => state.datosSpinnerRedux.estadoConsultaApi);
  const datosCursos = useSelector((state) => state.datosCursosRedux.cursos);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cargarCursos = async () => {
    dispatch(setEstadoConsultaApiActivo());
    const resultado = await getCursos();
    dispatch(setEstadoConsultaApiInactivo());
    console.log('Datos cargados:', resultado); // Debug
    if (resultado) {
      dispatch(setCursos(resultado));
    }
  }
  const inactivarCurso = async (idCurso) => {

    Swal.fire({
      title: "Estás seguro de inactivar este curso?",
      text: "Esta acción puede ser reversada.",
      icon: "info",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si, inactivalo.",
      cancelButtonText: "Cancelar"
    }).then((result) => {
      if (result.isConfirmed) {
        accionInactivar(idCurso);
      }
    });
  }
  const accionInactivar = async (idCurso) => {
    dispatch(setEstadoConsultaApiActivo());
    const resultado = await activarOinactivar(idCurso, 0);
    console.log('Resultado de inactivar curso:', resultado); // Debug
    dispatch(setEstadoConsultaApiInactivo());
    if (resultado) {
      await cargarCursos();
    }
  }
  const activarCurso = async (idCurso) => {

    Swal.fire({
      title: "Estás seguro de activar este curso?",
      text: "Esta acción puede ser reversada.",
      icon: "info",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si, activalo.",
      cancelButtonText: "Cancelar"
    }).then((result) => {
      if (result.isConfirmed) {
        accionActivar(idCurso);
      }
    });
  }
  const accionActivar = async (idCurso) => {
    console.log(idCurso);
    dispatch(setEstadoConsultaApiActivo());
    const resultado = await activarOinactivar(idCurso, 1);
    dispatch(setEstadoConsultaApiInactivo());
    console.log('Resultado de activar curso:', resultado); // Debug
    if(resultado){
      await cargarCursos();
    }
  }
  const updateCurso = async (idCurso) => {
    console.log('ID del curso a actualizar:', idCurso);
    dispatch(setEstadoConsultaApiActivo());
    const resultado = await getCursosId(idCurso);
    dispatch(setEstadoConsultaApiInactivo());
    console.log('Resultado de getCursosId en updateCurso:', resultado);
    if(resultado){
      dispatch(setCursoSeleccionado(resultado));
      navigate('/updateCurso/'+idCurso);
    }
  }
  useEffect(() => {
    cargarCursos();
  }, []);

  if (estadoConsultaApi){
    return (
      <div className='d-flex justify-content-center align-items-center vh-100'>
        <SpinnerApi
          titulo='Procesando'
          subtitulo1='cursos'
          subtitulo2='información'
          subtitulo3='listado'
          subtitulo4='datos'
          subtitulo5='tablas'
        />
      </div>
    )
  }
    

  return (
    <div>
      <Tabs
        id='fill-tab-example'
        className='mt-4 text-black p-3'
        defaultActiveKey="TablaActiva"
      >
        <Tab
          eventKey="TablaActiva"
          title="Cursos Activos"
        >
          <Grid
            key={`activos-${datosCursos?.activos?.length || 0}`}
            data={datosCursos.activos || []}
            columns={
              [
                { id: 'CursoID', name: 'Id' },
                { id: 'Nombre', name: 'Nombre' },
                { id: 'Descripcion', name: 'Descripción' },
                { id: 'Creditos', name: 'Créditos' },
                { id: 'Codigo', name: 'Código' },
                {
                  name: 'Actualizar',
                  formatter: (cell, row) => {
                    return h(
                      'button',
                      {
                        className: 'py-2 mb-4 px-4 border rounded-md text-white btn btn-warning bg-blue-600',
                        onClick: () => updateCurso(`${row.cells[0].data}`)
                      },
                      'Seleccionar'
                    )
                  }
                },
                {
                  name: 'Inactivar',
                  formatter: (cell, row) => {
                    return h(
                      'button',
                      {
                        className: 'py-2 mb-4 px-4 border rounded-md text-white btn btn-danger bg-blue-600',
                        onClick: () => inactivarCurso(`${row.cells[0].data}`)
                      },
                      'Seleccionar'
                    )
                  }
                },
              ]
            }
            sort={true}
            resizable={true}
            language={{
              search: {
                placeholder: 'Escribe para buscar...',
              },
              sort: {
                sortAsc: 'Orden de columna ascendente.',
                sortDesc: 'Orden de columna descendente.',
              },
              pagination: {
                previous: 'Anterior',
                next: 'Siguiente',
                navigate: (page, pages) => `Página ${page} de ${pages}`,
                page: (page) => `Página ${page}`,
                showing: 'Mostrando del',
                of: 'de',
                to: 'al',
                results: 'registros',
              },
              loading: 'Cargando...',
              noRecordsFound: 'Sin coincidencias encontradas.',
              error: 'Ocurrió un error al obtener los datos.',
            }}
            className={{
              table: 'table table-bordered mb-0'
            }}
            search={true}
            pagination={{
              enabled: true,
              limit: 10,
            }}
          />
        </Tab>
        <Tab
          eventKey="TablaInactiva"
          title="Cursos Inactivos"
        >
          <Grid
            key={`inactivos-${datosCursos?.inactivos?.length || 0}`}
            data={datosCursos.inactivos || []}
            columns={
              [
                { id: 'CursoID', name: 'Id' },
                { id: 'Nombre', name: 'Nombre' },
                { id: 'Descripcion', name: 'Descripción' },
                { id: 'Creditos', name: 'Créditos' },
                { id: 'Codigo', name: 'Código' },
                { id: 'Estado', name: 'Estado' },
                {
                  name: 'Activar',
                  formatter: (cell, row) => {
                    return h(
                      'button',
                      {
                        className: 'py-2 mb-4 px-4 border rounded-md text-white btn btn-success bg-blue-600',
                        onClick: () => activarCurso(`${row.cells[0].data}`)
                      },
                      'Seleccionar'
                    )
                  }
                }
              ]
            }
            sort={true}
            resizable={true}
            language={{
              search: {
                placeholder: 'Escribe para buscar...',
              },
              sort: {
                sortAsc: 'Orden de columna ascendente.',
                sortDesc: 'Orden de columna descendente.',
              },
              pagination: {
                previous: 'Anterior',
                next: 'Siguiente',
                navigate: (page, pages) => `Página ${page} de ${pages}`,
                page: (page) => `Página ${page}`,
                showing: 'Mostrando del',
                of: 'de',
                to: 'al',
                results: 'registros',
              },
              loading: 'Cargando...',
              noRecordsFound: 'Sin coincidencias encontradas.',
              error: 'Ocurrió un error al obtener los datos.',
            }}
            className={{
              table: 'table table-bordered mb-0'
            }}
            search={true}
            pagination={{
              enabled: true,
              limit: 10,
            }}
          />
        </Tab>
      </Tabs>
    </div>
  )
}
