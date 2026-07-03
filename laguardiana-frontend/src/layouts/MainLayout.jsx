import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";

function MainLayout() {

    return (

        <>

            <Navbar />

            <Sidebar />

            <Box
                component="main"
                sx={{
                    ml: "260px",
                    pt: "88px",
                    px: 3,
                    pb: 3,
                    minHeight: "100vh",
                    backgroundColor: "#F8FAFC"
                }}
            >

                <Outlet />

            </Box>

        </>

    );

}

export default MainLayout;