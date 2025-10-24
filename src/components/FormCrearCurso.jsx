import React, {useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { crearCurso } from '../services/CursosServices.js';
import { setEstadoConsultaApiActivo, setEstadoConsultaApiInactivo } from '../store/spinnerSlice.js';
import SpinnerApi from './SpinnerApi.jsx';


export default function FormCrearCurso() {

    const estadoConsultaApi = useSelector((state) => state.datosSpinnerRedux.estadoConsultaApi);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [creditos, setCreditos] = useState('');
    const [codigo, setCodigo] = useState('');
    const [FechaCreacion, setFechaCreacion] = useState('');
    const [estado, setEstado] = useState('Activo');

    const onChangeNombre = (event) => {
        event.preventDefault();
        setNombre(event.target.value);
    }
    const onChangeDescripcion = (event) => {
        event.preventDefault();
        setDescripcion(event.target.value);
    }
    const onChangeCreditos = (event) => {
        event.preventDefault();
        setCreditos(event.target.value);
    }
    const onChangeCodigo = (event) => {
        event.preventDefault();
        setCodigo(event.target.value);
    }
    const onChangeFechaCreacion = (event) => {
        event.preventDefault();
        setFechaCreacion(event.target.value);
    }
    const onChangeEstado = (event) => {
        event.preventDefault();
        setEstado(event.target.value);
    }

    const guardarFormulario = async (event) => {
    event.preventDefault();

    if (!nombre || !descripcion || !creditos || !codigo || !FechaCreacion || !estado) {
        Swal.fire ({
            icon : 'info',
            title : 'Atención',
            text: 'Por favor, complete todos los campos requeridos.'
        })
    } else {
        dispatch(setEstadoConsultaApiActivo());
        const resultado = await crearCurso(
            nombre, descripcion, creditos, codigo, FechaCreacion, estado === 'Activo'
        );
        dispatch(setEstadoConsultaApiInactivo());
        if (resultado) {
            navigate('/');
        }
    }
}
    if (estadoConsultaApi){
        <div className='d-flex justify-content-center align-items-center vh-100'>
        <SpinnerApi
          titulo='Creando'
          subtitulo1='curso'
          subtitulo2='información'
          subtitulo3='un registro'
          subtitulo4='datos'
        />
      </div>
    }
    return (
        <>
            <Container>
                <Form onSubmit ={guardarFormulario}>
                    <Row>
                        <Col md={4}>
                            <Form.Group>
                                <Form.Label>Nombre</Form.Label>
                                    <Form.Control 
                                        type='text'
                                        placeholder='Ingrese el nombre del curso'
                                        value={nombre}
                                        onChange={onChangeNombre}
                                    />
                            </Form.Group>
                        </Col>
                        <Col md={4}>
                            <Form.Group>
                                <Form.Label>Descripción</Form.Label>
                                    <Form.Control
                                        type='text'
                                        placeholder='Ingrese la descripción del curso'
                                        value={descripcion}
                                        onChange={onChangeDescripcion}
                                    />
                            </Form.Group>
                        </Col>
                        <Col md={4}>
                            <Form.Group>
                                <Form.Label>Créditos</Form.Label>
                                    <Form.Control
                                        type='number'
                                        placeholder='Ingrese los créditos del curso'
                                        value={creditos}
                                        onChange={onChangeCreditos}
                                    />
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className='mt-3'>
                        <Col md={4}>
                            <Form.Group>
                                <Form.Label>Código</Form.Label>
                                    <Form.Control
                                        type='text'
                                        placeholder='Ingrese el código del curso'
                                        value={codigo}
                                        onChange={onChangeCodigo}
                                    />
                            </Form.Group>
                        </Col>
                        <Col md={4}>
                            <Form.Group>
                                <Form.Label>Fecha de Creación</Form.Label>
                                    <Form.Control
                                        type='date'
                                        placeholder='Ingrese la fecha de creación del curso'
                                        value={FechaCreacion}
                                        onChange={onChangeFechaCreacion}
                                    />
                            </Form.Group>
                        </Col>
                        <Col md={4}>
                            <Form.Group>
                                <Form.Label>Estado</Form.Label>
                                    <Form.Control
                                        as='select'
                                        value={estado}
                                        onChange={onChangeEstado}
                                    >
                                        <option value='Activo'>Activo</option>
                                        <option value='Inactivo'>Inactivo</option>
                                    </Form.Control>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className='mt-4'>
                        <Col md={10}></Col>
                        <Col md={1}>
                            <Button variant='primary' type='submit'>Guardar</Button>
                        </Col>
                        <Col md={1}><Button variant='danger' as={Link} to='/'>Cancelar</Button></Col>
                    </Row>
                </Form>
            </Container>
        </>
    )
}