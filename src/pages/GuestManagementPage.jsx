import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, UserPlus, Mail, Phone, Calendar, SlidersHorizontal, Pencil, Trash2, ChevronRight, ChevronLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const mockGuests = [
    { id: 'GS-1001', name: 'Ahmed Mohamed', email: 'ahmed@email.com', phone: '+971 50 123 4567', room: '302', status: 'Active', checkIn: '2026-03-01', checkOut: '2026-03-07' },
    { id: 'GS-1002', name: 'John Doe', email: 'john.doe@gmail.com', phone: '+1 202 555 0123', room: '105', status: 'Invited', checkIn: '2026-03-02', checkOut: '2026-03-10' },
    { id: 'GS-1003', name: 'Sara Smith', email: 'sara.s@outlook.com', phone: '+44 20 7123 4567', room: '210', status: 'Active', checkIn: '2026-02-28', checkOut: '2026-03-05' },
    { id: 'GS-1004', name: 'Khalid Al-Farsi', email: 'k.farsi@company.com', phone: '+966 50 987 6543', room: '404', status: 'Active', checkIn: '2026-03-02', checkOut: '2026-03-15' },
    { id: 'GS-1005', name: 'Elena Rossi', email: 'elena.rossi@me.it', phone: '+39 02 1234 5678', room: '112', status: 'Checked Out', checkIn: '2026-02-20', checkOut: '2026-02-27' },
];

const statusStyles = {
    'Active': { bg: '#E6F4EA', color: '#2E7D32' },
    'Invited': { bg: '#E8F0FE', color: '#1A56DB' },
    'Checked Out': { bg: '#F1F3F4', color: '#5F6368' },
    'Deactivated': { bg: '#FCE8E8', color: '#C62828' },
};

