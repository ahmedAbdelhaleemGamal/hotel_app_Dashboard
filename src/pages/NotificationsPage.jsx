import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Send, Bell, Settings, Filter, CheckCircle2, AlertCircle, Info, CalendarClock } from 'lucide-react';
import { format, subDays, subHours } from 'date-fns';
import { useTranslation } from 'react-i18next';

// Generate mock notifications
const mockNotifications = [
    { id: 'NOT-001', title: 'Welcome to Blend Hotels', message: 'Enjoy your stay with us! Check out our spa offers.', type: 'Automated', audience: 'All Checked-in Guests', status: 'Sent', sentAt: subHours(new Date(), 2).toISOString() },
    { id: 'NOT-002', title: 'Pool Maintenance', message: 'The main pool will be closed for maintenance from 2 PM to 4 PM today.', type: 'Manual', audience: 'All Guests', status: 'Sent', sentAt: subHours(new Date(), 5).toISOString() },
    { id: 'NOT-003', title: 'Special Dinner Buffet', message: 'Join us for a Mediterranean night at the Olive Restaurant.', type: 'Manual', audience: 'Selected Guests (50)', status: 'Scheduled', sentAt: subDays(new Date(), -1).toISOString() },
    { id: 'NOT-004', title: 'Checkout Reminder', message: 'Your checkout time is 12:00 PM tomorrow. Please let us know if you need late checkout.', type: 'Automated', audience: 'Departing Guests', status: 'Sent', sentAt: subDays(new Date(), 1).toISOString() },
];

