import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Cabanias from "../pages/Cabanias";
import Clientes from "../pages/Clientes";
import Reservas from "../pages/Reservas";
import ChatIA from "../pages/ChatIA";
import MainLayout from "../layouts/MainLayout";

function AppRoutes() {

    const token = localStorage.getItem("token");

    if (!token) {
        return (
            <BrowserRouter>
                <Routes>
                    <Route path="*" element={<Login />} />
                </Routes>
            </BrowserRouter>
        );
    }

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<MainLayout />}
                >

                    <Route
                        index
                        element={<Navigate to="/dashboard" />}
                    />

                    <Route
                        path="dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="cabanias"
                        element={<Cabanias />}
                    />

                    <Route
                        path="clientes"
                        element={<Clientes />}
                    />

                    <Route
                        path="reservas"
                        element={<Reservas />}
                    />

                    <Route
                        path="chat"
                        element={<ChatIA />}
                    />

                </Route>

            </Routes>

        </BrowserRouter>

    );

}

export default AppRoutes;