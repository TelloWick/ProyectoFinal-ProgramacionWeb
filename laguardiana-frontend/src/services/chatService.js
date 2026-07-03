import api from "../api/api";

export const enviarMensaje = async (mensaje) => {

    const response = await api.post("/chat", {
        mensaje
    });

    return response.data;

};