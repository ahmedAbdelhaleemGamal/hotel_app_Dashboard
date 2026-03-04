import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Filter, Tag, Calendar, Edit2, Trash2 } from 'lucide-react';
import { mockOffers } from '../services/mock/offersData';
import { useTranslation } from 'react-i18next';

// Generate mock promo codes based on offers
const mockPromoCodes = mockOffers.map((offer, idx) => {
    const original = parseFloat(offer.originalPrice);
    const discounted = offer.discountedPrice === 'Free' ? 0 : parseFloat(offer.discountedPrice);
    const discountVal = original - discounted;

    return {
        id: `PRM-${1000 + idx}`,
        code: offer.promoCode,
        discount: offer.discountedPrice === 'Free' ? 'FREE' : `AED ${discountVal} OFF`,
        type: offer.type,
        validFrom: '2026-03-01',
        validUntil: '2026-06-30',
        usageCount: Math.floor(Math.random() * 150),
        usageLimit: offer.discountedPrice === 'Free' ? 200 : 500,
        status: Math.random() > 0.8 ? 'Expired' : (Math.random() > 0.9 ? 'Fully Used' : 'Active'),
    };
});

const getStatusStyle = (status) => {
    switch (status) {
        case 'Active': return { bg: '#E6F4EA', color: '#1E4620', border: '#C2E7C7' };
        case 'Fully Used': return { bg: '#FFF3E0', color: '#B45309', border: '#FFE0B2' };
        case 'Expired': return { bg: '#FEECEC', color: '#991B1B', border: '#FAD2D2' };
        default: return { bg: '#F1F3F4', color: '#374151', border: '#E5E7EB' };
    }
};

