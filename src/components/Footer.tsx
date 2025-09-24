import React from "react";
import { Box, Typography } from "@mui/material";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { motion } from "framer-motion";

const socialLinks = [
    { icon: <TwitterIcon fontSize="medium" />, href: "https://twitter.com" },
    { icon: <FacebookIcon fontSize="medium" />, href: "https://facebook.com" },
    { icon: <InstagramIcon fontSize="medium" />, href: "https://instagram.com" },
    { icon: <LinkedInIcon fontSize="medium" />, href: "https://linkedin.com" },
];

const circleVariants = {
    hidden: { strokeDasharray: "0 283" }, // 0% drawn
    visible: {
        strokeDasharray: "283 283", // full circle (100%)
        transition: { duration: 1.3, ease: "easeInOut" },
    },
};

const Footer: React.FC = () => {
    return (
        <Box
            component="footer"
            sx={{
                backgroundColor: "#0f172a",
                color: "white",
                py: 6,
                px: 2,
                textAlign: "center",
            }}
        >
            {/* Name */}
            <Typography
                variant="h3"
                sx={{
                    mb: 2,
                    fontWeight: "bold",
                    fontSize: { xs: "1.8rem", md: "2.5rem" },
                }}
            >
                MARISELVAM K
            </Typography>

            {/* Tagline */}
            <Typography
                variant="body1"
                sx={{
                    mb: 4,
                    maxWidth: "700px",
                    mx: "auto",
                    fontSize: { xs: "0.9rem", md: "1.1rem" },
                    color: "rgba(255,255,255,0.7)",
                }}
            >
                <strong>
                    Et aut eum quis fuga eos sunt ipsa nihil. Labore corporis magni eligendi
                    fuga maxime saepe commodi placeat.
                </strong>
            </Typography>

            {/* Social Icons */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 3,
                    flexWrap: "wrap",
                }}
            >
                {socialLinks.map((social, i) => (
                    <motion.a
                        key={i}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: "none" }}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <Box
                            sx={{
                                position: "relative",
                                width: 60,
                                height: 60,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                borderRadius: "50%",
                                cursor: "pointer",
                                color: "white",
                            }}
                        >
                            {/* Border Animation with SVG */}
                            <motion.svg
                                width="60"
                                height="60"
                                viewBox="0 0 100 100"
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    transform: "rotate(-90deg)", // start at top
                                }}
                            >
                                <motion.circle
                                    cx="50"
                                    cy="50"
                                    r="45"
                                    fill="transparent"
                                    stroke="aqua"
                                    strokeWidth="6"
                                    strokeLinecap="round"
                                    variants={circleVariants}
                                    initial="hidden"
                                    whileHover="visible"
                                />
                            </motion.svg>

                            {social.icon}
                        </Box>
                    </motion.a>
                ))}
            </Box>
        </Box>
    );
};

export default Footer;
