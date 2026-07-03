import api from "../api/api";

export const login = async (usuario) => {

    const response = await api.post("/auth/login", usuario);

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("username", response.data.username);
    localStorage.setItem("rol", response.data.rol);

    return response.data;

};

export const logout = () => {

    localStorage.clear();

};