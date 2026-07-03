import { useEffect, useState } from "react";

import {
    Paper,
    Typography,
    Button,
    Stack,
    IconButton,
    Tooltip,
    Box
} from "@mui/material";

import {
    listarClientes,
    crearCliente,
    actualizarCliente,
    eliminarCliente
} from "../services/clienteService";

import ClienteForm from "../components/clientes/ClienteForm";

import AddIcon from "@mui/icons-material/Add";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";

import { DataGrid } from "@mui/x-data-grid";

function Clientes() {

    const [rows, setRows] = useState([]);

    const [open, setOpen] = useState(false);

    const [editando, setEditando] = useState(false);

    const [cliente, setCliente] = useState({
        dni: "",
        nombre: "",
        apellido: "",
        telefono: "",
        correo: ""
    });

    useEffect(() => {
        cargar();
    }, []);

    const cargar = async () => {

        try {

            const data = await listarClientes();

            setRows(data);

        } catch (error) {

            console.log(error);

        }

    };

    const eliminar = async (id) => {

        const confirmar = window.confirm(
            "¿Deseas eliminar este cliente?"
        );

        if (!confirmar) return;

        try {

            await eliminarCliente(id);

            cargar();

        } catch (error) {

            console.log(error);

            alert("No se pudo eliminar el cliente.");

        }

    };

    const guardar = async () => {

        try {

            if (editando) {

                await actualizarCliente(
                    cliente.id,
                    cliente
                );

            } else {

                await crearCliente(cliente);

            }

            setOpen(false);

            setEditando(false);

            setCliente({
                dni: "",
                nombre: "",
                apellido: "",
                telefono: "",
                correo: ""
            });

            cargar();

        } catch (error) {

            console.log(error);

            alert("No se pudo guardar el cliente.");

        }

    };

    const editar = (clienteSeleccionado) => {

        setCliente(clienteSeleccionado);

        setEditando(true);

        setOpen(true);

    };

    const columns = [
        { field: "id", headerName: "ID", width: 80 },
        { field: "nombre", headerName: "Nombre", flex: 1 },
        { field: "apellido", headerName: "Apellido", flex: 1 },
        { field: "telefono", headerName: "Teléfono", width: 150 },
        { field: "correo", headerName: "Correo", flex: 1 },

        {
            field: "acciones",
            headerName: "Acciones",
            width: 140,
            sortable: false,
            disableColumnMenu: true,

            renderCell: (params) => (

                <Stack
                    direction="row"
                    spacing={1}
                >

                    <Tooltip title="Editar Cliente">

                        <IconButton
                            color="warning"
                            onClick={() => editar(params.row)}
                            sx={{
                                bgcolor: "#FFF3E0",
                                "&:hover": {
                                    bgcolor: "#FFE0B2"
                                }
                            }}
                        >

                            <EditRoundedIcon />

                        </IconButton>

                    </Tooltip>

                    <Tooltip title="Eliminar Cliente">

                        <IconButton
                            color="error"
                            onClick={() => eliminar(params.row.id)}
                            sx={{
                                bgcolor: "#FEE2E2",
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
                borderRadius: 5,
                border: "1px solid #E5E7EB"
            }}
        >

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={4}
            >

                <Box>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >

                        👥 Gestión de Clientes

                    </Typography>

                    <Typography
                        color="text.secondary"
                        mt={1}
                    >

                        Administra el registro de todos los huéspedes.

                    </Typography>

                </Box>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    size="large"
                    sx={{
                        borderRadius: 3,
                        px: 3
                    }}
                    onClick={() => {

                        setCliente({
                            dni: "",
                            nombre: "",
                            apellido: "",
                            telefono: "",
                            correo: ""
                        });

                        setEditando(false);

                        setOpen(true);

                    }}
                >

                    Nuevo Cliente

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

                    "& .MuiDataGrid-columnHeaders": {
                        backgroundColor: "#0F766E",
                        color: "#FFFFFF",
                        fontWeight: "bold",
                        fontSize: 15
                    },

                    "& .MuiDataGrid-row:hover": {
                        backgroundColor: "#F8FAFC"
                    },

                    "& .MuiDataGrid-cell": {
                        borderBottom: "1px solid #F1F5F9"
                    }
                }}
            />

            <ClienteForm
                open={open}
                setOpen={setOpen}
                cliente={cliente}
                setCliente={setCliente}
                guardar={guardar}
            />

        </Paper>

    );

}

export default Clientes;