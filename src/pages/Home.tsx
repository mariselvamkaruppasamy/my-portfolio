import React from "react";
import { Typography, Box, Grid, Button, IconButton, Container } from "@mui/material";
import { styled, keyframes } from "@mui/system";
import { TypeAnimation } from "react-type-animation";
import profilePic from '../assets/anime.jpg'; // Make sure this path is correct

// Import required icons
import {
    GitHub,
    Twitter,
    LinkedIn,
    Palette,
    Code,
    Lightbulb,
} from "@mui/icons-material";
// Use a different icon as a stand-in for Dribbble
import SportsBasketballIcon from '@mui/icons-material/SportsBasketball';

// Keyframe animation for the floating effect on skill icons
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
`;

// Main styled container for the entire hero section
const StyledBox = styled(Box)({
    backgroundColor: "#0a192f",
    color: "#ccd6f6",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
    overflow: "hidden", // Prevents skill icons from causing horizontal scroll on mobile
});

// Styled component for the floating skill icons
const SkillIcon = styled(Box)(({ theme }) => ({
    backgroundColor: "rgba(10, 25, 47, 0.8)",
    backdropFilter: "blur(5px)",
    color: "#ccd6f6",
    padding: theme.spacing(1.5, 2.5),
    borderRadius: "16px",
    display: "inline-flex",
    alignItems: "center",
    gap: theme.spacing(1),
    position: "absolute",
    animation: `${float} 4s ease-in-out infinite`,
    zIndex: 2,
    border: "1px solid #00bfff",
}));

const Home: React.FC = () => {
    return (
        <StyledBox>
            <Container maxWidth="lg">
                {/* --- MAIN FLEXBOX CONTAINER --- */}
                {/* This Box replaces the Grid container. It handles the responsive direction and alignment. */}
                <Box sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column-reverse', md: 'row' }, // Stacks image on top on mobile
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: { xs: 6, md: 8, lg: 12 },
                }}>

                    {/* --- 1. TEXT CONTENT BOX (Takes 50% width on desktop) --- */}
                    <Box sx={{
                        width: { xs: '100%', md: '50%' },
                        textAlign: { xs: 'center', md: 'left' }
                    }}>
                        <Typography variant="h1" component="h1" sx={{
                            color: '#ccd6f6',
                            fontWeight: 300,
                            fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem', lg: '3.5rem' },
                        }}>
                            Hello, I'm{' '}
                            <span style={{ color: '#00bfff', fontWeight: 'bold' }}>
                                Mariselvam
                            </span>
                        </Typography>

                        <Typography variant="h4" component="h2" sx={{
                            my: 2,
                            color: '#8892b0',
                            minHeight: '60px',
                            fontSize: { xs: '1.25rem', md: '1.75rem' },
                        }}>
                            <TypeAnimation
                                sequence={[
                                    "Creative UI/UX Designer", 2000,
                                    "Full Stack Developer", 2000,
                                    "Freelancer", 2000,
                                ]}
                                wrapper="span"
                                speed={50}
                                repeat={Infinity}
                            />
                        </Typography>

                        <Typography variant="body1" sx={{ my: 4, color: '#8892b0', fontSize: '1.1rem' }}>
                            A passionate developer and designer creating modern and responsive
                            web applications.
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 5, flexWrap: 'wrap', justifyContent: { xs: 'center', md: 'flex-start' } }}>
                            <Button
                                variant="contained"
                                size="large"
                                sx={{
                                    backgroundColor: "#00bfff", borderRadius: '12px', textTransform: 'none',
                                    fontWeight: 'bold', padding: '12px 30px', fontSize: '1rem',
                                    '&:hover': { backgroundColor: '#00aeee' }
                                }}
                            >
                                View My Work
                            </Button>
                            <Button
                                variant="outlined"
                                size="large"
                                sx={{
                                    color: "#00bfff", borderColor: "#00bfff", borderRadius: '12px',
                                    textTransform: 'none', fontWeight: 'bold', padding: '12px 30px',
                                    fontSize: '1rem', '&:hover': { backgroundColor: "rgba(0, 191, 255, 0.1)" }
                                }}
                            >
                                Get In Touch
                            </Button>
                        </Box>

                        <Box sx={{ mt: 5 }}>
                            <IconButton sx={{ color: "#8892b0", '&:hover': { color: "#00bfff" } }}><Twitter /></IconButton>
                            <IconButton sx={{ color: "#8892b0", '&:hover': { color: "#00bfff" } }}><LinkedIn /></IconButton>
                            <IconButton sx={{ color: "#8892b0", '&:hover': { color: "#00bfff" } }}><GitHub /></IconButton>
                            <IconButton sx={{ color: "#8892b0", '&:hover': { color: "#00bfff" } }}><SportsBasketballIcon /></IconButton>
                        </Box>
                    </Box>

                    {/* --- 2. IMAGE BOX (Takes 50% width on desktop) --- */}
                    <Box sx={{
                        width: { xs: '100%', md: '50%' },
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}>
                        <Box sx={{ position: 'relative', width: '100%', maxWidth: '600px', margin: 'auto' }}>
                            <Box
                                component="img"
                                src={profilePic}
                                alt="Profile"
                                sx={{ width: "100%", height: "400px", borderRadius: "24px", zIndex: 1 }}
                            />
                            <SkillIcon sx={{ top: "10%", right: { xs: 0, sm: "-5%" } }}>
                                <Lightbulb sx={{ color: "#ffffff" }} />
                                <Typography variant="body2" sx={{ fontFamily: 'cursive', fontWeight: '600' }}>Ideas</Typography>
                            </SkillIcon>
                            <SkillIcon sx={{ bottom: "35%", left: { xs: 0, sm: "-10%" }, animationDelay: "1.3s" }}>
                                <Code sx={{ color: "#ffffff" }} />
                                <Typography variant="body2" sx={{ fontFamily: 'cursive', fontWeight: '600' }}>Code</Typography>
                            </SkillIcon>
                            <SkillIcon sx={{ bottom: "15%", right: { xs: 0, sm: "-5%" }, animationDelay: "2.6s" }}>
                                <Palette sx={{ color: "#ffffff" }} />
                                <Typography variant="body2" sx={{ fontFamily: 'cursive', fontWeight: '600' }}>Design</Typography>
                            </SkillIcon>
                        </Box>
                    </Box>

                </Box>
            </Container>
        </StyledBox>
    );
};

export default Home;