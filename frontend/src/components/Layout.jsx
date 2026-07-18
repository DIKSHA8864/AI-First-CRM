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
    IconButton,
    Menu,
    MenuItem
} from "@mui/material";

import {
    Dashboard,
    Chat,
    Logout
} from "@mui/icons-material";

import { useState } from "react";

const drawerWidth = 250;

export default function Layout() {

    const navigate = useNavigate();
    const location = useLocation();

    const user =
        JSON.parse(localStorage.getItem("user")) || {};

    const firstLetter =
        user?.name?.charAt(0).toUpperCase() || "U";

    const [anchorEl, setAnchorEl] = useState(null);

    const open = Boolean(anchorEl);

    const handleMenu = (event) => {

        setAnchorEl(event.currentTarget);

    };

    const handleClose = () => {

        setAnchorEl(null);

    };

    const logout = () => {

        localStorage.clear();

        navigate("/login");

    };

    const menu = [

        {
            text: "Dashboard",
            icon: <Dashboard />,
            path: "/"
        },

        {
            text: "Log Interaction",
            icon: <Chat />,
            path: "/log-interaction"
        }

    ];

    return (

        <Box sx={{ display: "flex" }}>

            <AppBar
                position="fixed"
                sx={{
                    ml: `${drawerWidth}px`,
                    width: `calc(100% - ${drawerWidth}px)`,
                    background:
                        "linear-gradient(90deg,#14B8A6,#0F766E)",
                    boxShadow: 3
                }}
            >

                <Toolbar>

                    <Box sx={{ flexGrow: 1 }}>

                        <Typography
                            variant="h6"
                            fontWeight="bold"
                        >
                            AI-First CRM
                        </Typography>

                        <Typography
                            variant="caption"
                        >
                            Healthcare Intelligence Dashboard
                        </Typography>

                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2
                        }}
                    >

                        <Box
                            sx={{
                                textAlign: "right"
                            }}
                        >

                            <Typography
                                fontWeight="bold"
                            >
                                {user.name}
                            </Typography>

                            <Typography
                                variant="caption"
                            >
                                {user.role || "Medical Representative"}
                            </Typography>

                        </Box>

                        <IconButton
                            onClick={handleMenu}
                        >

                            <Avatar
                                sx={{
                                    bgcolor: "white",
                                    color: "#0F766E",
                                    fontWeight: "bold"
                                }}
                            >
                                {firstLetter}
                            </Avatar>

                        </IconButton>

                    </Box>

                    <Menu
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                    >

                        <MenuItem
                            onClick={logout}
                        >

                            <Logout
                                sx={{ mr: 1 }}
                            />

                            Logout

                        </MenuItem>

                    </Menu>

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

                        border: 0

                    }

                }}
            >

                <Toolbar />

                <Box
                    sx={{
                        p: 3,
                        textAlign: "center"
                    }}
                >

                    <Typography
                        variant="h4"
                    >
                        🩺
                    </Typography>

                    <Typography
                        variant="h5"
                        fontWeight="bold"
                    >
                        AI-First CRM
                    </Typography>

                    <Typography
                        variant="body2"
                        color="#d1fae5"
                    >
                        Healthcare Intelligence
                    </Typography>

                </Box>

                <List>

                    {menu.map((item) => (

                        <ListItemButton

                            key={item.text}

                            selected={
                                location.pathname === item.path
                            }

                            onClick={() =>
                                navigate(item.path)
                            }

                            sx={{

                                mx: 2,

                                mb: 1,

                                borderRadius: 3,

                                "&.Mui-selected": {

                                    bgcolor: "#14B8A6"

                                }

                            }}

                        >

                            <ListItemIcon
                                sx={{
                                    color: "white"
                                }}
                            >

                                {item.icon}

                            </ListItemIcon>

                            <ListItemText
                                primary={item.text}
                            />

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
                    minHeight: "100vh"
                }}
            >

                <Outlet />

            </Box>

        </Box>

    );

}