import {
    AppBar,
    Toolbar,
    Typography,
    Avatar,
    Box,
    IconButton,
    Chip
} from "@mui/material";

import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

function Navbar() {

    const salir = () => {

        localStorage.clear();

        window.location.href = "/";

    };

    const fecha = new Date().toLocaleDateString("es-PE", {

        weekday: "long",

        day: "numeric",

        month: "long",

        year: "numeric"

    });

    return (

        <AppBar

            position="fixed"

            elevation={0}

            sx={{

                zIndex: 1300,

                bgcolor: "#ffffff",

                color: "#1E293B",

                borderBottom: "1px solid #E2E8F0"

            }}

        >

            <Toolbar>

                <Box sx={{ flexGrow: 1 }}>

                    <Typography
                        fontSize={28}
                        fontWeight="bold"
                    >

                        Dashboard

                    </Typography>

                    <Box
                        display="flex"
                        alignItems="center"
                        gap={1}
                    >

                        <CalendarMonthRoundedIcon
                            sx={{
                                fontSize: 18,
                                color: "#64748B"
                            }}
                        />

                        <Typography
                            fontSize={14}
                            color="#64748B"
                        >

                            {fecha}

                        </Typography>

                    </Box>

                </Box>

                <IconButton>

                    <NotificationsNoneRoundedIcon
                        sx={{
                            color: "#64748B"
                        }}
                    />

                </IconButton>

                <Avatar

                    sx={{

                        ml: 3,

                        bgcolor: "#0F766E"

                    }}

                >

                    {localStorage
                        .getItem("username")
                        ?.charAt(0)
                        .toUpperCase()}

                </Avatar>

                <Box
                    ml={2}
                    mr={3}
                >

                    <Typography
                        fontWeight="bold"
                    >

                        {localStorage.getItem("username")}

                    </Typography>

                    <Chip

                        label="Administrador"

                        size="small"

                        sx={{

                            mt: .5,

                            bgcolor: "#DCFCE7",

                            color: "#15803D"

                        }}

                    />

                </Box>

                <IconButton

                    onClick={salir}

                    sx={{

                        bgcolor: "#F1F5F9",

                        "&:hover": {

                            bgcolor: "#E2E8F0"

                        }

                    }}

                >

                    <LogoutRoundedIcon />

                </IconButton>

            </Toolbar>

        </AppBar>

    );

}

export default Navbar;