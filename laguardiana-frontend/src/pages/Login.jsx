import { useState } from "react";
import { login } from "../services/authService";

import {
    Box,
    Button,
    Card,
    CardContent,
    Container,
    TextField,
    Typography
} from "@mui/material";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const iniciarSesion = async (e) => {

        e.preventDefault();

        try {

            await login({
                username,
                password
            });

            window.location.reload();

        } catch (error) {

            alert("Usuario o contraseña incorrectos");

        }

    };

    return (

        <Container
            maxWidth="sm"
            sx={{
                height: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            }}
        >

            <Card elevation={8} sx={{ width: 420 }}>

                <CardContent>

                    <Typography
                        variant="h4"
                        align="center"
                        gutterBottom
                    >
                        🏡 La Guardiana
                    </Typography>

                    <Typography
                        variant="subtitle1"
                        align="center"
                        mb={4}
                    >
                        Sistema de Gestión de Cabañas
                    </Typography>

                    <Box
                        component="form"
                        onSubmit={iniciarSesion}
                    >

                        <TextField
                            label="Usuario"
                            fullWidth
                            margin="normal"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />

                        <TextField
                            label="Contraseña"
                            type="password"
                            fullWidth
                            margin="normal"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            sx={{
                                mt: 3,
                                py: 1.5
                            }}
                        >

                            Iniciar Sesión

                        </Button>

                    </Box>

                </CardContent>

            </Card>

        </Container>

    );

}

export default Login;