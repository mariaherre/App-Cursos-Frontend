import React, { useEffect, useState } from 'react';
import { Grid } from 'gridjs-react';
import "gridjs/dist/theme/mermaid.css";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { getCursos } from '../services/CursosServices.js';

export default function TablasCursos() {
  const [datosCursos, setDatosCursos] = useState([]);

  const cargarCursos = async () => {
    const resultado = await getCursos();
    if (resultado) {
      setDatosCursos(resultado);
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
            data={(datosCursos.activos || []).map(curso => [
              curso.CursoID,
              curso.Nombre,
              curso.Descripcion,
              curso.Creditos,
              curso.Codigo,
              curso.FechaCreacion,
              curso.Estado
            ])}
            columns={[
              'Id',
              'Nombre',
              'Descripción',
              'Créditos',
              'Código',
              'Fecha de Creación',
              'Estado'
            ]}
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
            data={(datosCursos.inactivos || []).map(curso => [
              curso.CursoID,
              curso.Nombre,
              curso.Descripcion,
              curso.Creditos,
              curso.Codigo,
              curso.FechaCreacion,
              curso.Estado
            ])}
            columns={[
              'Id',
              'Nombre',
              'Descripción',
              'Créditos',
              'Código',
              'Fecha de Creación',
              'Estado'
            ]}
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
