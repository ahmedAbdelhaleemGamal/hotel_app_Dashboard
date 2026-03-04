import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    ConciergeBell,
    CheckCircle,
    TrendingUp,
    Clock,
    ArrowUpRight,
    ArrowDownRight,
    MoreVertical,
    Building2,
    Tag,
    Calendar,
    Bell,
    Utensils,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockStats, mockRequests, statusColors } from '../services/mock/mockData';

const DashboardPage = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [searchParams] = useSearchParams();
    const q = searchParams.get('q')?.toLowerCase() || '';

    const filteredRequests = mockRequests.filter(req =>
        req.id.toLowerCase().includes(q) ||
        req.guest.toLowerCase().includes(q) ||
        req.room.includes(q)
    );

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>{t('dashboard.title', 'Dashboard Overview')}</h1>
                <p style={styles.subtitle}>{t('dashboard.subtitle', "Welcome back! Here's what's happening today.")}</p>
            </div>

            <div style={styles.statsGrid}>
                {mockStats.map((stat, idx) => (
                    <div key={idx} style={styles.statCard}>
                        <div style={{ ...styles.iconContainer, backgroundColor: `${stat.color}15`, color: stat.color }}>
                            {getIcon(stat.icon)}
                        </div>
                        <div style={styles.statInfo}>
                            <span style={styles.statValue}>{stat.value}</span>
                            <span style={styles.statLabel}>{stat.label}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div style={styles.mainGrid}>
                <div style={styles.tableCard}>
                    <div style={styles.cardHeader}>
                        <h2 style={styles.cardTitle}>{t('dashboard.recentRequests', 'Recent Service Requests')}</h2>
                        <button style={styles.viewAllBtn}>{t('dashboard.viewAll', 'View All')}</button>
                    </div>
                    <div style={styles.tableWrapper}>
                        <table style={styles.table}>
                            <thead>
                                <tr style={styles.tableHeadRow}>
                                    <th style={styles.th}>{t('dashboard.table.id', 'Request ID')}</th>
                                    <th style={styles.th}>{t('dashboard.table.guest', 'Guest')}</th>
                                    <th style={styles.th}>{t('dashboard.table.room', 'Room')}</th>
                                    <th style={styles.th}>{t('dashboard.table.category', 'Category')}</th>
                                    <th style={styles.th}>{t('dashboard.table.status', 'Status')}</th>
                                    <th style={styles.th}>{t('dashboard.table.created', 'Created')}</th>
                                    <th style={styles.th}>{t('dashboard.table.actions', 'Actions')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredRequests.map((req) => (
                                    <tr key={req.id} style={styles.tableRow}>
                                        <td style={styles.tdId}>{req.id}</td>
                                        <td style={styles.td}>
                                            <div style={styles.guestCell}>
                                                <div style={styles.guestAvatar}>{req.guest.charAt(0)}</div>
                                                {req.guest}
                                            </div>
                                        </td>
                                        <td style={{ ...styles.td, fontWeight: '600' }}>{req.room}</td>
                                        <td style={styles.td}>{req.category}</td>
                                        <td style={styles.td}>
                                            <span style={{
                                                ...styles.statusBadge,
                                                backgroundColor: `${statusColors[req.status]}15`,
                                                color: statusColors[req.status]
                                            }}>
                                                {req.status}
                                            </span>
                                        </td>
                                        <td style={styles.tdMuted}>{req.created}</td>
                                        <td style={styles.td}>
                                            <button style={styles.viewDetailsBtn}>{t('dashboard.table.viewDetails', 'View Details')}</button>
                                        </td>
                                    </tr>
                                ))}
                                {filteredRequests.length === 0 && (
                                    <tr>
                                        <td colSpan="7" style={styles.emptyCell}>
                                            {t('dashboard.table.noRequests', 'No requests found matching "{{query}}"', { query: q })}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div style={styles.quickActionsSection}>
                <h2 style={styles.sectionTitle}>{t('dashboard.quickActions', 'Quick Actions')}</h2>
                <div style={styles.actionGrid}>
                    <button style={styles.actionCard} onClick={() => navigate('/facilities')}>
                        <div style={styles.actionIconContainer}>
                            <Building2 size={24} style={styles.actionIcon} />
                        </div>
                        <span style={styles.actionLabel}>{t('dashboard.actions.manageFacilities', 'Manage Facilities')}</span>
                    </button>
                    <button style={styles.actionCard} onClick={() => navigate('/offers/add')}>
                        <div style={styles.actionIconContainer}>
                            <Tag size={24} style={styles.actionIcon} />
                        </div>
                        <span style={styles.actionLabel}>{t('dashboard.actions.createOffer', 'Create Offer')}</span>
                    </button>
                    <button style={styles.actionCard} onClick={() => navigate('/events/add')}>
                        <div style={styles.actionIconContainer}>
                            <Calendar size={24} style={styles.actionIcon} />
                        </div>
                        <span style={styles.actionLabel}>{t('dashboard.actions.createEvent', 'Create New Event')}</span>
                    </button>
                    <button style={styles.actionCard} onClick={() => navigate('/notifications/send')}>
                        <div style={styles.actionIconContainer}>
                            <Bell size={24} style={styles.actionIcon} />
                        </div>
                        <span style={styles.actionLabel}>{t('dashboard.actions.sendNotification', 'Send Notification')}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};


const getIcon = (name) => {
    switch (name) {
        case 'Utensils': return <Utensils size={24} />;
        case 'Clock': return <Clock size={24} />;
        case 'Building2': return <Building2 size={24} />;
        case 'Calendar': return <Calendar size={24} />;
        case 'Tag': return <Tag size={24} />;
        case 'CheckCircle': return <CheckCircle size={24} />;
        default: return <ConciergeBell size={24} />;
    }
};

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        gap: '30px',
    },
    header: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    title: {
        fontSize: '24px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    subtitle: {
        fontSize: '14px',
        color: 'var(--text-muted)',
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '24px',
    },
    statCard: {
        backgroundColor: '#FFF',
        padding: '32px 24px',
        borderRadius: '16px',
        boxShadow: 'var(--shadow)',
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        transition: 'transform 0.2s',
    },
    statTop: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    iconContainer: {
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    statTrend: {
        display: 'flex',
        alignItems: 'center',
        gap: '2px',
        padding: '4px 8px',
        borderRadius: '16px',
        backgroundColor: '#F9FAFB',
    },
    statInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    statLabel: {
        fontSize: '15px',
        fontWeight: '500',
        color: 'var(--text-muted)',
    },
    statValue: {
        fontSize: '36px',
        fontWeight: '700',
        color: 'var(--text-main)',
        lineHeight: '1',
    },
    mainGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr',
    },
    tableCard: {
        backgroundColor: 'var(--bg-card)',
        borderRadius: '12px',
        boxShadow: 'var(--shadow)',
        overflow: 'hidden',
    },
    cardHeader: {
        padding: '20px 24px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: '18px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    viewAllBtn: {
        fontSize: '14px',
        fontWeight: '600',
        color: 'var(--primary)',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
    },
    tableWrapper: {
        width: '100%',
        overflowX: 'auto',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'start', // Changed to logical property
    },
    tableHeadRow: {
        backgroundColor: '#F9FAFB',
    },
    th: {
        padding: '12px 24px',
        fontSize: '12px',
        fontWeight: '600',
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        textAlign: 'start', // Added for proper RTL alignment
    },
    tableRow: {
        borderBottom: '1px solid var(--border)',
        transition: 'background 0.2s',
        '&:hover': {
            backgroundColor: '#F9FAFB',
        },
    },
    tdId: {
        padding: '16px 24px',
        fontSize: '14px',
        fontWeight: '600',
        color: 'var(--primary)',
    },
    td: {
        padding: '16px 24px',
        fontSize: '14px',
        color: 'var(--text-main)',
    },
    tdMuted: {
        padding: '16px 24px',
        fontSize: '13px',
        color: 'var(--text-muted)',
    },
    guestCell: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    guestAvatar: {
        width: '28px',
        height: '28px',
        borderRadius: '14px',
        backgroundColor: '#EEE',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '12px',
        fontWeight: 'bold',
        color: '#666',
    },
    statusBadge: {
        padding: '4px 10px',
        borderRadius: '6px',
        fontSize: '11px',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.3px',
    },
    viewDetailsBtn: {
        color: 'var(--primary)',
        backgroundColor: 'rgba(166, 139, 80, 0.08)',
        padding: '8px 16px',
        borderRadius: '12px',
        fontSize: '14px',
        fontWeight: '600',
        border: 'none',
        cursor: 'pointer',
        transition: 'background 0.2s',
        '&:hover': {
            backgroundColor: 'rgba(166, 139, 80, 0.15)',
        },
    },
    emptyCell: {
        padding: '40px',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '14px',
    },
    quickActionsSection: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        marginTop: '10px',
    },
    sectionTitle: {
        fontSize: '18px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    actionGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
    },
    actionCard: {
        backgroundColor: '#FFF',
        borderRadius: '12px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
        boxShadow: 'var(--shadow)',
        border: 'none',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
        },
    },
    actionIconContainer: {
        width: '54px',
        height: '54px',
        borderRadius: '27px',
        backgroundColor: 'rgba(166, 139, 80, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--primary)',
    },
    actionIcon: {
        color: 'var(--primary)',
    },
    actionLabel: {
        fontSize: '15px',
        fontWeight: '600',
        color: 'var(--text-main)',
    },
};

export default DashboardPage;
