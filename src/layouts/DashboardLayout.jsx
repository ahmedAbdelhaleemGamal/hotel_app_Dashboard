import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const DashboardLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div style={styles.container}>
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <div style={{ ...styles.mainContent, marginInlineStart: sidebarOpen ? '320px' : '0' }}>
                <Header onToggleSidebar={() => setSidebarOpen(true)} isSidebarOpen={sidebarOpen} />
                <main style={styles.pageContent}>
                    {children}
                </main>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        minHeight: '100vh',
        width: '100%',
    },
    mainContent: {
        flex: 1,
        marginInlineStart: '320px', // Matches new sidebar width using logical property
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0, // Prevents flex-item from overflowing
        transition: 'margin-inline-start 0.3s ease-in-out',
    },
    pageContent: {
        padding: '30px',
        flex: 1,
        backgroundColor: 'var(--bg-main)',
    },
};

export default DashboardLayout;
