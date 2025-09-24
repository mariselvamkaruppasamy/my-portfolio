// src/About.tsx
import React from 'react';
import {
    Container,
    Box,
    Typography,
    Grid,
    Button,
    Avatar,
    Card,
    CardContent,
    Stack,
    LinearProgress,
    Chip,
    Divider,
} from '@mui/material';

// Import icons
import CodeIcon from '@mui/icons-material/Code';
import BrushIcon from '@mui/icons-material/Brush';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import DownloadIcon from '@mui/icons-material/Download';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

import myImage from '../assets/anime.jpg';

// Data for sections - easy to update
const services = [
    { icon: <BrushIcon sx={{ fontSize: 40 }} />, title: 'UI/UX', description: 'Vivamus sagittis lacus molestie placerat.' },
    { icon: <CodeIcon sx={{ fontSize: 40 }} />, title: 'React.js', description: 'Maecenas pharetra magna sit amet risus.' },
    { icon: <PhoneIphoneIcon sx={{ fontSize: 40 }} />, title: 'Mobile-first', description: 'Donec id elit non mi porta gravida.' },
    { icon: <CameraAltIcon sx={{ fontSize: 40 }} />, title: 'Photography', description: 'Aliquam euismod nunc at auge cursus.' },
];

const timeline = [
    { year: '2018 - 2022', title: 'BE - Mechanical Engineering', description: 'Quisque euismod turpis ut sapien luctus bibendum.' },
    { year: '2023 - 2024', title: 'Technical IT Recruiter', description: 'Mauris non arcu non urna convallis vulputate.' },
    { year: '2024', title: 'Full Stack Development Course', description: 'Nunc sed nibh et libero fermentum posuere ..cubcu.' },
    { year: '2025', title: 'Full Stack Developer - MERN', description: 'Proin commodo massa sit amet urna pretium.' },
];

const interests = ['Minimalism', 'Lo-fi Beats', 'City Walks', 'Sketching'];

const skills = [
    { name: 'HTML', value: 95 },
    { name: 'Java', value: 95 },
    { name: 'Java', value: 95 },
    { name: 'Java', value: 95 },
    { name: 'Java', value: 95 },
    { name: 'Java', value: 95 },
    { name: 'Java', value: 95 },
    { name: 'Java', value: 95 },
    { name: 'CSS', value: 90 },
    { name: 'JavaScript', value: 85 },
    { name: 'Photoshop', value: 55 },
];

const metrics = [
    { value: '185+', label: 'Nemo enim ipsam' },
    { value: '32K', label: 'Voluptatem sequi' },
    { value: '128+', label: 'Dolor sit consectetur' },
];

const testimonial = {
    quote: "“Export tempor illum tamen malis malis erae quae irure esse labore quem cillum quid cillum eram malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.”",
    author: 'Sara Wilsson',
    title: 'Designer',
    avatar: 'https://i.pravatar.cc/150?img=1'
};