const PromoCodesPage = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCodes = useMemo(() => {
        return mockPromoCodes.filter(p =>
            p.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.discount.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.status.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.headerTitle}>
                    <h1 style={styles.title}>{t('promoCodes.title')}</h1>
                    <p style={styles.subtitle}>{t('promoCodes.subtitle')}</p>
                </div>
                <button style={styles.addBtn} onClick={() => navigate('/promo-codes/add')}>
                    <Plus size={18} />
                    {t('promoCodes.addBtn')}
                </button>
            </div>

            <div style={styles.filterBar}>
                <div style={styles.searchWrapper}>
                    <Search size={18} style={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder={t('promoCodes.searchPlaceholder')}
                        style={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div style={styles.filterActions}>
                    <button style={styles.iconBtn}>
                        <Filter size={18} />
                    </button>
                </div>
            </div>

            <div style={styles.tableCard}>
                <div style={styles.tableWrapper}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHeadRow}>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('promoCodes.table.code')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('promoCodes.table.discount')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('promoCodes.table.validFrom')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('promoCodes.table.validUntil')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('promoCodes.table.usage')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('promoCodes.table.status')}</th>
                                <th style={{ ...styles.th, textAlign: 'start' }}>{t('promoCodes.table.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCodes.map((promo) => {
                                const s = getStatusStyle(promo.status);
                                const usagePct = (promo.usageCount / promo.usageLimit) * 100;
                                return (
                                    <tr key={promo.id} style={styles.tableRow}>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <div style={styles.codeCell}>
                                                <div style={styles.tagIconWrapper}>
                                                    <Tag size={14} color="#A68B50" />
                                                </div>
                                                <span style={styles.codeText}>{promo.code}</span>
                                            </div>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <span style={styles.discountBadge}>{promo.discount}</span>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <div style={styles.dateCell}>
                                                <Calendar size={14} style={{ color: 'var(--text-muted)' }} />
                                                <span style={styles.dateText}>{promo.validFrom}</span>
                                            </div>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <div style={styles.dateCell}>
                                                <Calendar size={14} style={{ color: 'var(--text-muted)' }} />
                                                <span style={styles.dateText}>{promo.validUntil}</span>
                                            </div>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <div style={styles.usageContainer}>
                                                <div style={styles.usageTextRow}>
                                                    <span style={styles.usageValue}>{promo.usageCount}</span>
                                                    <span style={styles.usageTotal}>/ {promo.usageLimit}</span>
                                                </div>
                                                <div style={styles.progressTrack}>
                                                    <div style={{
                                                        ...styles.progressFill,
                                                        width: `${usagePct}%`,
                                                        backgroundColor: usagePct > 90 ? '#DC2626' : '#A68B50'
                                                    }} />
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <span style={{
                                                ...styles.statusBadge,
                                                backgroundColor: s.bg,
                                                color: s.color,
                                                border: `1px solid ${s.border}`
                                            }}>
                                                {promo.status}
                                            </span>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: 'start' }}>
                                            <div style={styles.actionGroup}>
                                                <button style={styles.editBtn} onClick={() => navigate(`/promo-codes/edit/${promo.id}`)}>
                                                    <Edit2 size={13} />
                                                    {t('promoCodes.edit')}
                                                </button>
                                                <button style={styles.deleteBtn}>
                                                    <Trash2 size={13} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )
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
    headerTitle: { display: 'flex', flexDirection: 'column', gap: '4px' },
    title: { fontSize: '28px', fontWeight: '700', color: 'var(--text-main)' },
    subtitle: { fontSize: '15px', color: 'var(--text-muted)' },
    addBtn: {
        backgroundColor: '#A68B50', color: '#FFF', border: 'none',
        padding: '12px 24px', borderRadius: '12px',
        fontSize: '15px', fontWeight: '600',
        display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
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
    filterActions: { display: 'flex', gap: '8px' },
    tableCard: { backgroundColor: '#FFF', borderRadius: '16px', border: '1px solid var(--border)', overflowX: 'auto', boxShadow: 'var(--shadow)' },
    tableWrapper: { width: '100%' },
    table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
    tableHeadRow: { backgroundColor: '#F9FAFB', borderBottom: '1px solid var(--border)' },
    th: { padding: '14px 20px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' },
    tableRow: { borderBottom: '1px solid var(--border)', transition: 'background-color 0.2s' },
    td: { padding: '18px 20px', fontSize: '14px', color: 'var(--text-main)', verticalAlign: 'middle' },
    codeCell: { display: 'flex', alignItems: 'center', gap: '10px' },
    tagIconWrapper: {
        width: '32px', height: '32px', borderRadius: '8px',
        backgroundColor: 'rgba(166,139,80,0.1)', display: 'flex',
        alignItems: 'center', justifyContent: 'center'
    },
    codeText: { fontWeight: '700', fontSize: '15px', color: 'var(--text-main)', letterSpacing: '0.5px' },
    discountBadge: {
        backgroundColor: '#F3F0E9', color: '#A68B50', padding: '4px 12px',
        borderRadius: '8px', fontSize: '12px', fontWeight: '700',
        whiteSpace: 'nowrap'
    },
    dateCell: { display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' },
    dateText: { fontSize: '13px', color: 'var(--text-muted)' },
    usageContainer: { display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '140px' },
    usageTextRow: { display: 'flex', alignItems: 'baseline', gap: '4px' },
    usageValue: { fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' },
    usageTotal: { fontSize: '12px', color: 'var(--text-muted)' },
    progressTrack: { height: '6px', backgroundColor: '#F1F3F4', borderRadius: '3px', overflow: 'hidden' },
    progressFill: { height: '100%', borderRadius: '3px', transition: 'width 0.3s ease' },
    statusBadge: {
        padding: '4px 12px', borderRadius: '8px', fontSize: '11px',
        fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px',
        whiteSpace: 'nowrap'
    },
    actionGroup: { display: 'flex', gap: '8px' },
    editBtn: {
        display: 'flex', alignItems: 'center', gap: '5px',
        backgroundColor: 'rgba(166,139,80,0.08)', color: '#A68B50',
        border: '1px solid rgba(166,139,80,0.3)', borderRadius: '8px',
        padding: '6px 12px', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
        whiteSpace: 'nowrap'
    },
    deleteBtn: {
        backgroundColor: 'rgba(220,38,38,0.06)', color: '#DC2626',
        border: '1px solid rgba(220,38,38,0.2)', borderRadius: '8px',
        padding: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center'
    }
};

export default PromoCodesPage;
