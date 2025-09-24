import React, { useState } from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    IconButton,
    Button,
    Box,
    Drawer,
    List,
    ListItem,
    ListItemText,
    useTheme,
    useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import { Link, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const theme = useTheme();
    const navigate = useNavigate();

    // Breakpoints
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
    const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleNavigation = (path: string) => {
        navigate(path);
        setMobileOpen(false); // Close drawer after navigation
    };

    // Define navigation items with their paths
    const navItems = [
        { label: "Home", path: "/" },
        { label: "About", path: "/about" },
        { label: "Services", path: "/service" },
        { label: "Projects", path: "/projects" },
        { label: "Resume", path: "/resume" },
        { label: "Contact", path: "/contact" },
    ];

    const drawer = (
        <Box sx={{ width: 250 }} role="presentation">
            <List>
                {navItems.map((item) => (
                    <ListItem
                        button
                        key={item.label}
                        onClick={() => handleNavigation(item.path)}
                    >
                        <ListItemText primary={item.label} />
                    </ListItem>
                ))}
                {/* Socials inside drawer for mobile/tablet */}
                <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                    <IconButton>
                        <TwitterIcon />
                    </IconButton>
                    <IconButton>
                        <FacebookIcon />
                    </IconButton>
                    <IconButton>
                        <InstagramIcon />
                    </IconButton>
                    <IconButton>
                        <LinkedInIcon />
                    </IconButton>
                </Box>
            </List>
        </Box>
    );

    return (
        <>
            <AppBar position="sticky" sx={{ backgroundColor: "#0f172a" }}>
                <Toolbar sx={{ justifyContent: "space-between" }}>
                    {/* Logo - Make it clickable */}
                    <Typography
                        variant="h6"
                        sx={{ fontWeight: "bold", cursor: "pointer" }}
                        onClick={() => navigate("/")}
                    >
                        MyPortfolio
                    </Typography>

                    {/* Desktop Nav */}
                    {isDesktop && (
                        <Box sx={{ display: "flex", gap: 2 }}>
                            {navItems.map((item) => (
                                <Button
                                    key={item.label}
                                    color="inherit"
                                    endIcon={item.label === "Dropdown" ? <ArrowDropDownIcon /> : null}
                                    onClick={() => handleNavigation(item.path)}
                                    sx={{ textTransform: 'none' }}
                                >
                                    {item.label}
                                </Button>
                            ))}
                        </Box>
                    )}

                    {/* Tablet Nav (show fewer items) */}
                    {isTablet && (
                        <Box sx={{ display: "flex", gap: 2 }}>
                            {navItems.slice(0, 4).map((item) => (
                                <Button
                                    key={item.label}
                                    color="inherit"
                                    endIcon={item.label === "Dropdown" ? <ArrowDropDownIcon /> : null}
                                    onClick={() => handleNavigation(item.path)}
                                    sx={{ textTransform: 'none' }}
                                >
                                    {item.label}
                                </Button>
                            ))}
                        </Box>
                    )}

                    {/* Social Icons for Desktop only */}
                    {isDesktop && (
                        <Box sx={{ display: "flex", gap: 1 }}>
                            <IconButton color="inherit">
                                <TwitterIcon />
                            </IconButton>
                            <IconButton color="inherit">
                                <FacebookIcon />
                            </IconButton>
                            <IconButton color="inherit">
                                <InstagramIcon />
                            </IconButton>
                            <IconButton color="inherit">
                                <LinkedInIcon />
                            </IconButton>
                        </Box>
                    )}

                    {/* Mobile/Tablet Menu Button */}
                    {(isMobile || isTablet) && (
                        <IconButton
                            edge="end"
                            color="inherit"
                            onClick={handleDrawerToggle}
                        >
                            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
                        </IconButton>
                    )}
                </Toolbar>
            </AppBar>

            {/* Drawer for Mobile + Tablet */}
            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                sx={{ display: { md: "none" } }}
            >
                {drawer}
            </Drawer>
        </>
    );
};

export default Navbar;