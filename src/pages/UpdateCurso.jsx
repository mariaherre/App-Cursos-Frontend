import React from 'react'
import Titulo from '../components/Title'
import Subtitulo from '../components/Subtitulos'
import FormUpdateCurso from '../components/FormUpdateCurso'

export default function ActualizarCurso() {
    return (
        <>
            <div className='container'>
                <Titulo titulo='Actualizar Curso' />
                <Subtitulo subtitulo='Completa los siguientes datos:' />
                <FormUpdateCurso />
            </div>
        </>
    )
}