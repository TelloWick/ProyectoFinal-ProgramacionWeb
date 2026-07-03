import {

    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Typography,
    Box,
    Avatar

} from "@mui/material";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import CottageRoundedIcon from "@mui/icons-material/CottageRounded";
import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import EventRoundedIcon from "@mui/icons-material/EventRounded";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

import { Link, useLocation } from "react-router-dom";

const menu = [

    {
        texto: "Dashboard",
        icono: <DashboardRoundedIcon />,
        ruta: "/dashboard"
    },

    {
        texto: "Cabañas",
        icono: <CottageRoundedIcon />,
        ruta: "/cabanias"
    },

    {
        texto: "Clientes",
        icono: <PeopleRoundedIcon />,
        ruta: "/clientes"
    },

    {
        texto: "Reservas",
        icono: <EventRoundedIcon />,
        ruta: "/reservas"
    },

    {
        texto: "Asistente IA",
        icono: <SmartToyRoundedIcon />,
        ruta: "/chat"
    }

];

function Sidebar() {

    const location = useLocation();

    return (

        <Drawer

            variant="permanent"

            sx={{

                width: 260,

                flexShrink: 0,

                "& .MuiDrawer-paper": {

                    width: 260,

                    background: "#0F766E",

                    color: "#fff",

                    borderRight: "none",

                    boxSizing: "border-box"

                }

            }}

        >

            <Toolbar />

            <Box
                textAlign="center"
                mt={2}
                mb={4}
            >

                <Avatar

                    sx={{

                        width: 70,

                        height: 70,

                        margin: "auto",

                        bgcolor: "#fff",

                        color: "#0F766E",

                        fontWeight: "bold",

                        fontSize: 28

                    }}

                >

                    LG

                </Avatar>

                <Typography
                    mt={2}
                    fontWeight="bold"
                    fontSize={20}
                >

                    La Guardiana

                </Typography>

                <Typography
                    fontSize={13}
                    sx={{
                        opacity: .8
                    }}
                >

                    Sistema de Gestión

                </Typography>

            </Box>

            <List>

                {menu.map((item) => (

                    <ListItemButton

                        key={item.ruta}

                        component={Link}

                        to={item.ruta}

                        selected={location.pathname === item.ruta}

                        sx={{

                            mx: 2,

                            mb: 1,

                            borderRadius: 3,

                            color: "#fff",

                            "&.Mui-selected": {

                                background: "#14B8A6"

                            },

                            "&.Mui-selected:hover": {

                                background: "#14B8A6"

                            },

                            "&:hover": {

                                background: "rgba(255,255,255,.08)"

                            }

                        }}

                    >

                        <ListItemIcon
                            sx={{
                                color: "#fff"
                            }}
                        >

                            {item.icono}

                        </ListItemIcon>

                        <ListItemText
                            primary={item.texto}
                        />

                    </ListItemButton>

                ))}

            </List>

            <Box
                flexGrow={1}
            />

            <Box
                p={2}
            >

                <ListItemButton

                    sx={{

                        borderRadius: 3,

                        color: "#fff",

                        "&:hover": {

                            background: "rgba(255,255,255,.08)"

                        }

                    }}

                >

                    <ListItemIcon
                        sx={{
                            color: "#fff"
                        }}
                    >

                        <LogoutRoundedIcon />

                    </ListItemIcon>

                    <ListItemText
                        primary="Cerrar sesión"
                    />

                </ListItemButton>

            </Box>

        </Drawer>

    );

}

export default Sidebar;