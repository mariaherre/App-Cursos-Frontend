import React from 'react';
import Title from '../components/Title';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Error404() {
    return (
        <>
            <center>
                <Title texto="Error 404 - Página no encontrada" />
                <img src="ruta/a/tu/imagen.jpg" alt="Error 404" className = 'mt-4 mb-4' />
                <p><Button variant = 'danger' as={Link} to='/'>Volver al inicio</Button></p>
            </center>
        </>
    )
}