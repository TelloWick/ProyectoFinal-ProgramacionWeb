import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    MenuItem,
    Typography,
    Grid,
    Divider
} from "@mui/material";

import { useEffect, useState } from "react";

import { listarClientes } from "../../services/clienteService";
import { listarCabanias } from "../../services/cabaniaService";

function ReservaForm({

    open,
    setOpen,
    reserva,
    setReserva,
    guardar

}) {

    const [clientes, setClientes] = useState([]);

    const [cabanias, setCabanias] = useState([]);

    useEffect(() => {

        cargarDatos();

    }, []);

    const cargarDatos = async () => {

        try {

            const clientesData = await listarClientes();

            const cabaniasData = await listarCabanias();

            setClientes(clientesData);

            setCabanias(cabaniasData);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <Dialog

            open={open}

            onClose={() => setOpen(false)}

            fullWidth

            maxWidth="md"

            PaperProps={{

                sx: {

                    borderRadius: 5,

                    p: 1

                }

            }}

        >

            <DialogTitle>

                <Typography

                    variant="h5"

                    fontWeight={700}

                >

                    📅 Nueva Reserva

                </Typography>

                <Typography

                    color="text.secondary"

                    mt={1}

                >

                    Complete la información de la reserva.

                </Typography>

            </DialogTitle>

            <Divider />

            <DialogContent sx={{ mt: 2 }}>

                <Grid container spacing={2}>

                    <Grid item xs={12}>

                        <TextField

                            select

                            fullWidth

                            label="Cliente"

                            value={reserva.clienteId}

                            onChange={(e) =>

                                setReserva({

                                    ...reserva,

                                    clienteId: e.target.value

                                })

                            }

                        >

                            {

                                clientes.map(cliente => (

                                    <MenuItem

                                        key={cliente.id}

                                        value={cliente.id}

                                    >

                                        {cliente.nombre} {cliente.apellido}

                                    </MenuItem>

                                ))

                            }

                        </TextField>

                    </Grid>

                    <Grid item xs={12}>

                        <TextField

                            select

                            fullWidth

                            label="Cabaña"

                            value={reserva.cabaniaId}

                            onChange={(e) =>

                                setReserva({

                                    ...reserva,

                                    cabaniaId: e.target.value

                                })

                            }

                        >

                            {

                                cabanias

                                    .filter(c => c.estado === "DISPONIBLE")

                                    .map(cabania => (

                                        <MenuItem

                                            key={cabania.id}

                                            value={cabania.id}

                                        >

                                            {cabania.nombre} — S/. {cabania.precioPorNoche}

                                        </MenuItem>

                                    ))

                            }

                        </TextField>

                    </Grid>

                    <Grid item xs={12} md={6}>

                        <TextField

                            type="date"

                            fullWidth

                            label="Fecha de ingreso"

                            InputLabelProps={{

                                shrink: true

                            }}

                            value={reserva.fechaIngreso}

                            onChange={(e) =>

                                setReserva({

                                    ...reserva,

                                    fechaIngreso: e.target.value

                                })

                            }

                        />

                    </Grid>

                    <Grid item xs={12} md={6}>

                        <TextField

                            type="date"

                            fullWidth

                            label="Fecha de salida"

                            InputLabelProps={{

                                shrink: true

                            }}

                            value={reserva.fechaSalida}

                            onChange={(e) =>

                                setReserva({

                                    ...reserva,

                                    fechaSalida: e.target.value

                                })

                            }

                        />

                    </Grid>

                    <Grid item xs={12}>

                        <TextField

                            type="number"

                            fullWidth

                            label="Cantidad de personas"

                            value={reserva.cantidadPersonas}

                            onChange={(e) =>

                                setReserva({

                                    ...reserva,

                                    cantidadPersonas: e.target.value

                                })

                            }

                        />

                    </Grid>

                </Grid>

            </DialogContent>

            <Divider />

            <DialogActions sx={{ p: 3 }}>

                <Button

                    onClick={() => setOpen(false)}

                    sx={{

                        borderRadius: 3

                    }}

                >

                    Cancelar

                </Button>

                <Button

                    variant="contained"

                    onClick={guardar}

                    sx={{

                        borderRadius: 3,

                        px: 4,

                        bgcolor: "#0F766E",

                        "&:hover": {

                            bgcolor: "#115E59"

                        }

                    }}

                >

                    Guardar Reserva

                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default ReservaForm;