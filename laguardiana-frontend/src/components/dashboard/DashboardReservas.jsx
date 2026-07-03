import {
    Card,
    CardContent,
    Typography,
    Box,
    Chip,
    Avatar,
    Divider
} from "@mui/material";

import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import CottageRoundedIcon from "@mui/icons-material/CottageRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";

import { useEffect, useState } from "react";
import { listarReservas } from "../../services/reservaService";

function DashboardReservas() {

    const [reservas, setReservas] = useState([]);

    useEffect(() => {
        cargarReservas();
    }, []);

    const cargarReservas = async () => {

        try {

            const data = await listarReservas();

            setReservas(data.slice(0, 5));

        } catch (error) {

            console.log(error);

        }

    };

    const colorEstado = (estado) => {

        switch (estado) {

            case "PENDIENTE":
                return "warning";

            case "CONFIRMADA":
                return "success";

            case "CHECK_IN":
                return "info";

            case "FINALIZADA":
                return "default";

            default:
                return "default";
        }

    };

    return (

        <Card
            elevation={0}
            sx={{
                borderRadius: 5,
                border: "1px solid #E5E7EB",
                height: "100%"
            }}
        >

            <CardContent sx={{ p: 4 }}>

                <Typography
                    variant="h5"
                    fontWeight={700}
                >

                    Próximas Reservas

                </Typography>

                <Typography
                    color="text.secondary"
                    mb={3}
                >

                    Últimas reservas registradas.

                </Typography>

                {

                    reservas.length === 0 && (

                        <Typography color="text.secondary">

                            No existen reservas.

                        </Typography>

                    )

                }

                {

                    reservas.map((reserva, index) => (

                        <Box key={reserva.id}>

                            <Box
                                display="flex"
                                justifyContent="space-between"
                                alignItems="center"
                            >

                                <Box
                                    display="flex"
                                    gap={2}
                                    alignItems="center"
                                >

                                    <Avatar
                                        sx={{
                                            bgcolor: "#DCFCE7",
                                            color: "#15803D"
                                        }}
                                    >

                                        <PersonRoundedIcon />

                                    </Avatar>

                                    <Box>

                                        <Typography
                                            fontWeight={700}
                                        >

                                            {reserva.cliente.nombre} {reserva.cliente.apellido}

                                        </Typography>

                                        <Typography
                                            fontSize={13}
                                            color="text.secondary"
                                        >

                                            <CottageRoundedIcon
                                                sx={{
                                                    fontSize: 15,
                                                    mr: .5,
                                                    verticalAlign: "middle"
                                                }}
                                            />

                                            {reserva.cabania.nombre}

                                        </Typography>

                                        <Typography
                                            fontSize={13}
                                            color="text.secondary"
                                        >

                                            <CalendarMonthRoundedIcon
                                                sx={{
                                                    fontSize: 15,
                                                    mr: .5,
                                                    verticalAlign: "middle"
                                                }}
                                            />

                                            {reserva.fechaIngreso}

                                        </Typography>

                                    </Box>

                                </Box>

                                <Chip
                                    label={reserva.estado.replace("_", " ")}
                                    color={colorEstado(reserva.estado)}
                                    size="small"
                                />

                            </Box>

                            {

                                index !== reservas.length - 1 && (

                                    <Divider sx={{ my: 2 }} />

                                )

                            }

                        </Box>

                    ))

                }

            </CardContent>

        </Card>

    );

}

export default DashboardReservas;