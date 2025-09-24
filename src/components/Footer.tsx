import React from "react";
import { Box, Typography, IconButton, Link } from "@mui/material";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const Footer: React.FC = () => {
    return (
        <Box
            component="footer"
            sx={{
                backgroundColor: "#0f172a",
                color: "white",
                py: 4,
                px: 2,
                textAlign: "center",
            }}
        >
            {/* Copyright */}
            <Typography variant="body2" sx={{ mb: 2 }}>
                © Copyright <strong>FolioOne</strong> All Rights Reserved
            </Typography>

            {/* Social Icons */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 2,
                    mb: 2,
                }}
            >
                <IconButton
                    sx={{
                        border: "1px solid gray",
                        color: "white",
                        "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
                    }}
                >
                    <TwitterIcon />
                </IconButton>
                <IconButton
                    sx={{
                        border: "1px solid gray",
                        color: "white",
                        "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
                    }}
                >
                    <FacebookIcon />
                </IconButton>
                <IconButton
                    sx={{
                        border: "1px solid gray",
                        color: "white",
                        "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
                    }}
                >
                    <InstagramIcon />
                </IconButton>
                <IconButton
                    sx={{
                        border: "1px solid gray",
                        color: "white",
                        "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
                    }}
                >
                    <LinkedInIcon />
                </IconButton>
            </Box>

            {/* Designed by */}
            <Typography variant="body2">
                Designed by{" "}
                <Link
                    href="https://bootstrapmade.com/"
                    target="_blank"
                    rel="noopener"
                    sx={{ color: "#00bcd4", textDecoration: "none" }}
                >
                    BootstrapMade
                </Link>
            </Typography>
        </Box>
    );
};

export default Footer;