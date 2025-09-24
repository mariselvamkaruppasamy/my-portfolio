import React from 'react';
import {
    Box,
    Container,
    Grid,
    Card,
    CardContent,
    Typography,
    Link,
    IconButton,
} from '@mui/material';
import {
    Code,
    PhoneIphone,
    DesignServices,
    BarChart,
    Cloud,
    Security,
    Facebook,
    Twitter,
    Instagram,
    LinkedIn,
} from '@mui/icons-material';

const services = [
    {
        icon: <Code sx={{ fontSize: 40 }} />,
        title: 'Custom Web Development',
        description:
            'Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem. Nulla quis lorem ut libero malesuada feugiat. Curabitur non nulla sit amet nisl tempus convallis. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
        icon: <PhoneIphone sx={{ fontSize: 40 }} />,
        title: 'Mobile App Solutions',
        description:
            'Praesent sapien massa, convallis a pellentesque nec, egestas non nisi. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Nulla quis lorem ut libero malesuada feugiat.',
    },
    {
        icon: <DesignServices sx={{ fontSize: 40 }} />,
        title: 'UI/UX Design',
        description:
            'Pellentesque in ipsum id orci porta dapibus. Proin eget tortor risus. Vivamus suscipit tortor eget felis porttitor volutpat. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui.',
    },
    {
        icon: <BarChart sx={{ fontSize: 40 }} />,
        title: 'Digital Marketing',
        description:
            'Donec rutrum congue leo eget malesuada. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Nulla porttitor accumsan tincidunt. Curabitur aliquet quam id dui posuere blandit.',
    },
    {
        icon: <Cloud sx={{ fontSize: 40 }} />,
        title: 'Cloud Computing',
        description:
            'Curabitur aliquet quam id dui posuere blandit. Sed porttitor lectus nibh. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Nulla quis lorem ut libero malesuada feugiat.',
    },
    {
        icon: <Security sx={{ fontSize: 40 }} />,
        title: 'Cybersecurity Solutions',
        description:
            'Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Donec sollicitudin molestie malesuada. Curabitur arcu erat, accumsan id imperdiet et. Proin eget tortor risus.',
    },
];

const socialLinks = [
    { icon: <Facebook />, href: '#' },
    { icon: <Twitter />, href: '#' },
    { icon: <Instagram />, href: '#' },
    { icon: <LinkedIn />, href: '#' },
];

const Service = () => {
    return (
        <Box sx={{ bgcolor: '#1a1a1a', color: 'white', py: 8 }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', mb: 8 }}>
                    <Typography variant="h2" component="h1" gutterBottom>
                        Services
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
                        consectetur velit. Sed ut perspiciatis unde omnis iste natus error
                        sit voluptatem accusantium doloremque laudantium totam rem aperiam
                    </Typography>
                </Box>
                <Grid container spacing={4}>
                    {services.map((service, index) => (
                        <Grid item xs={12} sm={6} key={index}>
                            <Card
                                sx={{
                                    bgcolor: '#2c2c2c',
                                    color: 'white',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    border: '1px solid #444',
                                    borderRadius: 2,
                                    '&:hover': {
                                        borderColor: '#00aaff',
                                    },
                                }}
                            >
                                <CardContent sx={{ flexGrow: 1 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                        <Box sx={{ mr: 2, color: '#00aaff' }}>{service.icon}</Box>
                                        <Typography variant="h5" component="h2">
                                            {service.title}
                                        </Typography>
                                    </Box>
                                    <Typography variant="body2" color="text.secondary">
                                        {service.description}
                                    </Typography>
                                </CardContent>
                                <Box sx={{ p: 2 }}>
                                    <Link
                                        href="#"
                                        sx={{
                                            color: '#00aaff',
                                            textDecoration: 'none',
                                            '&:hover': { textDecoration: 'underline' },
                                        }}
                                    >
                                        Learn More &rarr;
                                    </Link>
                                </Box>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Service;