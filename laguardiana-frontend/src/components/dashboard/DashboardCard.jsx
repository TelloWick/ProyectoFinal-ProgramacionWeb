import {
    Card,
    CardContent,
    Typography,
    Box
} from "@mui/material";

function DashboardCard({
    titulo,
    valor,
    icono,
    color
}) {

    return (

        <Card
            elevation={0}
            sx={{
                borderRadius: 5,
                border: "1px solid #E5E7EB",
                height: 120,

                transition: ".30s",

                "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 15px 35px rgba(15,118,110,.15)"
                }
            }}
        >

            <CardContent
                sx={{
                    height: "100%",
                    px: 3,
                    py: 2.5,
                    "&:last-child": {
                        pb: 2.5
                    }
                }}
            >

                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    height="100%"
                >

                    <Box>

                        <Typography
                            sx={{
                                fontSize: 14,
                                fontWeight: 600,
                                color: "#64748B"
                            }}
                        >
                            {titulo}
                        </Typography>

                        <Typography
                            sx={{
                                mt: 1,
                                fontSize: 42,
                                fontWeight: 700,
                                color: "#0F172A"
                            }}
                        >
                            {valor}
                        </Typography>

                    </Box>

                    <Box
                        sx={{
                            width: 62,
                            height: 62,
                            borderRadius: "50%",
                            bgcolor: color,

                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",

                            boxShadow: `0 10px 30px ${color}55`
                        }}
                    >

                        {icono}

                    </Box>

                </Box>

            </CardContent>

        </Card>

    );

}

export default DashboardCard;