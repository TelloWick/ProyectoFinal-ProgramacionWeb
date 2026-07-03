import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField
} from "@mui/material";

function ClienteForm({

    open,
    setOpen,
    cliente,
    setCliente,
    guardar

}) {

    return (

        <Dialog
            open={open}
            onClose={() => setOpen(false)}
            fullWidth
        >

            <DialogTitle>

                Cliente

            </DialogTitle>

            <DialogContent>

                <TextField
                    margin="dense"
                    label="DNI"
                    fullWidth
                    value={cliente.dni}
                    onChange={(e) =>

                        setCliente({
                            ...cliente,
                            dni: e.target.value
                        })

                    }
                />

                <TextField
                    margin="dense"
                    label="Nombre"
                    fullWidth
                    value={cliente.nombre}
                    onChange={(e) =>

                        setCliente({
                            ...cliente,
                            nombre: e.target.value
                        })

                    }
                />

                <TextField
                    margin="dense"
                    label="Apellido"
                    fullWidth
                    value={cliente.apellido}
                    onChange={(e) =>

                        setCliente({
                            ...cliente,
                            apellido: e.target.value
                        })

                    }
                />

                <TextField
                    margin="dense"
                    label="Teléfono"
                    fullWidth
                    value={cliente.telefono}
                    onChange={(e) =>

                        setCliente({
                            ...cliente,
                            telefono: e.target.value
                        })

                    }
                />

                <TextField
                    margin="dense"
                    label="Correo"
                    fullWidth
                    value={cliente.correo}
                    onChange={(e) =>

                        setCliente({
                            ...cliente,
                            correo: e.target.value
                        })

                    }
                />

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={() => setOpen(false)}
                >
                    Cancelar
                </Button>

                <Button
                    variant="contained"
                    onClick={guardar}
                >
                    Guardar
                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default ClienteForm;