const NotificationsPage = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('All');

    const filteredNotifications = useMemo(() => {
        return mockNotifications.filter(n => {
            const matchesSearch = n.title.toLowerCase().includes(searchTerm.toLowerCase()) || n.message.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesTab = activeTab === 'All' ? true : n.type === activeTab;
            return matchesSearch && matchesTab;
        });
    }, [searchTerm, activeTab]);

    const getIcon = (typeTitle) => {
        if (typeTitle.includes('Welcome') || typeTitle.includes('Dinner')) return <Bell size={20} color="#A68B50" />;
        if (typeTitle.includes('Maintenance')) return <AlertCircle size={20} color="#E65100" />;
        if (typeTitle.includes('Reminder')) return <CalendarClock size={20} color="#1A56DB" />;
        return <Info size={20} color="var(--text-muted)" />;
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.headerTitle}>
                    <h1 style={styles.title}>{t('notifications.title')}</h1>
                    <p style={styles.subtitle}>{t('notifications.subtitle')}</p>
                </div>
                <button style={styles.sendBtn} onClick={() => navigate('/notifications/add')}>
                    <Send size={18} />
                    {t('notifications.sendBtn')}
                </button>
            </div>

            <div style={styles.tabsRow}>
                {['All', 'Manual', 'Automated'].map(tab => (
                    <button
                        key={tab}
                        style={{
                            ...styles.tabBtn,
                            ...(activeTab === tab ? styles.activeTabBtn : {})
                        }}
                        onClick={() => setActiveTab(tab)}
                    >
                        {t(`notifications.tabs.${tab.toLowerCase()}`)}
                    </button>
                ))}
            </div>

            <div style={styles.filterBar}>
                <div style={styles.searchWrapper}>
                    <Search size={18} style={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder={t('notifications.searchPlaceholder')}
                        style={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button style={styles.iconBtn}>
                    <Filter size={18} />
                </button>
            </div>

            <div style={styles.listContainer}>
                {filteredNotifications.map((notif) => (
                    <div key={notif.id} style={styles.notifCard} onClick={() => { }}>
                        <div style={styles.cardHeader}>
                            <div style={styles.iconWrapper}>
                                {getIcon(notif.title)}
                            </div>
                            <div style={styles.headerMain}>
                                <div style={styles.titleRow}>
                                    <h3 style={styles.notifTitle}>{notif.title}</h3>
                                    <span style={{
                                        ...styles.statusBadge,
                                        backgroundColor: notif.status === 'Sent' ? '#E6F4EA' : '#FFF3E0',
                                        color: notif.status === 'Sent' ? '#1E4620' : '#B45309',
                                        border: `1px solid ${notif.status === 'Sent' ? '#C2E7C7' : '#FFE0B2'}`
                                    }}>
                                        {notif.status === 'Sent' && <CheckCircle2 size={12} style={{ marginInlineEnd: '4px' }} />}
                                        {notif.status}
                                    </span>
                                </div>
                                <p style={styles.notifMessage}>{notif.message}</p>
                            </div>
                        </div>

                        <div style={styles.cardFooter}>
                            <div style={styles.metaGroup}>
                                <span style={styles.metaBadge}>
                                    {notif.type === 'Automated' ? <Settings size={13} style={{ marginInlineEnd: '6px' }} /> : <Send size={13} style={{ marginInlineEnd: '6px' }} />}
                                    {t(`notifications.tabs.${notif.type.toLowerCase()}`)}
                                </span>
                                <div style={styles.metaDivider} />
                                <span style={styles.metaItem}>
                                    <Bell size={13} style={{ marginInlineEnd: '6px' }} />
                                    {t('notifications.audience')}: {notif.audience}
                                </span>
                                <div style={styles.metaDivider} />
                                <span style={styles.metaItem}>
                                    <CalendarClock size={13} style={{ marginInlineEnd: '6px' }} />
                                    {notif.status === 'Sent' ? t('notifications.sentAt') : t('notifications.scheduledFor')}
                                    {format(new Date(notif.sentAt), 'MMM dd, yyyy - HH:mm')}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    container: { padding: '24px 48px', display: 'flex', flexDirection: 'column', gap: '24px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    headerTitle: { display: 'flex', flexDirection: 'column', gap: '4px' },
    title: { fontSize: '28px', fontWeight: '700', color: 'var(--text-main)' },
    subtitle: { fontSize: '15px', color: 'var(--text-muted)' },
    sendBtn: {
        backgroundColor: '#A68B50', color: '#FFF', border: 'none',
        padding: '12px 24px', borderRadius: '12px',
        fontSize: '15px', fontWeight: '600',
        display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
    },
    tabsRow: { display: 'flex', gap: '10px' },
    tabBtn: {
        padding: '8px 20px', borderRadius: '20px', border: '1px solid var(--border)',
        backgroundColor: '#FFF', color: 'var(--text-muted)', fontSize: '14px',
        fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s'
    },
    activeTabBtn: {
        backgroundColor: '#A68B50', color: '#FFF', borderColor: '#A68B50'
    },
    filterBar: { display: 'flex', gap: '16px', alignItems: 'center' },
    searchWrapper: {
        display: 'flex', alignItems: 'center',
        backgroundColor: '#FFF', border: '1.5px solid var(--border)',
        borderRadius: '12px', padding: '0 16px', flex: 1, maxWidth: '420px',
    },
    searchIcon: { color: 'var(--text-muted)', marginRight: '8px' },
    searchInput: { border: 'none', height: '48px', width: '100%', outline: 'none', fontSize: '15px', backgroundColor: 'transparent' },
    iconBtn: {
        backgroundColor: '#FFF', border: '1px solid var(--border)',
        padding: '10px', borderRadius: '10px', cursor: 'pointer',
        color: 'var(--text-main)', display: 'flex', alignItems: 'center', justifyContent: 'center'
    },
    listContainer: { display: 'flex', flexDirection: 'column', gap: '20px' },
    notifCard: {
        backgroundColor: '#FFF', borderRadius: '16px', border: '1px solid var(--border)',
        padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.02)', cursor: 'pointer', transition: 'all 0.2s',
    },
    cardHeader: { display: 'flex', gap: '20px' },
    iconWrapper: {
        width: '52px', height: '52px', borderRadius: '14px',
        backgroundColor: 'rgba(166,139,80,0.08)', display: 'flex',
        alignItems: 'center', justifyContent: 'center', flexShrink: 0
    },
    headerMain: { flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' },
    titleRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
    notifTitle: { fontSize: '18px', fontWeight: '700', color: 'var(--text-main)' },
    notifMessage: { fontSize: '15px', color: 'var(--text-muted)', lineHeight: '1.5', maxWidth: '90%' },
    statusBadge: {
        padding: '4px 12px', borderRadius: '8px', fontSize: '11px',
        fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px',
        display: 'flex', alignItems: 'center'
    },
    cardFooter: {
        paddingTop: '16px', borderTop: '1px solid #F1F3F4',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
    },
    metaGroup: { display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' },
    metaBadge: {
        backgroundColor: '#F3F0E9', color: '#A68B50', padding: '4px 12px',
        borderRadius: '8px', fontSize: '12px', fontWeight: '700',
        display: 'flex', alignItems: 'center'
    },
    metaItem: { display: 'flex', alignItems: 'center', fontSize: '13px', color: 'var(--text-muted)' },
    metaDivider: { width: '1px', height: '14px', backgroundColor: 'var(--border)' },
};

export default NotificationsPage;
