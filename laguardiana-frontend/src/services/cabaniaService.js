import api from "../api/api";

export const listarCabanias = async () => {
    const response = await api.get("/cabanias");
    return response.data;
};

export const crearCabania = async (cabania) => {
    const response = await api.post("/cabanias", cabania);
    return response.data;
};

export const actualizarCabania = async (id, cabania) => {
    const response = await api.put(`/cabanias/${id}`, cabania);
    return response.data;
};

export const eliminarCabania = async (id) => {
    await api.delete(`/cabanias/${id}`);
};