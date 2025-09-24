import React from "react";
import {
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    CardMedia,
    Grid,
    Typography,
} from "@mui/material";
import { motion } from "framer-motion";
import LaunchIcon from "@mui/icons-material/Launch";
import GitHubIcon from "@mui/icons-material/GitHub";

// Sample projects data (replace with your own later)
const projects = [
    {
        title: "Restaurant Management System",
        description:
            "A full-stack POS & staff management system with shift tracking, order management, and sales reports.",
        tech: "React, Redux, Node.js, MongoDB",
        image: "https://source.unsplash.com/600x400/?restaurant,technology",
        demoLink: "#",
        githubLink: "#",
    },
    {
        title: "JWT Auth Web App",
        description:
            "Role-based authentication system with JWT, Google login, and protected routes.",
        tech: "React, Node.js, Express, MongoDB",
        image: "https://source.unsplash.com/600x400/?security,code",
        demoLink: "#",
        githubLink: "#",
    },
    {
        title: "Campaign Dashboard",
        description:
            "Email campaign analytics dashboard with live stats, charts, and user engagement tracking.",
        tech: "React, MUI, Recharts, Node.js",
        image: "https://source.unsplash.com/600x400/?dashboard,data",
        demoLink: "#",
        githubLink: "#",
    },
];

const Projects: React.FC = () => {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "background.default",
                py: 8,
                px: { xs: 2, sm: 4, md: 8 },
            }}
            id="projects"
        >
            <Typography
                variant="h4"
                align="center"
                fontWeight="bold"
                gutterBottom
                sx={{ mb: 2 }}
            >
                My Projects
            </Typography>
            <Typography
                variant="body1"
                align="center"
                color="text.secondary"
                sx={{ mb: 6 }}
            >
                A showcase of my recent work — blending creativity with functionality.
            </Typography>

            <Grid container spacing={4} justifyContent="center">
                {projects.map((project, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            whileHover={{ scale: 1.03 }}
                        >
                            <Card
                                elevation={5}
                                sx={{
                                    borderRadius: 3,
                                    height: "100%",
                                    display: "flex",
                                    flexDirection: "column",
                                }}
                            >
                                <CardMedia
                                    component="img"
                                    height="200"
                                    image={project.image}
                                    alt={project.title}
                                />
                                <CardContent sx={{ flexGrow: 1 }}>
                                    <Typography
                                        variant="h6"
                                        gutterBottom
                                        fontWeight="bold"
                                        color="primary"
                                    >
                                        {project.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" mb={1.5}>
                                        {project.description}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        <b>Tech:</b> {project.tech}
                                    </Typography>
                                </CardContent>
                                <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2 }}>
                                    <Button
                                        size="small"
                                        startIcon={<LaunchIcon />}
                                        href={project.demoLink}
                                        target="_blank"
                                    >
                                        Live Demo
                                    </Button>
                                    <Button
                                        size="small"
                                        startIcon={<GitHubIcon />}
                                        href={project.githubLink}
                                        target="_blank"
                                    >
                                        GitHub
                                    </Button>
                                </CardActions>
                            </Card>
                        </motion.div>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default Projects;
