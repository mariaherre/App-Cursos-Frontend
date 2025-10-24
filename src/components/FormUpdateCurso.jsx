import React, {useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { updateCurso } from '../services/CursosServices.js';
import { setEstadoConsultaApiActivo, setEstadoConsultaApiInactivo } from '../store/spinnerSlice.js';
import SpinnerApi from './SpinnerApi.jsx';


export default function FormUpdateCurso() {

    const estadoConsultaApi = useSelector((state) => state.datosSpinnerRedux.estadoConsultaApi);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const datosCurso = useSelector((state) => state.datosCursosRedux.cursoSeleccionado[0]);
    console.log('Datos del curso seleccionado:', datosCurso); // Debug
    const [nombre, setNombre] = useState(datosCurso ? datosCurso.Nombre : '');
    const [descripcion, setDescripcion] = useState(datosCurso ? datosCurso.Descripcion : '');
    const [creditos, setCreditos] = useState(datosCurso ? datosCurso.Creditos : '');
    const [codigo, setCodigo] = useState(datosCurso ? datosCurso.Codigo : '');
    const [fechaCreacion, setFechaCreacion] = useState(datosCurso ? datosCurso.FechaCreacion : '');
    const [estado, setEstado] = useState(datosCurso ? (datosCurso.Estado ? 'Activo' : 'Inactivo') : 'Activo');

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
        console.log(datosCurso)
        event.preventDefault();

        if (!nombre || !descripcion || !creditos || !codigo || !fechaCreacion || !estado) {
            Swal.fire ({
                icon : 'info',
                title : 'Atención',
                text: 'Por favor, complete todos los campos requeridos.'
            })
        } else {
            dispatch(setEstadoConsultaApiActivo());
            console.log(datosCurso.CursoID);
            const resultado = await updateCurso(datosCurso.CursoID, nombre, descripcion, creditos, codigo, fechaCreacion, estado === 'Activo' ? 1 : 0);
            console.log('Resultado de updateCurso:', resultado); // Debug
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
          subtitulo5='información'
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
                                        value={fechaCreacion}
                                        onChange={onChangeFechaCreacion}
                                    />
                            </Form.Group>
                        </Col>
                        { <Col md={4}>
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
                        </Col> }
                    </Row>
                    <Row className='mt-4'>
                        <Col md={10}></Col>
                        <Col md={1}>
                            <Button variant='primary' type='submit'>Actualizar</Button>
                        </Col>
                        <Col md={1}><Button variant='danger' as={Link} to='/'>Cancelar</Button></Col>
                    </Row>
                </Form>
            </Container>
        </>
    )
}
