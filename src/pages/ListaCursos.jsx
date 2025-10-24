import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import Title from '../components/Title';
import TablasCursos from '../components/TablaCursos';

export default function ListaCursos() {
  return (
    <Title titulo="Lista de Cursos">
      <center>
        <Button className='mt-3' variant="primary" as={Link} to="/crearcurso">
          Crear Curso
        </Button>
      </center>
      <TablasCursos />
    </Title>
  )
}
