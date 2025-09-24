import React from "react";
import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
} from "@mui/material";
import { motion } from "framer-motion";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";

// 👉 Place your resume file in public folder: /public/resume.pdf
const resumeFile = "/resume.pdf";

const Resume: React.FC = () => {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: 3,
                bgcolor: "background.default",
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                style={{ width: "100%", maxWidth: 900 }}
            >
                <Card
                    elevation={6}
                    sx={{ borderRadius: 3, overflow: "hidden", bgcolor: "background.paper" }}
                >
                    <CardContent>
                        <Typography
                            variant="h4"
                            align="center"
                            gutterBottom
                            fontWeight="bold"
                        >
                            My Resume
                        </Typography>
                        <Typography
                            variant="body1"
                            align="center"
                            color="text.secondary"
                            mb={3}
                        >
                            Here’s a quick look at my resume. You can view it online or download a copy.
                        </Typography>

                        {/* Resume Preview */}
                        <Box
                            sx={{
                                width: "100%",
                                height: { xs: "400px", sm: "600px" },
                                mb: 3,
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 2,
                                overflow: "hidden",
                            }}
                        >
                            <iframe
                                src={resumeFile}
                                width="100%"
                                height="100%"
                                style={{ border: "none" }}
                                title="Resume Preview"
                            />
                        </Box>

                        {/* Action Buttons */}
                        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    startIcon={<VisibilityIcon />}
                                    component="a"
                                    href={resumeFile}
                                    target="_blank"
                                >
                                    View Resume
                                </Button>
                            </motion.div>

                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="outlined"
                                    color="primary"
                                    startIcon={<DownloadIcon />}
                                    component="a"
                                    href={resumeFile}
                                    download="Mariselvam-Resume.pdf"
                                >
                                    Download Resume
                                </Button>
                            </motion.div>
                        </Box>
                    </CardContent>
                </Card>
            </motion.div>
        </Box>
    );
};

export default Resume;
