import React, { useState } from "react";
import {
    Box,
    Button,
    Container,
    TextField,
    Typography,
    useTheme,
    useMediaQuery,
} from "@mui/material";
import { motion } from "framer-motion";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        setFormData({ name: "", email: "", subject: "", message: "" });
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: "easeInOut" },
        },
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "#1a1a1a",
                color: "white",
                py: 12,
                display: "flex",
                alignItems: "center",
            }}
        >
            <Container maxWidth="lg">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                >
                    {/* Heading */}
                    <motion.div variants={itemVariants}>
                        <Typography
                            variant="h2"
                            align="center"
                            fontWeight="bold"
                            gutterBottom
                        >
                            Contact
                        </Typography>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <Typography
                            variant="body1"
                            align="center"
                            color="rgba(255, 255, 255, 0.7)"
                            sx={{ mb: 8, maxWidth: "700px", mx: "auto" }}
                        >
                            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
                            consectetur velit. Sed ut perspiciatis unde omnis iste natus
                            error sit voluptatem accusantium doloremque laudantium totam rem
                            aperiam.
                        </Typography>
                    </motion.div>

                    {/* Responsive Flex Container */}
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: isMobile ? "column" : "row",
                            gap: isMobile ? 5 : 8,
                        }}
                    >
                        {/* Left Side - Contact Info */}
                        <motion.div variants={itemVariants} style={{ flex: 1 }}>
                            <Box
                                sx={{
                                    bgcolor: "#2c2c2c",
                                    p: 4,
                                    borderRadius: 2,
                                    height: "100%",
                                }}
                            >
                                <Typography variant="h4" fontWeight="bold" gutterBottom>
                                    Contact Info
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="rgba(255, 255, 255, 0.7)"
                                    sx={{ mb: 4 }}
                                >
                                    Praesent sapien massa, convallis a pellentesque nec,
                                    egestas non nisi. Vestibulum ante ipsum primis.
                                </Typography>

                                {/* Location */}
                                <Box sx={{ display: "flex", alignItems: "flex-start", mb: 3 }}>
                                    <LocationOnIcon sx={{ mr: 2, mt: 0.5, color: "#00aaff" }} />
                                    <Box>
                                        <Typography variant="h6">Our Location</Typography>
                                        <Typography
                                            variant="body2"
                                            color="rgba(255, 255, 255, 0.7)"
                                        >
                                            A108 Adam Street, New York, NY 535022
                                        </Typography>
                                    </Box>
                                </Box>

                                {/* Phone */}
                                <Box sx={{ display: "flex", alignItems: "flex-start", mb: 3 }}>
                                    <PhoneIcon sx={{ mr: 2, mt: 0.5, color: "#00aaff" }} />
                                    <Box>
                                        <Typography variant="h6">Phone Number</Typography>
                                        <Typography
                                            variant="body2"
                                            color="rgba(255, 255, 255, 0.7)"
                                        >
                                            +1 5589 55488 55
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="rgba(255, 255, 255, 0.7)"
                                        >
                                            +1 6678 254445 41
                                        </Typography>
                                    </Box>
                                </Box>

                                {/* Email */}
                                <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                                    <EmailIcon sx={{ mr: 2, mt: 0.5, color: "#00aaff" }} />
                                    <Box>
                                        <Typography variant="h6">Email Address</Typography>
                                        <Typography
                                            variant="body2"
                                            color="rgba(255, 255, 255, 0.7)"
                                        >
                                            info@example.com
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="rgba(255, 255, 255, 0.7)"
                                        >
                                            contact@example.com
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </motion.div>

                        {/* Right Side - Contact Form */}
                        <motion.div variants={itemVariants} style={{ flex: 2 }}>
                            <Box
                                sx={{
                                    bgcolor: "#2c2c2c",
                                    p: 4,
                                    borderRadius: 2,
                                    height: "100%",
                                }}
                            >
                                <Typography variant="h4" fontWeight="bold" gutterBottom>
                                    Get In Touch
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="rgba(255, 255, 255, 0.7)"
                                    sx={{ mb: 4 }}
                                >
                                    Praesent sapien massa, convallis a pellentesque nec,
                                    egestas non nisi. Vestibulum ante ipsum primis.
                                </Typography>
                                <form onSubmit={handleSubmit}>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            flexDirection: isMobile ? "column" : "row",
                                            gap: 2,
                                            mb: 2,
                                        }}
                                    >
                                        <TextField
                                            fullWidth
                                            label="Your Name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            variant="filled"
                                            InputLabelProps={{
                                                style: { color: "rgba(255, 255, 255, 0.7)" },
                                            }}
                                            sx={{ bgcolor: "#3d3d3d", borderRadius: 1 }}
                                        />
                                        <TextField
                                            fullWidth
                                            label="Your Email"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            variant="filled"
                                            InputLabelProps={{
                                                style: { color: "rgba(255, 255, 255, 0.7)" },
                                            }}
                                            sx={{ bgcolor: "#3d3d3d", borderRadius: 1 }}
                                        />
                                    </Box>
                                    <Box sx={{ mb: 2 }}>
                                        <TextField
                                            fullWidth
                                            label="Subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            variant="filled"
                                            InputLabelProps={{
                                                style: { color: "rgba(255, 255, 255, 0.7)" },
                                            }}
                                            sx={{ bgcolor: "#3d3d3d", borderRadius: 1 }}
                                        />
                                    </Box>
                                    <Box sx={{ mb: 2 }}>
                                        <TextField
                                            fullWidth
                                            multiline
                                            minRows={5}
                                            label="Message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            variant="filled"
                                            InputLabelProps={{
                                                style: { color: "rgba(255, 255, 255, 0.7)" },
                                            }}
                                            sx={{ bgcolor: "#3d3d3d", borderRadius: 1 }}
                                        />
                                    </Box>
                                    <Box textAlign="center">
                                        <motion.div
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <Button
                                                type="submit"
                                                variant="contained"
                                                size="large"
                                                sx={{
                                                    bgcolor: "#00aaff",
                                                    "&:hover": { bgcolor: "#0088cc" },
                                                    borderRadius: 50,
                                                    px: 5,
                                                    py: 1.5,
                                                    textTransform: "none",
                                                    fontSize: "1rem",
                                                    fontWeight: "bold",
                                                    mt: 2,
                                                }}
                                            >
                                                Send Message
                                            </Button>
                                        </motion.div>
                                    </Box>
                                </form>
                            </Box>
                        </motion.div>
                    </Box>
                </motion.div>
            </Container>
        </Box>
    );
};

export default Contact;
