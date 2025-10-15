import React from 'react';
import Title from '../components/Title';
import Subtitulos from '../components/Subtitulos';
import FormCrearCurso from '../components/FormCrearCurso';

export default function CrearAlumno() {
    return (
        <>
        <div className='container'>
            <Title texto='Crear Curso' />
            <Subtitulos texto='Complete el siguiente formulario' />
            <FormCrearCurso />
        </div>
        </>
    )
}