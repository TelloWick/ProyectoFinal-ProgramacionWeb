import { useState } from "react";

import {
    Paper,
    Typography,
    TextField,
    Button,
    Box,
    Avatar,
    InputAdornment
} from "@mui/material";

import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";

import { enviarMensaje } from "../services/chatService";

import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import CottageRoundedIcon from "@mui/icons-material/CottageRounded";
import EventRoundedIcon from "@mui/icons-material/EventRounded";
import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";

function ChatIA() {

    const [mensaje, setMensaje] = useState("");

    const [loading, setLoading] = useState(false);

    const [mensajes, setMensajes] = useState([]);

    const preguntasSugeridas = [

        {
            icono: <PeopleRoundedIcon />,
            texto: "¿Cuántos clientes hay registrados?"
        },

        {
            icono: <EventRoundedIcon />,
            texto: "¿Cuántas reservas existen actualmente?"
        },

        {
            icono: <CottageRoundedIcon />,
            texto: "¿Qué cabañas están disponibles?"
        },

        {
            icono: <AnalyticsRoundedIcon />,
            texto: "Dame un resumen del sistema."
        }

    ];

    const preguntar = async (texto = mensaje) => {

        if (!texto.trim()) return;

        const pregunta = texto;

        setMensajes((prev) => [
            ...prev,
            {
                tipo: "usuario",
                texto: pregunta
            }
        ]);

        setMensaje("");

        setLoading(true);

        try {

            const data = await enviarMensaje(pregunta);

            setMensajes((prev) => [
                ...prev,
                {
                    tipo: "ia",
                    texto: data.respuesta
                }
            ]);

        } catch {

            setMensajes((prev) => [
                ...prev,
                {
                    tipo: "ia",
                    texto: "Ocurrió un error al consultar la IA."
                }
            ]);

        } finally {

            setLoading(false);

        }

    };

    return (

        <Paper

            elevation={0}

            sx={{

                p: 4,

                borderRadius: 6,

                border: "1px solid #E5E7EB",

                height: "calc(100vh - 170px)",

                display: "flex",

                flexDirection: "column"

            }}

        >

            <Box mb={3}>

                <Typography
                    variant="h4"
                    fontWeight={700}
                >

                    🤖 Asistente Inteligente

                </Typography>

                <Typography
                    mt={1}
                    color="text.secondary"
                >

                    Consulta información sobre clientes,
                    reservas y cabañas mediante Inteligencia Artificial.

                </Typography>

            </Box>

            <Box

                sx={{

                    flex: 1,

                    overflowY: "auto",

                    p: 3,

                    mb: 3,

                    bgcolor: "#F8FAFC",

                    border: "1px solid #E2E8F0",

                    borderRadius: 4

                }}

            >

                {

                    mensajes.length === 0 && (

                        <Box
                            textAlign="center"
                            mt={10}
                        >

                            <Avatar

                                sx={{

                                    width: 70,

                                    height: 70,

                                    bgcolor: "#0F766E",

                                    margin: "auto",

                                    mb: 2

                                }}

                            >

                                <SmartToyRoundedIcon
                                    sx={{
                                        fontSize: 38
                                    }}
                                />

                            </Avatar>

                            <Typography
                                variant="h6"
                                fontWeight={600}
                            >

                                ¿En qué puedo ayudarte?

                            </Typography>

                            <Typography
                                color="text.secondary"
                                mt={1}
                            >

                                Puedes preguntarme sobre reservas,
                                clientes o disponibilidad de cabañas.

                            </Typography>

                            {/* AQUÍ EMPIEZA EL CÓDIGO NUEVO */}

                            <Box
                                mt={4}
                                display="grid"
                                gridTemplateColumns="repeat(2, 1fr)"
                                gap={2}
                            >

                                {preguntasSugeridas.map((pregunta, index) => (

                                    <Button
                                        key={index}
                                        variant="outlined"
                                        onClick={() => preguntar(pregunta.texto)}
                                        sx={{
                                            borderRadius: 4,
                                            textTransform: "none",
                                            justifyContent: "flex-start",
                                            p: 2,
                                            color: "#0F766E",
                                            borderColor: "#99F6E4",
                                            bgcolor: "#FFFFFF",
                                            "&:hover": {
                                                bgcolor: "#F0FDFA",
                                                borderColor: "#0F766E"
                                            }
                                        }}
                                    >

                                        <Box
                                            display="flex"
                                            alignItems="center"
                                            gap={1.5}
                                        >

                                            {pregunta.icono}

                                            <Typography
                                                fontSize={14}
                                                textAlign="left"
                                            >
                                                {pregunta.texto}
                                            </Typography>

                                        </Box>

                                    </Button>

                                ))}

                            </Box>

                            {/* AQUÍ TERMINA EL CÓDIGO NUEVO */}


                        </Box>

                    )

                }

                {

                    mensajes.map((msg, index) => (

                        <Box

                            key={index}

                            sx={{

                                display: "flex",

                                justifyContent:

                                    msg.tipo === "usuario"

                                        ? "flex-end"

                                        : "flex-start",

                                mb: 2

                            }}

                        >

                            {

                                msg.tipo === "ia" && (

                                    <Avatar

                                        sx={{

                                            bgcolor: "#0F766E",

                                            mr: 1

                                        }}

                                    >

                                        <SmartToyRoundedIcon />

                                    </Avatar>

                                )

                            }

                            <Box

                                sx={{

                                    maxWidth: "75%",

                                    p: 2.2,

                                    borderRadius: 4,

                                    bgcolor:

                                        msg.tipo === "usuario"

                                            ? "#0F766E"

                                            : "#FFFFFF",

                                    color:

                                        msg.tipo === "usuario"

                                            ? "#FFFFFF"

                                            : "#0F172A",

                                    boxShadow:

                                        "0 5px 15px rgba(0,0,0,.08)"

                                }}

                            >

                                <Typography
                                    sx={{
                                        whiteSpace: "pre-wrap"
                                    }}
                                >

                                    {msg.texto}

                                </Typography>

                            </Box>

                            {

                                msg.tipo === "usuario" && (

                                    <Avatar

                                        sx={{

                                            bgcolor: "#2563EB",

                                            ml: 1

                                        }}

                                    >

                                        <PersonRoundedIcon />

                                    </Avatar>

                                )

                            }

                        </Box>

                    ))

                }

                {

                    loading && (

                        <Box

                            display="flex"

                            alignItems="center"

                            gap={2}

                            mt={2}

                        >

                            <Avatar

                                sx={{

                                    bgcolor: "#0F766E",

                                    width: 34,

                                    height: 34

                                }}

                            >

                                <SmartToyRoundedIcon
                                    sx={{
                                        fontSize: 20
                                    }}
                                />

                            </Avatar>

                            <Typography
                                color="text.secondary"
                            >

                                La IA está escribiendo...

                            </Typography>

                        </Box>

                    )

                }

            </Box>

            <TextField

                fullWidth

                placeholder="Escribe tu pregunta..."

                value={mensaje}

                onChange={(e) => setMensaje(e.target.value)}

                onKeyDown={(e) => {

                    if (e.key === "Enter") {

                        preguntar();

                    }

                }}

                sx={{

                    "& .MuiOutlinedInput-root": {

                        borderRadius: 5,

                        bgcolor: "#FFFFFF"

                    }

                }}

                InputProps={{

                    endAdornment: (

                        <InputAdornment position="end">

                            <Button

                                variant="contained"

                                onClick={preguntar}

                                sx={{

                                    borderRadius: 3,

                                    minWidth: 52,

                                    bgcolor: "#0F766E",

                                    "&:hover": {

                                        bgcolor: "#115E59"

                                    }

                                }}

                            >

                                <SendRoundedIcon />

                            </Button>

                        </InputAdornment>

                    )

                }}

            />

        </Paper>

    );

}

export default ChatIA;