import { createTheme } from "@mui/material/styles";

const theme = createTheme({

    palette: {

        primary: {

            main: "#0F766E"

        },

        secondary: {

            main: "#14B8A6"

        },

        background: {

            default: "#F8FAFC"

        }

    },

    shape: {

        borderRadius: 16

    },

    typography: {

        fontFamily: "Poppins, Roboto, sans-serif",

        h3: {

            fontWeight: 700

        },

        h4: {

            fontWeight: 700

        },

        h5: {

            fontWeight: 700

        }

    },

    components: {

        MuiButton: {

            styleOverrides: {

                root: {

                    borderRadius: 12,

                    textTransform: "none",

                    fontWeight: 600,

                    padding: "10px 20px"

                }

            }

        },

        MuiCard: {

            styleOverrides: {

                root: {

                    borderRadius: 20

                }

            }

        },

        MuiPaper: {

            styleOverrides: {

                root: {

                    borderRadius: 20

                }

            }

        },

        MuiTextField: {

            defaultProps: {

                variant: "outlined"

            }

        },

        MuiDataGrid: {

            styleOverrides: {

                root: {

                    border: "none",

                    backgroundColor: "#FFFFFF"

                },

                columnHeaders: {

                    backgroundColor: "#0F766E",

                    color: "#FFFFFF",

                    fontSize: 15,

                    fontWeight: 700

                },

                cell: {

                    borderBottom: "1px solid #F1F5F9"

                },

                row: {

                    "&:hover": {

                        backgroundColor: "#F8FAFC"

                    }

                }

            }

        },

        MuiChip: {

            styleOverrides: {

                root: {

                    borderRadius: 12,

                    fontWeight: 600

                }

            }

        },

    }

});

export default theme;