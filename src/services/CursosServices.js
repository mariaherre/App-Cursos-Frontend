import axios from 'axios';
import Swal from 'sweetalert2';
import { endpoints } from '../ambients/Endpoints';

export const getCursos = async () => {
    try {
        // Add a cache-busting param to avoid stale results from intermediary caches/browsers
        const { data } = await axios.get(
            endpoints.getCursos,
            {
                headers: {
                    'Content-Type': 'application/json'
                },
                params: { _: Date.now() }
            }
        );
        if (data.resultado_tipo === "success") {
            let listaCursos = data.datos;
            listaCursos = listaCursos.map(
                curso => {
                    return {
                        ...curso,
                        Estado: curso.Estado ? "Activo" : "Inactivo"
                    }
                }
            );

            const respuestaFinal = listaCursos.reduce(
                (acc, curso) => {
                    if (curso.Estado === "Activo") {
                        acc.activos.push(curso);
                    } else if (curso.Estado === "Inactivo") {
                        acc.inactivos.push(curso);
                    }
                    return acc;
                }, { activos: [], inactivos: [] }
            );
            return respuestaFinal;
        } else if (data.resultado_tipo === "Warning") {
            Swal.fire({
                title: "Atención",
                text: data.resultado_detalle,
                icon: "info"
            });
            return false;
        } else if (data.resultado_tipo === "Error") {
            Swal.fire({
                title: "Error",
                text: data.resultado_detalle,
                icon: "error"
            });
            return false;
        }
    } catch (error) {
        console.log('Error completo', error);
        console.log('Error response', error.response);

        if (error.response) {
            Swal.fire({
                title: 'Error del servidor',
                text: `${error.response.status}: ${error.response.data?.respuesta_detalle || error.response.statusText}`,
                icon: 'error'
            });
        } else if (error.request) {
            Swal.fire({
                title: 'Sin respuesta del servidor',
                text: 'No se pudo conectar con el servidor. Verifique que esté corriendo en el puerto 3002',
                icon: 'error'
            });
        } else {
            Swal.fire({
                title: 'Error inesperado',
                text: error.message,
                icon: 'error'
            });
        }
        return false;
    }
}

export const crearCurso = async (nombre, descripcion, creditos, codigo, FechaCreacion, estado) => {
    try {
        const { data } = await axios.post(
            endpoints.crearCurso,
            {nombre, descripcion, creditos, codigo, FechaCreacion, estado},
            { headers: { 'Content-Type': 'application/json' } }
        );

        if (data.resultado_tipo === "success") {
            await Swal.fire({
                icon: 'success',
                title: 'Éxito',
                text: data.resultado_detalle,
            });
            return true;
        }
        else if (data.resultado_tipo === "Warning") {
            Swal.fire({
                title: "Atención",
                text: data.resultado_detalle,
                icon: "info"
            });
            return false;
        }
        else if (data.resultado_tipo === "Error") {
            Swal.fire({
                title: "Error",
                text: data.resultado_detalle,
                icon: "error"
            });
            return false;
         }
    } catch (error) {
        await Swal.fire(
            {
                icon: 'info',
                title: 'Atención',
                text: 'No se pudo conectar con el servidor. Verifique que esté corriendo en el puerto 3002',
            }
        )
        return false;
    }
}

export const activarOinactivar = async (id, estado) => {
    try {
        const { data } = await axios.post(
            endpoints.activarOinactivar,
            { id, estado },
            { headers: { 'Content-Type': 'application/json' } }
        );
        if (data.resultado_tipo === "success") {
            await Swal.fire({
                icon: 'success',
                title: 'Éxito',
                text: data.resultado_detalle,
            });
            return true;
        }
        else if (data.resultado_tipo === "Warning") {
            Swal.fire({
                title: "Atención",
                text: data.resultado_detalle,
                icon: "info"
            });
            return false;
        }
        else if (data.resultado_tipo === "Error") {
            Swal.fire({
                title: "Error",
                text: data.resultado_detalle,
                icon: "error"
            });
            return false;
        }
    } catch (error) {


        await Swal.fire(
            {
                icon: 'info',
                title: 'Atención',
                text: 'No se pudo conectar con el servidor. Verifique que esté corriendo en el puerto 3002',
            }
        )
        return false;
    }
}

export const getCursosId = async (idCursoRecibido) => {
    try {
        const idCurso = Number(idCursoRecibido);
        console.log('ID del curso recibido en el servicio:', idCurso);
        const { data } = await axios.get(
            endpoints.getCursosId + idCurso,
            { headers: { 'Content-Type': 'application/json' } }
        );
        console.log('Respuesta de la API al obtener curso por ID:', data);
        if (data.resultado_tipo === "success") {
            console.log('Curso obtenido con éxito:', data.datos);
            return data.datos;
        }
        else if (data.resultado_tipo === "Warning") {
            Swal.fire({
                title: "Para su información",
                text: data.resultado_detalle,
                icon: "info"
            });
            return false;
        }
        else if (data.resultado_tipo === "Error") {
            Swal.fire({
                title: "Para su información",
                text: data.resultado_detalle,
                icon: "error"
            });
            return false;
        }
    } catch (error) {
        await Swal.fire(
            {
                icon: 'info',
                title: 'Atención',
                text: 'No se pudo conectar con el servidor. Verifique que esté corriendo en el puerto 3002',
            }
        )
        return false;
    }
}    

export const updateCurso = async (idCurso, nombre, descripcion, creditos, codigo, FechaCreacion, estado) => {
    try {
        const idCursoRecibido = Number(idCurso);
        const { data } = await axios.put(
            endpoints.updateCurso + idCursoRecibido,
            { nombre, descripcion, creditos, codigo, FechaCreacion, estado },
            { headers: { 'Content-Type': 'application/json' } }
        );
    
        if (data.resultado_tipo === "success") {
            await Swal.fire({
                icon: 'success',
                title: 'Para su información',
                text: data.resultado_detalle,
            });
            return true;
        }
        else if (data.resultado_tipo === "Warning") {
            Swal.fire({
                icon: 'warning',
                title: 'Para su información',
                text: data.resultado_detalle,
            });
            return false;
        }
        else if (data.resultado_tipo === "Error") {
            Swal.fire({
                icon: 'error',
                title: 'Para su información',
                text: data.resultado_detalle,
            });
            return false;
        }
    } catch (error) {
        await Swal.fire(
            {
                icon: 'info',
                title: 'Atención',
                text: 'No se pudo conectar con el servidor. Verifique que esté corriendo en el puerto 3002',
            }
        )
        return false;
    }
}
