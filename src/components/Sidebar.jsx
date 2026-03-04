import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    LayoutDashboard,
    ClipboardList,
    Building2,
    Utensils,
    Calendar,
    BadgePercent,
    Ticket,
    Bell,
    HelpCircle,
    Users,
    ShieldCheck,
    Flower2,
    XCircle,
    LogOut
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';

    const navItems = [
        { name: t('sidebar.dashboard'), path: '/', icon: <LayoutDashboard size={22} /> },
        { name: t('sidebar.serviceRequests'), path: '/service-requests', icon: <ClipboardList size={22} /> },
        { name: t('sidebar.facilities'), path: '/facilities', icon: <Building2 size={22} /> },
        { name: t('sidebar.restaurants'), path: '/restaurants', icon: <Utensils size={22} /> },
        { name: t('sidebar.events'), path: '/events', icon: <Calendar size={22} /> },
        { name: t('sidebar.offers'), path: '/offers', icon: <BadgePercent size={22} /> },
        { name: t('sidebar.promoCodes'), path: '/promo-codes', icon: <Ticket size={22} /> },
        { name: t('sidebar.notifications'), path: '/notifications', icon: <Bell size={22} /> },
        { name: t('sidebar.questionnaire'), path: '/questionnaire', icon: <HelpCircle size={22} /> },
        { name: t('sidebar.guests'), path: '/guests', icon: <Users size={22} /> },
        { name: t('sidebar.adminManagement'), path: '/admins', icon: <ShieldCheck size={22} /> },
    ];

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        window.location.href = '/login';
    };

    const handleClose = () => {
        if (onClose) onClose();
    };

    return (
        <aside style={{ ...styles.sidebar, insetInlineStart: isOpen ? 0 : '-320px', borderInlineEnd: '1px solid var(--border)' }}>
            <div style={styles.header}>
                <div style={styles.branding}>
                    <div style={styles.logoRow}>
                        <Flower2 style={styles.logoIcon} size={32} strokeWidth={1.5} />
                        <h1 style={styles.logoText}>Blend Hotels</h1>
                    </div>
                    <p style={styles.subtext}>{t('sidebar.adminPortal', 'Hotel Admin Portal')}</p>
                </div>
                <button style={styles.closeBtn} onClick={handleClose}>
                    <XCircle size={24} color="#A68B50" strokeWidth={1} />
                </button>
            </div>

            <nav style={styles.nav}>
                <ul style={styles.navList}>
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <NavLink
                                to={item.path}
                                style={({ isActive }) => ({
                                    ...styles.navLink,
                                    backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                                    color: isActive ? '#FFFFFF' : '#333333',
                                    fontWeight: isActive ? '600' : '500',
                                    borderRadius: '12px',
                                })}
                            >
                                <span style={styles.icon}>{item.icon}</span>
                                <span style={styles.linkText}>{item.name}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Logout Button */}
            <div style={styles.logoutWrapper}>
                <button style={styles.logoutLink} onClick={handleLogout}>
                    <span style={styles.icon}><LogOut size={22} /></span>
                    <span style={styles.linkText} dir={isRtl ? 'rtl' : 'ltr'}>{t('header.logout', 'Logout')}</span>
                </button>
            </div>
        </aside>
    );
};

const styles = {
    sidebar: {
        width: '320px',
        height: '100vh',
        backgroundColor: 'var(--bg-sidebar)',
        color: 'var(--text-main)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        transition: 'inset-inline-start 0.3s ease-in-out',
        top: 0,
        zIndex: 100,
        padding: '24px 20px',
        boxShadow: '4px 0 15px rgba(0,0,0,0.02)',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '40px',
        padding: '0 8px',
    },
    branding: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
    },
    logoRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    logoIcon: {
        color: 'var(--primary)',
    },
    logoText: {
        fontSize: '24px',
        fontWeight: '500',
        color: 'var(--primary)',
        fontFamily: "'Playfair Display', serif", // Premium serif look
    },
    subtext: {
        fontSize: '16px',
        color: '#666',
        fontWeight: '400',
        marginTop: '4px',
        textAlign: 'start',
    },
    closeBtn: {
        marginTop: '6px',
        padding: 0,
        background: 'none',
        border: 'none',
        cursor: 'pointer',
    },
    nav: {
        flex: 1,
        overflowY: 'auto',
    },
    navList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    navLink: {
        display: 'flex',
        alignItems: 'center',
        padding: '12px 20px',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        fontSize: '16px',
        textDecoration: 'none',
    },
    icon: {
        display: 'flex',
        alignItems: 'center',
        marginInlineEnd: '16px',
    },
    linkText: {
        whiteSpace: 'nowrap',
    },
    logoutWrapper: {
        marginTop: 'auto',
        paddingTop: '20px',
        borderTop: '1px solid var(--border)',
    },
    logoutLink: {
        display: 'flex',
        alignItems: 'center',
        padding: '16px 20px',
        width: '100%',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: '18px',
        color: '#DC2626', // Red color for logout
        transition: 'all 0.3s',
        textAlign: 'start',
        fontWeight: '500',
    },
};

export default Sidebar;

