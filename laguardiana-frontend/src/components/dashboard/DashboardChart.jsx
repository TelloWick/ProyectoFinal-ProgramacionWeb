import {
    Card,
    CardContent,
    Typography,
    Box,
    Divider,
    LinearProgress
} from "@mui/material";

import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer
} from "recharts";

function DashboardChart({ dashboard }) {

    const disponibles = dashboard.cabaniasDisponibles;
    const ocupadas = dashboard.cabaniasOcupadas;

    const total = disponibles + ocupadas;

    const porcentajeDisponibles =
        total === 0 ? 0 : Math.round((disponibles * 100) / total);

    const porcentajeOcupadas =
        total === 0 ? 0 : Math.round((ocupadas * 100) / total);

    const data = [
        {
            name: "Disponibles",
            value: disponibles
        },
        {
            name: "Ocupadas",
            value: ocupadas
        }
    ];

    const COLORS = [
        "#22C55E",
        "#EF4444"
    ];

    return (

        <Card
            elevation={0}
            sx={{
                borderRadius: 5,
                border: "1px solid #E5E7EB",
                height: "100%"
            }}
        >

            <CardContent sx={{ p: 4 }}>

                <Typography
                    variant="h5"
                    fontWeight={700}
                >
                    Estado de las Cabañas
                </Typography>

                <Typography
                    sx={{
                        color: "#64748B",
                        mt: .5,
                        mb: 3
                    }}
                >
                    Distribución actual de disponibilidad.
                </Typography>

                <ResponsiveContainer
                    width="100%"
                    height={260}
                >

                    <PieChart>

                        <Pie
                            data={data}
                            innerRadius={70}
                            outerRadius={95}
                            paddingAngle={4}
                            dataKey="value"
                        >

                            {
                                data.map((item, index) => (

                                    <Cell
                                        key={index}
                                        fill={COLORS[index]}
                                    />

                                ))
                            }

                        </Pie>

                    </PieChart>

                </ResponsiveContainer>

                <Divider sx={{ my: 3 }} />

                <Box mb={2}>

                    <Box
                        display="flex"
                        justifyContent="space-between"
                        mb={1}
                    >

                        <Typography
                            fontWeight={600}
                        >
                            🟢 Disponibles
                        </Typography>

                        <Typography
                            fontWeight={700}
                        >
                            {porcentajeDisponibles}%
                        </Typography>

                    </Box>

                    <LinearProgress
                        variant="determinate"
                        value={porcentajeDisponibles}
                        sx={{
                            height: 10,
                            borderRadius: 10,
                            bgcolor: "#E5E7EB",

                            "& .MuiLinearProgress-bar": {
                                bgcolor: "#22C55E"
                            }
                        }}
                    />

                </Box>

                <Box>

                    <Box
                        display="flex"
                        justifyContent="space-between"
                        mb={1}
                    >

                        <Typography
                            fontWeight={600}
                        >
                            🔴 Ocupadas
                        </Typography>

                        <Typography
                            fontWeight={700}
                        >
                            {porcentajeOcupadas}%
                        </Typography>

                    </Box>

                    <LinearProgress
                        variant="determinate"
                        value={porcentajeOcupadas}
                        sx={{
                            height: 10,
                            borderRadius: 10,
                            bgcolor: "#E5E7EB",

                            "& .MuiLinearProgress-bar": {
                                bgcolor: "#EF4444"
                            }
                        }}
                    />

                </Box>

            </CardContent>

        </Card>

    );

}

export default DashboardChart;