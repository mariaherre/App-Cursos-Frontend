import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cursos: {
    activos: [],
    inactivos: []
  },
  cursoSeleccionado: null
};

const cursoSlice = createSlice(
    {
        name: 'datosCursosRedux',
        initialState,
        reducers: {
            setCursos: (state, action) => {
                state.cursos = action.payload;
            },
            setCursoSeleccionado: (state, action) => {
                state.cursoSeleccionado = action.payload;
            },
        },
    }
)

export const { setCursos, setCursoSeleccionado } = cursoSlice.actions;
export default cursoSlice.reducer;