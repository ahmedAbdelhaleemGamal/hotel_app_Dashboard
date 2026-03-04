import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Filter, ChevronDown, MoreVertical, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { mockRequests, statusColors } from '../services/mock/mockData';
import StatusBadge from '../components/StatusBadge';
import { useTranslation } from 'react-i18next';

const ServiceRequestsPage = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const [searchParams, setSearchParams] = useSearchParams();
    const q = searchParams.get('q') || '';

    const [searchTerm, setSearchTerm] = useState(q);
    const [statusFilter, setStatusFilter] = useState('All');
    const [categoryFilter, setCategoryFilter] = useState('All');

    // Sync local input with URL
    useEffect(() => {
        setSearchTerm(q);
    }, [q]);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        if (value) {
            setSearchParams(prev => {
                prev.set('q', value);
                return prev;
            });
        } else {
            setSearchParams(prev => {
                prev.delete('q');
                return prev;
            });
        }
    };

    const filteredRequests = useMemo(() => {
        return mockRequests.filter(req => {
            const matchesSearch =
                req.guest.toLowerCase().includes(searchTerm.toLowerCase()) ||
                req.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                req.room.includes(searchTerm);

            const matchesStatus = statusFilter === 'All' || req.status === statusFilter;
            const matchesCategory = categoryFilter === 'All' || req.category === categoryFilter;

            return matchesSearch && matchesStatus && matchesCategory;
        });
    }, [searchTerm, statusFilter, categoryFilter]);

    const categories = ['All', ...new Set(mockRequests.map(r => r.category))];
    const statuses = ['All', ...new Set(mockRequests.map(r => r.status))];

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}>{t('serviceRequests.title')}</h1>
                    <p style={styles.subtitle}>{t('serviceRequests.subtitle')}</p>
                </div>
                <button style={styles.createBtn}>{t('serviceRequests.exportBtn')}</button>
            </div>

            <div style={styles.filterBar}>
                <div style={styles.searchWrapper}>
                    <Search size={18} style={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder={t('serviceRequests.searchPlaceholder')}
                        style={styles.searchInput}
                        value={searchTerm}
                        onChange={handleSearchChange}
                    />
                </div>

                <div style={styles.filters}>
                    <div style={styles.selectWrapper}>
                        <Filter size={16} style={styles.filterIcon} />
                        <select
                            style={{ ...styles.select, paddingRight: isRtl ? '12px' : '0' }}
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                        >
                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    <div style={styles.selectWrapper}>
                        <SlidersHorizontal size={16} style={styles.filterIcon} />
                        <select
                            style={{ ...styles.select, paddingRight: isRtl ? '12px' : '0' }}
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            <div style={styles.tableCard}>
                <div style={styles.tableWrapper}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHeadRow}>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('serviceRequests.table.id')} <ArrowUpDown size={12} style={{ marginInlineStart: 4, opacity: 0.5 }} /></th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('serviceRequests.table.guest')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('serviceRequests.table.room')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('serviceRequests.table.category')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('serviceRequests.table.priority')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('serviceRequests.table.status')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('serviceRequests.table.created')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRequests.map((req) => (
                                <tr
                                    key={req.id}
                                    style={{ ...styles.tableRow, cursor: 'pointer' }}
                                    onClick={() => navigate(`/service-requests/${req.id}`)}
                                >
                                    <td style={{ ...styles.tdId, textAlign: 'start' }}>{req.id}</td>
                                    <td style={{ ...styles.td, textAlign: 'start' }}>
                                        <div style={styles.guestCell}>
                                            <div style={styles.guestAvatar}>{req.guest.charAt(0)}</div>
                                            <div style={styles.guestInfo}>
                                                <span style={styles.guestName}>{req.guest}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ ...styles.tdRoom, textAlign: 'start' }}>{req.room}</td>
                                    <td style={{ ...styles.td, textAlign: 'start' }}>
                                        <div style={styles.categoryCell}>
                                            <span style={styles.categoryMain}>{req.category}</span>
                                            <span style={styles.categorySub}>{req.subcategory}</span>
                                        </div>
                                    </td>
                                    <td style={{ ...styles.td, textAlign: 'start' }}>
                                        <span style={{
                                            ...styles.priorityDot,
                                            marginInlineEnd: '8px',
                                            marginRight: 0,
                                            backgroundColor: getPriorityColor(req.priority)
                                        }} />
                                        <span style={{ fontSize: '13px' }}>{req.priority}</span>
                                    </td>
                                    <td style={{ ...styles.td, textAlign: 'start' }}>
                                        <StatusBadge status={req.status} colors={statusColors} />
                                    </td>
                                    <td style={{ ...styles.tdMuted, textAlign: 'start' }}>{req.created}</td>
                                    <td style={{ ...styles.td, textAlign: 'start' }}>
                                        <button style={styles.actionBtn}><MoreVertical size={16} /></button>
                                    </td>
                                </tr>
                            ))}
                            {filteredRequests.length === 0 && (
                                <tr>
                                    <td colSpan="8" style={styles.emptyCell}>{t('serviceRequests.table.noRequests')}</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div style={styles.pagination}>
                    <span style={styles.paginationText}>{t('serviceRequests.pagination', { count: filteredRequests.length, total: mockRequests.length })}</span>
                    <div style={styles.paginationBtns}>
                        <button style={styles.pageBtn} disabled>{t('serviceRequests.previous')}</button>
                        <button style={{ ...styles.pageBtn, ...styles.activePageBtn }}>1</button>
                        <button style={styles.pageBtn}>{t('serviceRequests.next')}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const getPriorityColor = (priority) => {
    switch (priority) {
        case 'Urgent': return '#EF4444';
        case 'High': return '#F97316';
        case 'Medium': return '#3B82F6';
        case 'Low': return '#22C55E';
        default: return '#9CA3AF';
    }
};

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    title: {
        fontSize: '24px',
        fontWeight: '700',
        color: 'var(--text-main)',
        marginBottom: '4px',
    },
    subtitle: {
        fontSize: '14px',
        color: 'var(--text-muted)',
    },
    createBtn: {
        backgroundColor: 'var(--primary)',
        color: '#FFF',
        padding: '10px 20px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'background 0.2s',
    },
    filterBar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '16px',
        flexWrap: 'wrap',
    },
    searchWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#FFF',
        border: '1px solid var(--border)',
        borderRadius: '8px',
        padding: '0 12px',
        width: '100%',
        maxWidth: '400px',
    },
    searchIcon: {
        color: 'var(--text-muted)',
        marginRight: '8px',
    },
    searchInput: {
        border: 'none',
        height: '42px',
        width: '100%',
        outline: 'none',
        fontSize: '14px',
    },
    filters: {
        display: 'flex',
        gap: '12px',
    },
    selectWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#FFF',
        border: '1px solid var(--border)',
        borderRadius: '8px',
        padding: '0 12px',
    },
    filterIcon: {
        color: 'var(--text-muted)',
        marginRight: '8px',
    },
    select: {
        border: 'none',
        height: '42px',
        outline: 'none',
        fontSize: '14px',
        color: 'var(--text-main)',
        backgroundColor: 'transparent',
        cursor: 'pointer',
        minWidth: '120px',
    },
    tableCard: {
        backgroundColor: '#FFF',
        borderRadius: '12px',
        boxShadow: 'var(--shadow)',
        overflow: 'hidden',
    },
    tableWrapper: {
        width: '100%',
        overflowX: 'auto',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left',
    },
    tableHeadRow: {
        backgroundColor: '#F9FAFB',
        borderBottom: '1px solid var(--border)',
    },
    th: {
        padding: '16px 24px',
        fontSize: '12px',
        fontWeight: '600',
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        whiteSpace: 'nowrap',
    },
    tableRow: {
        borderBottom: '1px solid var(--border)',
        transition: 'background 0.2s',
    },
    tdId: {
        padding: '20px 24px',
        fontSize: '14px',
        fontWeight: '700',
        color: 'var(--primary)',
    },
    td: {
        padding: '20px 24px',
        fontSize: '14px',
        color: 'var(--text-main)',
        verticalAlign: 'middle',
    },
    tdRoom: {
        padding: '20px 24px',
        fontSize: '14px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    tdMuted: {
        padding: '20px 24px',
        fontSize: '13px',
        color: 'var(--text-muted)',
    },
    guestCell: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    guestAvatar: {
        width: '32px',
        height: '32px',
        borderRadius: '16px',
        backgroundColor: '#EEE',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '12px',
        fontWeight: 'bold',
        color: '#666',
    },
    guestName: {
        fontWeight: '600',
    },
    categoryCell: {
        display: 'flex',
        flexDirection: 'column',
    },
    categoryMain: {
        fontWeight: '500',
    },
    categorySub: {
        fontSize: '12px',
        color: 'var(--text-muted)',
    },
    priorityDot: {
        display: 'inline-block',
        width: '8px',
        height: '8px',
        borderRadius: '4px',
        marginRight: '8px',
    },
    actionBtn: {
        color: 'var(--text-muted)',
        padding: '8px',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'background 0.2s',
    },
    emptyCell: {
        padding: '60px',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '15px',
    },
    pagination: {
        padding: '16px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: '1px solid var(--border)',
    },
    paginationText: {
        fontSize: '13px',
        color: 'var(--text-muted)',
    },
    paginationBtns: {
        display: 'flex',
        gap: '8px',
    },
    pageBtn: {
        padding: '6px 12px',
        border: '1px solid var(--border)',
        borderRadius: '6px',
        fontSize: '13px',
        fontWeight: '500',
        backgroundColor: '#FFF',
        color: 'var(--text-main)',
    },
    activePageBtn: {
        backgroundColor: 'var(--primary)',
        color: '#FFF',
        borderColor: 'var(--primary)',
    },
};

export default ServiceRequestsPage;
