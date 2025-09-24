import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from '../components/Footer';
import { Box } from '@mui/material';

export const PortfolioLayout = () => {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#0a192f' }}>
            <Navbar />
            <main>
                <Outlet /> {/* This is where child routes will be rendered */}
            </main>
            <Footer />
        </Box>
    );
};