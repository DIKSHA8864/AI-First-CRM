import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Avatar,
} from "@mui/material";

import {
    Dashboard,
    Chat,
} from "@mui/icons-material";

const drawerWidth = 240;

export default function Layout() {

    const navigate = useNavigate();
    const location = useLocation();

    const menu = [
        {
            text: "Dashboard",
            icon: <Dashboard />,
            path: "/",
        },
        {
            text: "Log Interaction",
            icon: <Chat />,
            path: "/log-interaction",
        },
    ];

    return (
        <Box sx={{ display: "flex", bgcolor: "#F5F7FA" }}>

            <AppBar
                position="fixed"
                sx={{
                    ml: `${drawerWidth}px`,
                    width: `calc(100% - ${drawerWidth}px)`,
                    background:
                        "linear-gradient(90deg,#14B8A6,#0F766E)",
                    boxShadow: "none",
                }}
            >
                <Toolbar>

                    <Typography
                        variant="h6"
                        sx={{
                            flexGrow: 1,
                            fontWeight: 700,
                        }}
                    >
                        AI-First CRM
                    </Typography>

                    <Avatar
                        sx={{
                            bgcolor: "#ffffff",
                            color: "#0F766E",
                            fontWeight: "bold",
                        }}
                    >
                        D
                    </Avatar>

                </Toolbar>
            </AppBar>

            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    "& .MuiDrawer-paper": {
                        width: drawerWidth,
                        bgcolor: "#0F766E",
                        color: "white",
                        border: 0,
                    },
                }}
            >

                <Toolbar />

                <Typography
                    variant="h5"
                    align="center"
                    sx={{
                        mt: 2,
                        mb: 2,
                        fontWeight: "bold",
                    }}
                >
                    🩺 CRM
                </Typography>

                <List>

                    {menu.map((item) => (

                        <ListItemButton
                            key={item.text}
                            selected={location.pathname === item.path}
                            onClick={() => navigate(item.path)}
                            sx={{
                                mx: 2,
                                mb: 1,
                                borderRadius: 3,
                                "&.Mui-selected": {
                                    bgcolor: "#14B8A6",
                                },
                            }}
                        >

                            <ListItemIcon sx={{ color: "white" }}>
                                {item.icon}
                            </ListItemIcon>

                            <ListItemText primary={item.text} />

                        </ListItemButton>

                    ))}

                </List>

            </Drawer>

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 4,
                    mt: 8,
                    bgcolor: "#F4F7FA",
                    minHeight: "100vh",
                }}
            >
                <Outlet />
            </Box>

        </Box>
    );
}