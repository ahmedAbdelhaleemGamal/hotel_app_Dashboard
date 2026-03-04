import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Edit2, Trash2, Clock, MapPin, Loader2, Filter } from 'lucide-react';
import { mockRestaurants } from '../services/mock/restaurantsData';
import { useTranslation } from 'react-i18next';

const RestaurantsPage = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const [searchTerm, setSearchTerm] = useState('');

    const statusColors = {
        'Open': 'var(--status-completed)',
        'Closed': 'var(--status-escalated)',
    };

    const pricingColors = {
        'Included': 'var(--primary)',
        'Paid': 'var(--secondary)',
    };

    const filteredRestaurants = useMemo(() => {
        return mockRestaurants.filter(r =>
            r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            r.cuisine.toLowerCase().includes(searchTerm.toLowerCase()) ||
            r.location.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.headerTitle}>
                    <h1 style={styles.title}>{t('restaurants.title')}</h1>
                    <p style={styles.subtitle}>{t('restaurants.subtitle')}</p>
                </div>
                <button style={styles.addBtn} onClick={() => navigate('/restaurants/add')}>
                    <Plus size={20} />
                    {t('restaurants.addBtn')}
                </button>
            </div>

            <div style={styles.filterBar}>
                <div style={styles.searchWrapper}>
                    <Search size={20} style={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder={t('restaurants.searchPlaceholder')}
                        style={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button style={styles.filterBtn}>
                        <Filter size={20} />
                    </button>
                </div>
            </div>

            <p style={styles.countText}>{t('restaurants.showing', { count: filteredRestaurants.length, total: mockRestaurants.length })}</p>

            <div style={styles.grid}>
                {filteredRestaurants.map((restaurant) => (
                    <div key={restaurant.id} style={styles.card}>
                        <div style={styles.imageWrapper}>
                            <img src={restaurant.image} alt={restaurant.name} style={styles.image} />
                            <div style={{ ...styles.badgeRow, [isRtl ? 'right' : 'left']: '16px' }}>
                                <span style={{ ...styles.badge, backgroundColor: pricingColors[restaurant.pricing] }}>
                                    {restaurant.pricing}
                                </span>
                                <span style={{ ...styles.badge, backgroundColor: statusColors[restaurant.status] }}>
                                    {restaurant.status}
                                </span>
                            </div>
                        </div>
                        <div style={styles.cardContent}>
                            <h3 style={styles.restaurantName}>{restaurant.name}</h3>
                            <p style={styles.cuisine}>{restaurant.cuisine}</p>
                            <p style={styles.description}>{restaurant.description}</p>

                            <div style={styles.infoRow}>
                                <Clock size={16} color="var(--primary)" />
                                <span style={styles.infoText}>{restaurant.hours}</span>
                            </div>

                            <div style={styles.infoRow}>
                                <MapPin size={16} color="var(--primary)" />
                                <span style={styles.infoText}>{restaurant.location}</span>
                            </div>

                            <div style={styles.cardActions}>
                                <button style={styles.editBtn} onClick={() => navigate(`/restaurants/edit/${restaurant.id}`)}>
                                    <Edit2 size={16} />
                                    {t('restaurants.edit')}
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
    badgeRow: {
        position: 'absolute',
        top: '16px',
        left: '16px',
        display: 'flex',
        gap: '8px',
    },
    badge: {
        padding: '6px 16px',
        borderRadius: '20px',
        color: '#FFF',
        fontSize: '14px',
        fontWeight: '600',
    },
    cardContent: {
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    restaurantName: {
        fontSize: '22px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    cuisine: {
        fontSize: '16px',
        color: 'var(--primary)',
        fontWeight: '600',
        marginBottom: '4px',
    },
    description: {
        fontSize: '14px',
        color: 'var(--text-muted)',
        lineHeight: '1.6',
        marginBottom: '8px',
    },
    infoRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    infoText: {
        fontSize: '15px',
        color: 'var(--text-muted)',
        fontWeight: '500',
    },
    cardActions: {
        display: 'flex',
        gap: '12px',
        marginTop: '12px',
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

export default RestaurantsPage;