const About: React.FC = () => {
    return (
        <Container maxWidth="lg" sx={{ py: 6 }}>
            {/* Section: Main Title */}
            <Box textAlign="center" mb={10}>
                <Typography variant="h2" component="h1">About Me</Typography>
                <Typography variant="subtitle1" sx={{ maxWidth: '600px', mx: 'auto' }}>
                    Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem.
                </Typography>
            </Box>

            {/* Section: Introduction */}
            <Grid container spacing={6} alignItems="center" mb={12}>
                <Grid item lg={7} md={6}>
                    <Typography variant="overline" color="primary.main">HELLO THERE</Typography>
                    <Typography variant="h3" component="h2" gutterBottom>
                        Hi, I’m Mariselvam K - a calm-minded creative developer crafting serene digital journeys
                    </Typography>
                    <Typography variant="body1" mb={3}>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus. Sed interdum, nunc non feugiat tempor, orci lorem luctus ligula, vitae rutrum nisl lorem non nulla. Integer posuere lacus in mi fringilla, eget luctus risus pulvinar. Curabitur a arcu a nisl tempus sagittis.
                    </Typography>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                        <Button variant="contained" color="primary" endIcon={<ArrowForwardIcon />}>
                            View My Work
                        </Button>
                        <Button variant="outlined" color="primary" startIcon={<DownloadIcon />}>
                            Download Resume
                        </Button>
                    </Stack>
                </Grid>
                <Grid item lg={5} md={6} sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Box sx={{
                        width: { xs: 280, sm: 350, md: 400 },
                        height: { xs: 280, sm: 350, md: 400 },
                        borderRadius: '50%',
                        overflow: 'hidden',
                        border: '8px solid',
                        borderColor: 'background.paper'
                    }}>
                        <img
                            src={myImage}
                            alt="my-image"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </Box>
                </Grid>
            </Grid>

            {/* Section: Services */}
            <Grid container spacing={4} mb={12}>
                {services.map((service, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <Card sx={{ p: 2, textAlign: 'center', height: '100%' }}>
                            <CardContent>
                                <Box color="primary.main" mb={2}>{service.icon}</Box>
                                <Typography variant="h5" gutterBottom>{service.title}</Typography>
                                <Typography variant="body1">{service.description}</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Section: Timeline */}
            <Grid container spacing={4} mb={12} alignItems="stretch">
                {timeline.map((item, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <Box sx={{ position: 'relative', pl: 4, height: '100%' }}>
                            <Box
                                sx={{
                                    position: 'absolute',
                                    left: 0,
                                    top: '5px',
                                    width: '18px',
                                    height: '18px',
                                    borderRadius: '50%',
                                    backgroundColor: 'primary.main',
                                    border: '3px solid',
                                    borderColor: 'background.default'
                                }}
                            />
                            {index !== timeline.length &&
                                <Box sx={{ position: 'absolute', left: '8px', top: '25px', width: '2px', height: 'calc(100% - 10px)', backgroundColor: 'primary.main', opacity: 0.3 }} />
                            }
                            <Typography variant="body1" color="primary.main">{item.year}</Typography>
                            <Typography variant="h5" my={1}>{item.title}</Typography>
                            <Typography variant="body1">{item.description}</Typography>
                        </Box>
                    </Grid>
                ))}
            </Grid>

            {/* Section: Quote & Interests */}
            <Box textAlign="center" mb={12}>
                <Typography variant="h4" fontStyle="italic" sx={{ maxWidth: '800px', mx: 'auto', mb: 4 }}>
                    “Building clean and meaningful experiences through thoughtful code and quiet design.”
                </Typography>
                <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap">
                    {interests.map(interest => <Chip key={interest} label={interest} variant="outlined" />)}
                </Stack>
            </Box>

            <Divider sx={{ my: 10 }} />

            {/* Section: Skills */}
            <Box mb={12}>
                <Typography variant="h2" textAlign="center" mb={6}>Skills</Typography>
                <Grid container spacing={5}>
                    {skills.map(skill => (
                        <Grid item xs={12} sm={6} md={3} key={skill.name}>
                            <Card sx={{ p: 5 }}>
                                <CardContent>
                                    <Stack direction="row" justifyContent="space-between" mb={1}>
                                        <Typography variant="h5">{skill.name}</Typography>
                                        {/* <Typography variant="h5" color="text.secondary">{skill.value}%</Typography> */}
                                    </Stack>
                                    <LinearProgress variant="determinate" value={skill.value} />
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>

            {/* Section: Metrics & Testimonials */}
            <Grid container spacing={6} alignItems="center">
                <Grid item md={4}>
                    <Stack spacing={4}>
                        {metrics.map(metric => (
                            <Box key={metric.label}>
                                <Typography variant="h3" color="primary.main">{metric.value}</Typography>
                                <Typography variant="body1" color="text.secondary">{metric.label}</Typography>
                            </Box>
                        ))}
                    </Stack>
                </Grid>
                <Grid item md={8}>
                    <Card sx={{ p: 4 }}>
                        <CardContent>
                            <FormatQuoteIcon sx={{ fontSize: 50, color: 'primary.main', mb: 2, transform: 'rotate(180deg)' }} />
                            <Typography variant="h5" fontStyle="italic" mb={3}>{testimonial.quote}</Typography>
                            <Stack direction="row" alignItems="center" spacing={2}>
                                <Avatar src={testimonial.avatar} sx={{ width: 60, height: 60 }} />
                                <Box>
                                    <Typography variant="h5">{testimonial.author}</Typography>
                                    <Typography variant="body1" color="text.secondary">{testimonial.title}</Typography>
                                </Box>
                            </Stack>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Container>
    );
};

export default About;