import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search, Plus, ChevronRight, ChevronLeft, Pencil, Trash2,
    Mail, Phone, ShieldCheck, Clock, Key, Eye, EyeOff, CheckCircle,
    SlidersHorizontal, Settings
} from 'lucide-react';
import { mockAdmins } from '../services/mock/adminsData';
import { useTranslation } from 'react-i18next';

const roleColors = {
    'Super Admin': { bg: '#FCF7ED', color: '#A68B50', border: '#F0E6D2' },
    'Manager': { bg: '#E8F0FE', color: '#1A56DB', border: '#D1E1FF' },
    'Supervisor': { bg: '#FFF3E0', color: '#E65100', border: '#FFE0B2' },
    'Staff': { bg: '#F1F3F4', color: '#5F6368', border: '#E0E0E0' },
};

const statusColors = {
    'Active': { bg: '#E6F4EA', color: '#2E7D32' },
    'Inactive': { bg: '#FEECEC', color: '#C62828' },
};

const AdminManagementPage = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const ChevronDir = isRtl ? ChevronLeft : ChevronRight;

    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('All');

    // Credentials state
    const [credEmail, setCredEmail] = useState(
        localStorage.getItem('admin_email') || 'admin@blendhotels.com'
    );
    const [credPassword, setCredPassword] = useState(
        localStorage.getItem('admin_password') || 'Admin@1234'
    );
    const [showCredPassword, setShowCredPassword] = useState(false);
    const [credSaved, setCredSaved] = useState(false);

    const saveCredentials = () => {
        if (!credEmail || !credPassword) return;
        localStorage.setItem('admin_email', credEmail);
        localStorage.setItem('admin_password', credPassword);
        setCredSaved(true);
        setTimeout(() => setCredSaved(false), 2500);
    };

    const filtered = mockAdmins.filter(a => {
        const matchesSearch =
            a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            a.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            a.department.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = roleFilter === 'All' || a.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    const stats = [
        { label: 'Total Admins', value: mockAdmins.length },
        { label: 'Active', value: mockAdmins.filter(a => a.status === 'Active').length },
        { label: 'Inactive', value: mockAdmins.filter(a => a.status === 'Inactive').length },
    ];

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <div style={styles.headerLeft}>
                    <div style={styles.breadcrumbs}>
                        <span>Dashboard</span>
                        <ChevronDir size={14} />
                        <span>Settings</span>
                        <ChevronDir size={14} />
                        <span style={styles.activeBreadcrumb}>{t('admins.title')}</span>
                    </div>
                    <h1 style={styles.title}>{t('admins.title')}</h1>
                    <p style={styles.subtitle}>{t('admins.subtitle')}</p>
                </div>
                <button style={styles.createBtn} onClick={() => navigate('/admins/add')}>
                    <Plus size={18} />
                    {t('admins.addBtn')}
                </button>
            </div>

            <div style={styles.filterBar}>
                <div style={styles.searchWrapper}>
                    <Search size={18} style={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder={t('admins.searchPlaceholder')}
                        style={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div style={styles.filterActions}>
                    <button style={styles.filterBtn}>
                        <SlidersHorizontal size={18} />
                    </button>
                    <button style={styles.settingsBtn}>
                        <Settings size={18} />
                    </button>
                </div>
            </div>

            <div style={styles.tableCard}>
                <div style={styles.tableWrapper}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.headRow}>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('admins.table.adminUser')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('admins.table.role')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('admins.table.department')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('admins.table.status')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('admins.table.lastLogin')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('admins.table.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((admin) => {
                                const rs = roleColors[admin.role] || roleColors['Staff'];
                                const ss = statusColors[admin.status] || statusColors['Inactive'];

                                return (
                                    <tr key={admin.id} style={styles.row}>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <div style={styles.adminCell}>
                                                <div style={styles.avatar}>{admin.name.charAt(0)}</div>
                                                <div>
                                                    <div style={styles.adminName}>{admin.name}</div>
                                                    <div style={styles.adminId}>{admin.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <div style={styles.roleCell}>
                                                <span style={{
                                                    ...styles.roleBadge,
                                                    backgroundColor: rs.bg,
                                                    color: rs.color,
                                                    border: `1px solid ${rs.border}`
                                                }}>
                                                    {t(`header.roles.${admin.role.charAt(0).toLowerCase() + admin.role.slice(1).replace(' ', '')}`)}
                                                </span>
                                            </div>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <span style={styles.deptBadge}>{admin.department}</span>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <span style={{ ...styles.statusBadge, backgroundColor: ss.bg, color: ss.color }}>
                                                {admin.status}
                                            </span>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <div style={styles.loginCell}>
                                                <Clock size={13} style={{ color: 'var(--text-muted)' }} />
                                                <span style={styles.loginText}>{admin.lastLogin}</span>
                                            </div>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <div style={styles.actionGroup}>
                                                <button style={styles.editBtn} onClick={() => navigate(`/admins/edit/${admin.id}`)}>
                                                    <Pencil size={13} /> {t('admins.edit')}
                                                </button>
                                                <button style={styles.deleteBtn}>
                                                    <Trash2 size={13} /> {t('admins.delete')}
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

            {/* Login Credentials Card */}
            <div style={styles.credCard}>
                <div style={styles.credHeader}>
                    <div style={styles.credTitleRow}>
                        <Key size={22} color="#A68B50" />
                        <h2 style={styles.credTitle}>Login Credentials</h2>
                    </div>
                    <p style={styles.credSubtitle}>Update the email and password used to access the admin portal.</p>
                </div>

                <div style={styles.credFields}>
                    <div style={styles.credInputGroup}>
                        <label style={styles.credLabel}>Admin Email</label>
                        <div style={styles.credInputWrapper}>
                            <Mail size={16} style={styles.credIcon} />
                            <input
                                type="email"
                                style={styles.credInput}
                                value={credEmail}
                                onChange={e => setCredEmail(e.target.value)}
                                placeholder="admin@blendhotels.com"
                            />
                        </div>
                    </div>
                    <div style={styles.credInputGroup}>
                        <label style={styles.credLabel}>Admin Password</label>
                        <div style={styles.credInputWrapper}>
                            <Key size={16} style={styles.credIcon} />
                            <input
                                type={showCredPassword ? 'text' : 'password'}
                                style={{ ...styles.credInput, paddingRight: '48px' }}
                                value={credPassword}
                                onChange={e => setCredPassword(e.target.value)}
                                placeholder="••••••••"
                            />
                            <button type="button" style={styles.credEyeBtn} onClick={() => setShowCredPassword(p => !p)}>
                                {showCredPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>
                </div>

                <div style={styles.credActions}>
                    <button style={styles.saveCredBtn} onClick={saveCredentials}>
                        {credSaved
                            ? <><CheckCircle size={16} /> Saved!</>
                            : 'Save Credentials'
                        }
                    </button>
                    {credSaved && <span style={styles.savedNote}>✓ Credentials updated. New login will use these values.</span>}
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { padding: '24px 48px', display: 'flex', flexDirection: 'column', gap: '24px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    headerLeft: { display: 'flex', flexDirection: 'column', gap: '4px' },
    breadcrumbs: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-muted)' },
    activeBreadcrumb: { color: 'var(--text-main)', fontWeight: '500' },
    title: { fontSize: '28px', fontWeight: '700', color: 'var(--text-main)' },
    subtitle: { fontSize: '15px', color: 'var(--text-muted)' },
    createBtn: {
        backgroundColor: '#A68B50', color: '#FFF', border: 'none',
        padding: '12px 24px', borderRadius: '12px',
        fontSize: '15px', fontWeight: '600',
        display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
    },
    statsRow: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' },
    statCard: {
        backgroundColor: '#FFF', borderRadius: '16px', padding: '24px 28px',
        border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '6px',
    },
    statValue: { fontSize: '32px', fontWeight: '700', color: 'var(--text-main)' },
    statLabel: { fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500' },
    filterBar: { display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' },
    filterActions: { display: 'flex', gap: '8px' },
    filterBtn: {
        backgroundColor: '#FFF', border: '1px solid var(--border)',
        padding: '10px 14px', borderRadius: '10px', cursor: 'pointer',
        color: 'var(--text-main)', display: 'flex', alignItems: 'center', justifyContent: 'center'
    },
    settingsBtn: {
        backgroundColor: '#FFF', border: '1px solid var(--border)',
        padding: '10px 14px', borderRadius: '10px', cursor: 'pointer',
        color: 'var(--text-main)', display: 'flex', alignItems: 'center', justifyContent: 'center'
    },
    searchWrapper: {
        display: 'flex', alignItems: 'center',
        backgroundColor: '#FFF', border: '1.5px solid var(--border)',
        borderRadius: '12px', padding: '0 16px', flex: 1, maxWidth: '420px',
    },
    searchIcon: { color: 'var(--text-muted)', marginRight: '8px', flexShrink: 0 },
    searchInput: { border: 'none', height: '48px', width: '100%', outline: 'none', fontSize: '15px', backgroundColor: 'transparent' },
    roleFilters: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
    roleChip: {
        padding: '8px 18px', borderRadius: '20px',
        fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s',
    },
    tableCard: { backgroundColor: '#FFF', borderRadius: '16px', border: '1px solid var(--border)', overflowX: 'auto', boxShadow: 'var(--shadow)' },
    tableWrapper: { width: '100%' },
    table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
    headRow: { backgroundColor: '#F9FAFB', borderBottom: '1px solid var(--border)' },
    th: { padding: '14px 20px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' },
    row: { borderBottom: '1px solid var(--border)' },
    td: { padding: '18px 20px', fontSize: '14px', color: 'var(--text-main)', verticalAlign: 'middle' },
    adminCell: { display: 'flex', alignItems: 'center', gap: '12px' },
    avatar: {
        width: '40px', height: '40px', borderRadius: '50%',
        backgroundColor: 'rgba(166,139,80,0.12)', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        fontSize: '14px', fontWeight: '700', color: '#A68B50', flexShrink: 0,
    },
    adminName: { fontWeight: '600', fontSize: '15px', color: 'var(--text-main)' },
    adminId: { fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' },
    contactCell: { display: 'flex', flexDirection: 'column', gap: '4px' },
    contactItem: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-muted)', whiteSpace: 'nowrap' },
    deptBadge: { backgroundColor: '#F3F0E9', color: '#A68B50', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '600' },
    roleCell: { display: 'flex', alignItems: 'center', gap: '6px' },
    roleBadge: {
        padding: '4px 12px',
        borderRadius: '8px',
        fontSize: '11px',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        whiteSpace: 'nowrap'
    },
    statusBadge: { padding: '4px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600' },
    loginCell: { display: 'flex', alignItems: 'center', gap: '6px' },
    loginText: { fontSize: '13px', color: 'var(--text-muted)', whiteSpace: 'nowrap' },
    actionGroup: { display: 'flex', gap: '8px' },
    editBtn: {
        display: 'flex', alignItems: 'center', gap: '5px',
        backgroundColor: 'rgba(166,139,80,0.08)', color: '#A68B50',
        border: '1px solid rgba(166,139,80,0.3)', borderRadius: '8px',
        padding: '6px 12px', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
    },
    deleteBtn: {
        display: 'flex', alignItems: 'center', gap: '5px',
        backgroundColor: 'rgba(220,38,38,0.06)', color: '#DC2626',
        border: '1px solid rgba(220,38,38,0.2)', borderRadius: '8px',
        padding: '6px 12px', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
    },
    credCard: {
        backgroundColor: '#FFF', borderRadius: '16px', border: '1px solid var(--border)',
        padding: '32px 36px', display: 'flex', flexDirection: 'column', gap: '24px',
    },
    credHeader: { display: 'flex', flexDirection: 'column', gap: '6px' },
    credTitleRow: { display: 'flex', alignItems: 'center', gap: '10px' },
    credTitle: { fontSize: '20px', fontWeight: '700', color: 'var(--text-main)' },
    credSubtitle: { fontSize: '14px', color: 'var(--text-muted)' },
    credFields: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
    credInputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
    credLabel: { fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' },
    credInputWrapper: { position: 'relative', display: 'flex', alignItems: 'center' },
    credIcon: { position: 'absolute', left: '12px', color: '#999' },
    credInput: {
        width: '100%', height: '48px', paddingLeft: '38px',
        borderRadius: '10px', border: '1.5px solid var(--border)',
        fontSize: '15px', outline: 'none', backgroundColor: '#FAFAFA', boxSizing: 'border-box',
    },
    credEyeBtn: { position: 'absolute', right: '12px', background: 'none', border: 'none', cursor: 'pointer', color: '#999', display: 'flex' },
    credActions: { display: 'flex', alignItems: 'center', gap: '16px' },
    saveCredBtn: {
        display: 'flex', alignItems: 'center', gap: '8px',
        backgroundColor: '#A68B50', color: '#FFF', border: 'none',
        padding: '12px 28px', borderRadius: '10px', fontSize: '15px',
        fontWeight: '600', cursor: 'pointer',
    },
    savedNote: { fontSize: '14px', color: '#2E7D32', fontWeight: '500' },
};

export default AdminManagementPage;
