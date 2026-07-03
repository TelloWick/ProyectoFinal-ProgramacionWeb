import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField
} from "@mui/material";

function CabaniaForm({

    open,
    setOpen,
    cabania,
    setCabania,
    guardar

}) {

    return (

        <Dialog
            open={open}
            onClose={() => setOpen(false)}
            fullWidth
        >

            <DialogTitle>

                Nueva Cabaña

            </DialogTitle>

            <DialogContent>

                <TextField
                    margin="dense"
                    label="Nombre"
                    fullWidth
                    value={cabania.nombre}
                    onChange={(e) =>

                        setCabania({

                            ...cabania,
                            nombre: e.target.value

                        })

                    }
                />

                <TextField
                    margin="dense"
                    label="Capacidad"
                    fullWidth
                    value={cabania.capacidad}
                    onChange={(e) =>

                        setCabania({

                            ...cabania,
                            capacidad: e.target.value

                        })

                    }
                />

                <TextField
                    margin="dense"
                    label="Precio por Noche"
                    fullWidth
                    value={cabania.precioPorNoche}
                    onChange={(e) =>

                        setCabania({

                            ...cabania,
                            precioPorNoche: e.target.value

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

export default CabaniaForm;