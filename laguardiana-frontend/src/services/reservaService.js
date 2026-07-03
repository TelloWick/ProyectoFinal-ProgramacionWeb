import api from "../api/api";

export const listarReservas = async () => {

    const response = await api.get("/reservas");

    return response.data;

};

export const crearReserva = async (reserva) => {

    const response = await api.post("/reservas", reserva);

    return response.data;

};

export const checkInReserva = async (id) => {

    const response = await api.put(`/reservas/${id}/check-in`);

    return response.data;

};

export const checkOutReserva = async (id) => {

    const response = await api.put(`/reservas/${id}/check-out`);

    return response.data;

};

export const eliminarReserva = async (id) => {

    await api.delete(`/reservas/${id}`);

};