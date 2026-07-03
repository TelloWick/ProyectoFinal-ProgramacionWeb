import { useEffect, useState } from "react";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

import {
    Paper,
    Typography,
    Button,
    Chip,
    Stack,
    IconButton,
    Tooltip
} from "@mui/material";


import AddIcon from "@mui/icons-material/Add";

import { DataGrid } from "@mui/x-data-grid";

import {
    listarReservas,
    crearReserva,
    checkInReserva,
    checkOutReserva,
    eliminarReserva
} from "../services/reservaService";

import ReservaForm from "../components/reservas/ReservaForm";

function Reservas() {

    const [rows, setRows] = useState([]);

    const [open, setOpen] = useState(false);

    const [reserva, setReserva] = useState({
        clienteId: "",
        cabaniaId: "",
        fechaIngreso: "",
        fechaSalida: "",
        cantidadPersonas: ""
    });

    useEffect(() => {
        cargar();
    }, []);

    const cargar = async () => {

        try {

            const data = await listarReservas();

            setRows(data);

        } catch (error) {

            console.log(error);

        }

    };

    const realizarCheckIn = async (id) => {

        try {

            await checkInReserva(id);

            cargar();

        } catch (error) {

            alert("No se pudo realizar el Check-In.");

        }

    };

    const realizarCheckOut = async (id) => {

        try {

            await checkOutReserva(id);

            cargar();

        } catch (error) {

            alert("No se pudo realizar el Check-Out.");

        }

    };

    const eliminar = async (id) => {

        if (!window.confirm("¿Eliminar reserva?")) return;

        try {

            await eliminarReserva(id);

            cargar();

        } catch (error) {

            alert("No se pudo eliminar.");

        }

    };

    const guardar = async () => {

        try {

            await crearReserva({

                cliente: {
                    id: Number(reserva.clienteId)
                },

                cabania: {
                    id: Number(reserva.cabaniaId)
                },

                fechaIngreso: reserva.fechaIngreso,

                fechaSalida: reserva.fechaSalida,

                cantidadPersonas: Number(reserva.cantidadPersonas)

            });

            cargar();

        } catch (error) {

            console.log(error);

            alert("No se pudo registrar la reserva.");

        }

    };

    const columns = [

        { field: "id", headerName: "ID", width: 70 },

        {
            field: "cliente",
            headerName: "Cliente",
            flex: 1,
            valueGetter: (value, row) =>
                `${row.cliente.nombre} ${row.cliente.apellido}`
        },

        {
            field: "cabania",
            headerName: "Cabaña",
            flex: 1,
            valueGetter: (value, row) =>
                row.cabania.nombre
        },

        { field: "fechaIngreso", headerName: "Ingreso", width: 130 },

        { field: "fechaSalida", headerName: "Salida", width: 130 },

        {
            field: "estado",
            headerName: "Estado",
            width: 220,

            renderCell: (params) => {

                let color = "default";

                switch (params.value) {

                    case "PENDIENTE":
                        color = "warning";
                        break;

                    case "CONFIRMADA":
                        color = "success";
                        break;

                    case "CHECK_IN":
                        color = "info";
                        break;

                    case "FINALIZADA":
                        color = "default";
                        break;

                    default:
                        color = "default";
                }

                return (
                    <Chip
                        label={params.value.replace("_", " ")}
                        color={color}
                        size="small"
                        sx={{
                            fontWeight: 600,
                            borderRadius: 3,
                            minWidth: 110
                        }}
                    />
                );
            }
        },

        {
            field: "acciones",
            headerName: "Acciones",
            width: 170,

            renderCell: (params) => (

                <Stack
                    direction="row"
                    spacing={1}
                >

                    <Tooltip title="Check-In">

                        <IconButton

                            onClick={() => realizarCheckIn(params.row.id)}

                            sx={{

                                bgcolor: "#DCFCE7",

                                color: "#16A34A",

                                "&:hover": {

                                    bgcolor: "#BBF7D0"

                                }

                            }}

                        >

                            <LoginRoundedIcon />

                        </IconButton>

                    </Tooltip>

                    <Tooltip title="Check-Out">

                        <IconButton

                            onClick={() => realizarCheckOut(params.row.id)}

                            sx={{

                                bgcolor: "#DBEAFE",

                                color: "#2563EB",

                                "&:hover": {

                                    bgcolor: "#BFDBFE"

                                }

                            }}

                        >

                            <LogoutRoundedIcon />

                        </IconButton>

                    </Tooltip>

                    <Tooltip title="Eliminar">

                        <IconButton

                            onClick={() => eliminar(params.row.id)}

                            sx={{

                                bgcolor: "#FEE2E2",

                                color: "#DC2626",

                                "&:hover": {

                                    bgcolor: "#FECACA"

                                }

                            }}

                        >

                            <DeleteRoundedIcon />

                        </IconButton>

                    </Tooltip>

                </Stack>

            )

        }

    ];

    return (

        <Paper
            elevation={0}
            sx={{
                p: 4,
                borderRadius: 6,
                border: "1px solid #E5E7EB"
            }}
        >

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={4}
            >

                <div>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                        color="#0F172A"
                    >

                        📅 Gestión de Reservas

                    </Typography>

                    <Typography
                        mt={1}
                        color="text.secondary"
                    >

                        Administra las reservas, Check-In y Check-Out de los huéspedes.

                    </Typography>

                </div>

                <Button

                    variant="contained"

                    startIcon={<AddIcon />}

                    onClick={() => {

                        setReserva({

                            clienteId: "",
                            cabaniaId: "",
                            fechaIngreso: "",
                            fechaSalida: "",
                            cantidadPersonas: ""

                        });

                        setOpen(true);

                    }}

                    sx={{

                        bgcolor: "#0F766E",

                        borderRadius: 3,

                        px: 4,

                        py: 1.3,

                        fontWeight: 700,

                        boxShadow: "0 10px 25px rgba(15,118,110,.25)",

                        "&:hover": {

                            bgcolor: "#115E59"

                        }

                    }}

                >

                    Nueva Reserva

                </Button>

            </Stack>

            <DataGrid

                rows={rows}

                columns={columns}

                autoHeight

                pageSizeOptions={[5, 10]}

                disableRowSelectionOnClick

                initialState={{

                    pagination: {

                        paginationModel: {

                            pageSize: 5

                        }

                    }

                }}

                sx={{

                    border: 0,

                    borderRadius: 4,

                    "--DataGrid-containerBackground": "#0F766E",

                    "& .MuiDataGrid-columnHeaders": {

                        background: "#0F766E",

                        color: "#fff",

                        fontSize: 15,

                        fontWeight: 700,

                        borderRadius: "14px 14px 0 0"

                    },

                    "& .MuiDataGrid-columnHeaderTitle": {

                        fontWeight: 700

                    },

                    "& .MuiDataGrid-row": {

                        transition: ".25s"

                    },

                    "& .MuiDataGrid-row:hover": {

                        background: "#F0FDFA"

                    },

                    "& .MuiDataGrid-cell": {

                        borderColor: "#F1F5F9",

                        display: "flex",

                        alignItems: "center"

                    },

                    "& .MuiDataGrid-footerContainer": {

                        borderTop: "1px solid #E2E8F0"

                    }

                }}

            />

            <ReservaForm

                open={open}

                setOpen={setOpen}

                reserva={reserva}

                setReserva={setReserva}

                guardar={guardar}

            />

        </Paper>

    );

}

export default Reservas;