const GuestManagementPage = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const ChevronDir = isRtl ? ChevronLeft : ChevronRight;
    const [searchTerm, setSearchTerm] = useState('');

    const filteredGuests = mockGuests.filter(g =>
        g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        g.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        g.room.includes(searchTerm)
    );

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.headerLeft}>
                    <div style={styles.breadcrumbs}>
                        <span>Dashboard</span>
                        <ChevronDir size={14} />
                        <span style={styles.activeBreadcrumb}>{t('guests.title')}</span>
                    </div>
                    <h1 style={styles.title}>{t('guests.title')}</h1>
                    <p style={styles.subtitle}>{t('guests.subtitle')}</p>
                </div>
                <button style={styles.createBtn} onClick={() => navigate('/guests/add')}>
                    <UserPlus size={18} />
                    {t('guests.addBtn')}
                </button>
            </div>

            <div style={styles.filterBar}>
                <div style={styles.searchWrapper}>
                    <Search size={18} style={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder={t('guests.searchPlaceholder')}
                        style={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button style={styles.filterBtn}>
                    <SlidersHorizontal size={18} />
                </button>
            </div>

            <div style={styles.tableCard}>
                <div style={styles.tableWrapper}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHeadRow}>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('guests.table.guestId')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('guests.table.name')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('guests.table.contactInfo')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('guests.table.room')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('guests.table.status')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('guests.table.checkInOut')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('guests.table.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredGuests.map((guest) => {
                                const s = statusStyles[guest.status] || statusStyles['Deactivated'];
                                return (
                                    <tr key={guest.id} style={styles.tableRow}>
                                        <td style={{ ...styles.tdId, textAlign: 'start' }}>{guest.id}</td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <div style={styles.guestCell}>
                                                <div style={styles.guestAvatar}>{guest.name.charAt(0)}</div>
                                                <span style={styles.guestName}>{guest.name}</span>
                                            </div>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <div style={styles.contactCell}>
                                                <div style={styles.contactItem}><Mail size={12} /> {guest.email}</div>
                                                <div style={styles.contactItem}><Phone size={12} /> {guest.phone}</div>
                                            </div>
                                        </td>
                                        <td style={{ ...styles.tdRoom, textAlign: 'start' }}>{guest.room}</td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <span style={{ ...styles.statusBadge, backgroundColor: s.bg, color: s.color }}>
                                                {guest.status}
                                            </span>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <div style={styles.dateCell}>
                                                <Calendar size={14} style={{ color: 'var(--primary)' }} />
                                                <span>{guest.checkIn} — {guest.checkOut}</span>
                                            </div>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <div style={styles.actionGroup}>
                                                <button style={styles.subGuestBtn} onClick={() => navigate(`/guests/add?parentId=${guest.id}`)}>
                                                    <UserPlus size={14} /> {t('guests.subGuestBtn')}
                                                </button>
                                                <button style={styles.editBtn} onClick={() => navigate(`/guests/edit/${guest.id}`)}>
                                                    <Pencil size={14} /> {t('guests.edit')}
                                                </button>
                                                <button style={styles.deleteBtn}>
                                                    <Trash2 size={14} /> {t('guests.delete')}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { padding: '24px 48px', display: 'flex', flexDirection: 'column', gap: '24px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    headerLeft: { display: 'flex', flexDirection: 'column', gap: '4px' },
    breadcrumbs: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-muted)', marginBottom: '6px' },
    activeBreadcrumb: { color: 'var(--text-main)', fontWeight: '500' },
    title: { fontSize: '28px', fontWeight: '700', color: 'var(--text-main)' },
    subtitle: { fontSize: '15px', color: 'var(--text-muted)' },
    createBtn: {
        backgroundColor: 'var(--primary)', color: '#FFF',
        padding: '12px 24px', borderRadius: '12px',
        border: 'none', fontSize: '15px', fontWeight: '600',
        display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
    },
    filterBar: { display: 'flex', gap: '12px', alignItems: 'center' },
    searchWrapper: {
        display: 'flex', alignItems: 'center',
        backgroundColor: '#FFF', border: '1.5px solid var(--border)',
        borderRadius: '12px', padding: '0 16px',
        flex: 1, maxWidth: '480px',
    },
    searchIcon: { color: 'var(--text-muted)', marginRight: '8px', flexShrink: 0 },
    searchInput: { border: 'none', height: '48px', width: '100%', outline: 'none', fontSize: '15px', backgroundColor: 'transparent' },
    filterBtn: {
        height: '48px', width: '48px', borderRadius: '12px',
        border: '1.5px solid var(--border)', backgroundColor: '#FFF',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', color: 'var(--text-muted)',
    },
    tableCard: { backgroundColor: '#FFF', borderRadius: '16px', boxShadow: 'var(--shadow)', overflow: 'hidden', border: '1px solid var(--border)' },
    tableWrapper: { width: '100%', overflowX: 'auto' },
    table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
    tableHeadRow: { backgroundColor: '#F9FAFB', borderBottom: '1px solid var(--border)' },
    th: { padding: '16px 24px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' },
    tableRow: { borderBottom: '1px solid var(--border)', transition: 'background 0.15s' },
    tdId: { padding: '20px 24px', fontSize: '14px', fontWeight: '700', color: 'var(--primary)', whiteSpace: 'nowrap' },
    td: { padding: '20px 24px', fontSize: '14px', color: 'var(--text-main)', verticalAlign: 'middle' },
    tdRoom: { padding: '20px 24px', fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' },
    guestCell: { display: 'flex', alignItems: 'center', gap: '12px' },
    guestAvatar: {
        width: '36px', height: '36px', borderRadius: '50%',
        backgroundColor: 'rgba(166,139,80,0.12)', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        fontSize: '14px', fontWeight: '700', color: 'var(--primary)', flexShrink: 0,
    },
    guestName: { fontWeight: '600', whiteSpace: 'nowrap' },
    contactCell: { display: 'flex', flexDirection: 'column', gap: '4px' },
    contactItem: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-muted)', whiteSpace: 'nowrap' },
    statusBadge: { padding: '4px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap' },
    dateCell: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-main)', whiteSpace: 'nowrap' },
    actionGroup: { display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'nowrap' },
    subGuestBtn: {
        display: 'flex', alignItems: 'center', gap: '5px',
        backgroundColor: 'rgba(79,70,229,0.08)', color: '#4F46E5',
        border: '1px solid rgba(79,70,229,0.3)', borderRadius: '8px',
        padding: '5px 10px', fontSize: '12.5px', fontWeight: '600', cursor: 'pointer',
        whiteSpace: 'nowrap', flexShrink: 0,
    },
    editBtn: {
        display: 'flex', alignItems: 'center', gap: '5px',
        backgroundColor: 'rgba(166,139,80,0.08)', color: 'var(--primary)',
        border: '1px solid rgba(166,139,80,0.3)', borderRadius: '8px',
        padding: '5px 10px', fontSize: '12.5px', fontWeight: '600', cursor: 'pointer',
        whiteSpace: 'nowrap', flexShrink: 0,
    },
    deleteBtn: {
        display: 'flex', alignItems: 'center', gap: '5px',
        backgroundColor: 'rgba(220,38,38,0.06)', color: '#DC2626',
        border: '1px solid rgba(220,38,38,0.2)', borderRadius: '8px',
        padding: '5px 10px', fontSize: '12.5px', fontWeight: '600', cursor: 'pointer',
        whiteSpace: 'nowrap', flexShrink: 0,
    },
};

export default GuestManagementPage;
