import { useEffect, useState } from "react";

import {
    Button,
    Paper,
    Typography,
    Stack,
    IconButton,
    Tooltip,
    Chip,
    Box
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";

import {
    listarCabanias,
    eliminarCabania,
    crearCabania,
    actualizarCabania
} from "../services/cabaniaService";

import CabaniaForm from "../components/cabanias/CabaniaForm";

import AddIcon from "@mui/icons-material/Add";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";

function Cabanias() {

    const [rows, setRows] = useState([]);

    const [open, setOpen] = useState(false);

    const [editando, setEditando] = useState(false);

    const [cabania, setCabania] = useState({

        nombre: "",
        capacidad: "",
        precioPorNoche: "",
        estado: "DISPONIBLE"

    });

    useEffect(() => {

        cargar();

    }, []);

    const cargar = async () => {

        try {

            const data = await listarCabanias();

            setRows(data);

        } catch (e) {

            console.log(e);

        }

    };

    const eliminar = async (id) => {

        const confirmar = window.confirm(
            "¿Deseas eliminar esta cabaña?"
        );

        if (!confirmar) return;

        try {

            await eliminarCabania(id);

            cargar();

        } catch (error) {

            alert("No se pudo eliminar la cabaña.");

            console.log(error);

        }

    };

    const guardar = async () => {

        try {

            if (editando) {

                await actualizarCabania(
                    cabania.id,
                    cabania
                );

            } else {

                await crearCabania(cabania);

            }

            setOpen(false);

            setEditando(false);

            setCabania({

                nombre: "",
                capacidad: "",
                precioPorNoche: "",
                estado: "DISPONIBLE"

            });

            cargar();

        } catch (error) {

            console.log(error);

            alert("Error al guardar.");

        }

    };

    const editarCabania = (cabania) => {

        setCabania(cabania);

        setEditando(true);

        setOpen(true);

    };

    const columns = [

        {
            field: "id",
            headerName: "ID",
            width: 80
        },

        {
            field: "nombre",
            headerName: "Nombre",
            flex: 1
        },

        {
            field: "capacidad",
            headerName: "Capacidad",
            width: 140
        },

        {
            field: "precioPorNoche",
            headerName: "Precio/Noche",
            width: 150
        },

        {
            field: "estado",
            headerName: "Estado",
            width: 170,

            renderCell: (params) => (

                <Chip
                    label={params.value}
                    color={
                        params.value === "DISPONIBLE"
                            ? "success"
                            : "error"
                    }
                    size="small"
                />

            )

        },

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

                    <Tooltip title="Editar">

                        <IconButton

                            color="warning"

                            onClick={() => editarCabania(params.row)}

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

                    <Tooltip title="Eliminar">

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

                        🏡 Gestión de Cabañas

                    </Typography>

                    <Typography

                        color="text.secondary"

                        mt={1}

                    >

                        Administra todas las cabañas disponibles del complejo.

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

                        setCabania({

                            nombre: "",

                            capacidad: "",

                            precioPorNoche: "",

                            estado: "DISPONIBLE"

                        });

                        setEditando(false);

                        setOpen(true);

                    }}

                >

                    Nueva Cabaña

                </Button>

            </Stack>

            <DataGrid

                rows={rows}

                columns={columns}

                autoHeight

                disableRowSelectionOnClick

                pageSizeOptions={[5, 10]}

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

            <CabaniaForm

                open={open}

                setOpen={setOpen}

                cabania={cabania}

                setCabania={setCabania}

                guardar={guardar}

            />

        </Paper>

    );

}

export default Cabanias;