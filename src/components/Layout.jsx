import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1, padding: '2rem 0' }}>
                <Outlet />
            </main>
            <footer style={{
                textAlign: 'center',
                padding: '2rem',
                color: 'var(--text-secondary)',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                marginTop: 'auto'
            }}>
                <p>© 2024 AI Pro. Learning for Professionals.</p>
            </footer>
        </div>
    );
};

export default Layout;
