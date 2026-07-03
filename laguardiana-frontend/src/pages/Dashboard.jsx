import { useEffect, useState } from "react";

import {
    Grid,
    Box,
    Paper,
    Typography
} from "@mui/material";

import CottageIcon from "@mui/icons-material/Cottage";
import PeopleIcon from "@mui/icons-material/People";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HotelIcon from "@mui/icons-material/Hotel";
import ScheduleIcon from "@mui/icons-material/Schedule";

import heroDashboard from "../assets/hero-dashboard.png";

import DashboardCard from "../components/dashboard/DashboardCard";
import DashboardChart from "../components/dashboard/DashboardChart";
import DashboardReservas from "../components/dashboard/DashboardReservas";

import { obtenerDashboard } from "../services/dashboardService";

function Dashboard() {

    const [dashboard, setDashboard] = useState({

        totalCabanias: 0,
        totalClientes: 0,
        totalReservas: 0,
        cabaniasDisponibles: 0,
        cabaniasOcupadas: 0,
        reservasPendientes: 0

    });

    useEffect(() => {

        cargarDashboard();

    }, []);

    const cargarDashboard = async () => {

        try {

            const data = await obtenerDashboard();

            setDashboard(data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <Box sx={{ width: "100%" }}>

            <Paper
                elevation={0}
                sx={{
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: 5,
                    mb: 4,
                    height: 270,
                    display: "flex",
                    alignItems: "center",
                    px: 8,

                    backgroundImage: `
linear-gradient(
90deg,
rgba(5,18,18,.78),
rgba(5,18,18,.52),
rgba(5,18,18,.12)
),
url(${heroDashboard})
`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",

                    boxShadow: "0 15px 40px rgba(0,0,0,.15)"
                }}
            >

                <Box
                    sx={{
                        color: "#fff",
                        maxWidth: 650
                    }}
                >

                    <Typography
                        sx={{
                            fontSize: 56,
                            fontWeight: 800,
                            lineHeight: 1.1
                        }}
                    >

                        Bienvenido,
                        <br />

                        {localStorage.getItem("username")} 👋

                    </Typography>

                    <Typography
                        sx={{
                            mt: 3,
                            fontSize: 26,
                            fontWeight: 600
                        }}
                    >

                        Sistema Integral de Gestión

                    </Typography>

                    <Typography
                        sx={{
                            mt: 1.5,
                            fontSize: 17,
                            opacity: .9,
                            lineHeight: 1.8
                        }}
                    >

                        Administra cabañas, clientes, reservas,
                        check-in y check-out desde un único panel.

                    </Typography>

                </Box>

            </Paper>

            <Grid
                container
                spacing={3}
                sx={{
                    mb: 4
                }}
            >

                <Grid item xs={12} sm={6} md={4} lg={2}>
                    <DashboardCard
                        titulo="Cabañas"
                        valor={dashboard.totalCabanias}
                        icono={<CottageIcon sx={{ fontSize: 38, color: "#fff" }} />}
                        color="#4CAF50"
                    />
                </Grid>

                <Grid item xs={12} sm={6} md={4} lg={2}>
                    <DashboardCard
                        titulo="Clientes"
                        valor={dashboard.totalClientes}
                        icono={<PeopleIcon sx={{ fontSize: 38, color: "#fff" }} />}
                        color="#2196F3"
                    />
                </Grid>

                <Grid item xs={12} sm={6} md={4} lg={2}>
                    <DashboardCard
                        titulo="Reservas"
                        valor={dashboard.totalReservas}
                        icono={<EventAvailableIcon sx={{ fontSize: 38, color: "#fff" }} />}
                        color="#FF9800"
                    />
                </Grid>

                <Grid item xs={12} sm={6} md={4} lg={2}>
                    <DashboardCard
                        titulo="Disponibles"
                        valor={dashboard.cabaniasDisponibles}
                        icono={<CheckCircleIcon sx={{ fontSize: 38, color: "#fff" }} />}
                        color="#00C853"
                    />
                </Grid>

                <Grid item xs={12} sm={6} md={4} lg={2}>
                    <DashboardCard
                        titulo="Ocupadas"
                        valor={dashboard.cabaniasOcupadas}
                        icono={<HotelIcon sx={{ fontSize: 38, color: "#fff" }} />}
                        color="#F44336"
                    />
                </Grid>

                <Grid item xs={12} sm={6} md={4} lg={2}>
                    <DashboardCard
                        titulo="Pendientes"
                        valor={dashboard.reservasPendientes}
                        icono={<ScheduleIcon sx={{ fontSize: 38, color: "#fff" }} />}
                        color="#7E57C2"
                    />
                </Grid>

            </Grid>

            <Grid
                container
                spacing={3}
            >

                <Grid
                    item
                    xs={12}
                    lg={8}
                >

                    <DashboardChart
                        dashboard={dashboard}
                    />

                </Grid>

                <Grid
                    item
                    xs={12}
                    lg={4}
                >

                    <DashboardReservas />

                </Grid>

            </Grid>

        </Box>

    );

}

export default Dashboard;