import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Edit2, Trash2, Calendar, Tag, Filter } from 'lucide-react';
import { mockOffers } from '../services/mock/offersData';
import { useTranslation } from 'react-i18next';

const OffersPage = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const [searchTerm, setSearchTerm] = useState('');

    const statusColors = {
        'Active': 'var(--status-completed)',
        'Upcoming': 'var(--status-pending)',
        'Expired': 'var(--status-escalated)',
    };

    const typeColors = {
        'Accommodation': 'var(--primary)',
        'Dining': 'var(--secondary)',
        'Spa': '#9C27B0',
    };

    const filteredOffers = useMemo(() => {
        return mockOffers.filter(o =>
            o.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            o.promoCode.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.headerTitle}>
                    <h1 style={styles.title}>{t('offers.title')}</h1>
                    <p style={styles.subtitle}>{t('offers.subtitle')}</p>
                </div>
                <button style={styles.addBtn} onClick={() => navigate('/offers/add')}>
                    <Plus size={20} />
                    {t('offers.addBtn')}
                </button>
            </div>

            <div style={styles.filterBar}>
                <div style={styles.searchWrapper}>
                    <Search size={20} style={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder={t('offers.searchPlaceholder')}
                        style={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button style={styles.filterBtn}>
                        <Filter size={20} />
                    </button>
                </div>
            </div>

            <p style={styles.countText}>{t('offers.showing', { count: filteredOffers.length, total: mockOffers.length })}</p>

            <div style={styles.grid}>
                {filteredOffers.map((offer) => (
                    <div key={offer.id} style={styles.card}>
                        <div style={styles.imageWrapper}>
                            <img src={offer.image} alt={offer.title} style={styles.image} />
                            <div style={{ ...styles.badgeRow, [isRtl ? 'right' : 'left']: '16px' }}>
                                <span style={{ ...styles.badge, backgroundColor: typeColors[offer.type] }}>
                                    {offer.type}
                                </span>
                                <span style={{ ...styles.badge, backgroundColor: statusColors[offer.status] }}>
                                    {offer.status}
                                </span>
                            </div>
                        </div>
                        <div style={styles.cardContent}>
                            <h3 style={styles.offerTitle}>{offer.title}</h3>
                            <p style={styles.description}>{offer.description}</p>

                            <div style={styles.promoCodeBox}>
                                <Tag size={16} color="var(--primary)" />
                                <span style={styles.promoCodeText}>{t('offers.code')} <strong>{offer.promoCode}</strong></span>
                            </div>

                            <div style={styles.priceRow}>
                                <div style={styles.priceCol}>
                                    {offer.price === 0 ? (
                                        <span style={styles.priceValue}>{t('offers.free')}</span>
                                    ) : (
                                        <>
                                            <span style={styles.originalPrice}>AED {offer.originalPrice}</span>
                                            <span style={styles.priceValue}>AED {offer.price}</span>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div style={styles.cardActions}>
                                <button style={styles.editBtn} onClick={() => navigate(`/offers/edit/${offer.id}`)}>
                                    <Edit2 size={16} />
                                    {t('offers.edit')}
                                </button>
                                <button style={styles.deleteBtn}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    container: {
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTitle: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    title: {
        fontSize: '28px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    subtitle: {
        fontSize: '16px',
        color: 'var(--text-muted)',
    },
    addBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        backgroundColor: 'var(--primary)',
        color: '#FFF',
        border: 'none',
        padding: '12px 24px',
        borderRadius: '12px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    filterBar: {
        width: '100%',
    },
    searchWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: '12px',
        border: '1px solid var(--border)',
        padding: '0 16px',
        boxShadow: 'var(--shadow)',
    },
    searchIcon: {
        color: 'var(--text-muted)',
    },
    searchInput: {
        width: '100%',
        height: '56px',
        border: 'none',
        outline: 'none',
        paddingLeft: '12px',
        fontSize: '16px',
        color: 'var(--text-main)',
    },
    filterBtn: {
        backgroundColor: 'transparent',
        border: 'none',
        color: 'var(--primary)',
        cursor: 'pointer',
        padding: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    countText: {
        fontSize: '18px',
        fontWeight: '500',
        color: 'var(--text-muted)',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
        gap: '24px',
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: 'var(--shadow)',
        display: 'flex',
        flexDirection: 'column',
    },
    imageWrapper: {
        position: 'relative',
        height: '240px',
        width: '100%',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    statusBadge: {
        position: 'absolute',
        top: '16px',
        left: '16px',
        color: '#FFF',
        padding: '4px 12px',
        borderRadius: '8px',
        fontSize: '13px',
        fontWeight: '600',
    },
    cardContent: {
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    offerTitle: {
        fontSize: '22px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    description: {
        fontSize: '15px',
        color: 'var(--text-muted)',
        lineHeight: '1.5',
        minHeight: '45px',
    },
    pricingRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        margin: '8px 0',
    },
    prices: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    discountedPrice: {
        fontSize: '24px',
        fontWeight: '700',
        color: 'var(--primary)',
    },
    originalPrice: {
        fontSize: '16px',
        color: 'var(--text-muted)',
        textDecoration: 'line-through',
    },
    promoBadge: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        backgroundColor: '#F9FAFB',
        padding: '6px 12px',
        borderRadius: '8px',
        border: '1px solid var(--border)',
        fontSize: '13px',
        fontWeight: '600',
        color: 'var(--primary)',
    },
    cardActions: {
        display: 'flex',
        gap: '12px',
    },
    editBtn: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        backgroundColor: 'var(--primary)',
        color: '#FFF',
        border: 'none',
        padding: '12px',
        borderRadius: '12px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    deleteBtn: {
        width: '48px',
        height: '48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        border: '1.5px solid #EF4444',
        color: '#EF4444',
        borderRadius: '12px',
        cursor: 'pointer',
    }
};

export default OffersPage;
