import React, { useEffect, useState } from 'react';
import { Grid } from 'gridjs-react';
import "gridjs/dist/theme/mermaid.css";
import { h } from 'gridjs';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Swal from 'sweetalert2';
import { activarOinactivar, getCursos} from '../services/CursosServices.js';

export default function TablasCursos() {
  const [datosCursos, setDatosCursos] = useState([]);

  const cargarCursos = async () => {
    const resultado = await getCursos();
    if (resultado) {
      setDatosCursos(resultado);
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

    const resultado = await activarOinactivar(idCurso, 0);
    if(resultado){
       cargarCursos();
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

    const resultado = await activarOinactivar(idCurso, 1);
    if(resultado){
       cargarCursos();
    }

  }
  useEffect(() => {
    cargarCursos();
  }, []);
    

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
            data={datosCursos.activos || []}
            columns={
              [
                { id: 'CursoID', name: 'Id' },
                { id: 'Nombre', name: 'Nombre' },
                { id: 'Descripcion', name: 'Descripción' },
                { id: 'Creditos', name: 'Créditos' },
                { id: 'Codigo', name: 'Código' },
                { id: 'FechaCreacion', name: 'Fecha de Creación' },
                { id: 'Estado', name: 'Estado' },
                {
                  name: 'Inactivar',
                  formatter: (cell, row) => {
                    return h(
                      'Button',
                      {
                        className: 'py-2 mb-4 px-4 border rounded-md text-white btn btn-danger bg-blue-600',
                        onClick: () => inactivarCurso(`${row.cells[0].data}`)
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
        <Tab
          eventKey="TablaInactiva"
          title="Cursos Inactivos"
        >
          <Grid
            data={datosCursos.inactivos || []}
            columns={
              [
                { id: 'CursoID', name: 'Id' },
                { id: 'Nombre', name: 'Nombre' },
                { id: 'Descripcion', name: 'Descripción' },
                { id: 'Creditos', name: 'Créditos' },
                { id: 'Codigo', name: 'Código' },
                { id: 'FechaCreacion', name: 'Fecha de Creación' },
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
