import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Bell, User, Menu, LogOut, Settings, Globe, Loader } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const mockNotifications = [
    { id: 1, title: 'New Service Request', time: '5m ago', unread: true },
    { id: 2, title: 'SLA Warning: Room 302', time: '1h ago', unread: true },
    { id: 3, title: 'Daily Report Ready', time: '2h ago', unread: false },
];

const Header = ({ onToggleSidebar, isSidebarOpen }) => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const [searchParams] = useSearchParams();
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');

    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const notificationRef = useRef(null);
    const profileRef = useRef(null);
    const unreadCount = mockNotifications.filter(n => n.unread).length;

    const isRtl = i18n.language === 'ar';

    useEffect(() => {
        setSearchQuery(searchParams.get('q') || '');
    }, [searchParams]);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setShowProfile(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle language change and RTL/LTR
    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/service-requests?q=${encodeURIComponent(searchQuery.trim())}`);
        } else {
            navigate('/service-requests');
        }
    };

    const handleNotificationClick = (id) => {
        setShowNotifications(false);
        if (id === 2) {
            navigate('/service-requests?q=302');
        } else {
            navigate('/service-requests');
        }
    };

    const handleLogout = () => {
        setIsLoggingOut(true);
        setTimeout(() => {
            localStorage.removeItem('isAuthenticated');
            window.location.href = '/login';
        }, 800);
    };

    return (
        <header style={styles.header}>
            <div style={styles.leftSection}>
                {!isSidebarOpen && (
                    <button onClick={onToggleSidebar} style={styles.menuBtn}>
                        <Menu size={24} />
                    </button>
                )}

                {/* Search Bar */}
                <form onSubmit={handleSearch} style={styles.searchForm}>
                    <Search size={20} style={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder={t('header.searchPlaceholder', 'Search by Room Number, Guest Name, or Request ID...')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={styles.searchInput}
                    />
                </form>
            </div>

            <div style={styles.rightSection}>
                {/* Language Switcher */}
                <div style={styles.langSwitcher}>
                    <Globe size={16} style={styles.langGlobe} />
                    <button
                        onClick={() => changeLanguage('en')}
                        style={styles.langBtn(i18n.language === 'en')}
                    >
                        EN
                    </button>
                    <button
                        onClick={() => changeLanguage('ar')}
                        style={styles.langBtn(i18n.language === 'ar')}
                    >
                        عربي
                    </button>
                </div>

                {/* Notifications */}
                <div style={styles.notificationContainer} ref={notificationRef}>
                    <button
                        style={styles.notificationBtn}
                        onClick={() => {
                            setShowNotifications(!showNotifications);
                            setShowProfile(false);
                        }}
                    >
                        <Bell size={24} />
                        {unreadCount > 0 && (
                            <span style={styles.badge}></span>
                        )}
                    </button>

                    {showNotifications && (
                        <div style={styles.dropdownMenu}>
                            <div style={styles.dropdownHeader}>
                                <h3 style={styles.dropdownTitle}>{t('sidebar.notifications', 'Notifications')}</h3>
                                <span style={styles.unreadTag}>{unreadCount} New</span>
                            </div>
                            <div style={styles.notifList}>
                                {mockNotifications.map(notification => (
                                    <button
                                        key={notification.id}
                                        onClick={() => handleNotificationClick(notification.id)}
                                        style={styles.notifItem(notification.unread)}
                                    >
                                        <p style={styles.notifItemTitle(notification.unread)}>{notification.title}</p>
                                        <p style={styles.notifItemTime}>{notification.time}</p>
                                    </button>
                                ))}
                            </div>
                            <div style={{ padding: '8px', borderTop: '1px solid #E5E7EB' }}>
                                <button
                                    onClick={() => navigate('/notifications')}
                                    style={styles.viewAllBtn}
                                >
                                    View all
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div style={styles.divider}></div>

                {/* Profile */}
                <div style={styles.notificationContainer} ref={profileRef}>
                    <button
                        style={styles.profileBtn}
                        onClick={() => {
                            setShowProfile(!showProfile);
                            setShowNotifications(false);
                        }}
                    >
                        <div style={styles.profileInfo(isRtl)}>
                            <span style={styles.profileName}>Admin User</span>
                            <div style={styles.roleBadge}>
                                {t('header.roles.superAdmin')}
                            </div>
                        </div>
                        <div style={styles.avatar}>
                            A
                        </div>
                    </button>

                    {showProfile && (
                        <div style={{ ...styles.dropdownMenu, width: '224px' }}>
                            <button
                                onClick={() => navigate('/profile')}
                                style={styles.dropdownItem}
                            >
                                <User size={16} />
                                {t('header.myProfile', 'My Profile')}
                            </button>
                            <button
                                onClick={() => navigate('/settings')}
                                style={styles.dropdownItem}
                            >
                                <Settings size={16} />
                                {t('header.settings', 'Settings')}
                            </button>
                            <div style={styles.dropdownDivider}></div>
                            <button
                                onClick={handleLogout}
                                disabled={isLoggingOut}
                                style={{ ...styles.dropdownItem, ...styles.dropdownItemLogout, opacity: isLoggingOut ? 0.5 : 1 }}
                            >
                                {isLoggingOut ? <Loader size={16} /> : <LogOut size={16} />}
                                {isLoggingOut ? 'Logging out...' : t('header.logout', 'Logout')}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

const styles = {
    header: {
        height: '80px',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E5E7EB',
        padding: '0 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 50,
    },
    leftSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        flex: 1,
    },
    menuBtn: {
        padding: '8px',
        borderRadius: '8px',
        color: '#A68B50',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    searchForm: {
        flex: 1,
        maxWidth: '42rem',
        position: 'relative',
    },
    searchIcon: {
        position: 'absolute',
        insetInlineStart: '16px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: '#9CA3AF',
    },
    searchInput: {
        width: '100%',
        height: '48px',
        paddingInlineStart: '48px',
        paddingInlineEnd: '16px',
        backgroundColor: '#F9FAFB',
        border: '1px solid #E5E7EB',
        borderRadius: '12px',
        fontSize: '15px',
        outline: 'none',
        color: '#111827',
        transition: 'border-color 0.2s, box-shadow 0.2s',
    },
    rightSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
    },
    langSwitcher: {
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        backgroundColor: '#F9FAFB',
        padding: '4px',
        borderRadius: '8px',
        border: '1px solid #E5E7EB',
    },
    langGlobe: {
        color: '#6B7280',
        marginInlineStart: '8px',
        marginInlineEnd: '4px',
    },
    langBtn: (isActive) => ({
        padding: '6px 12px',
        fontSize: '12px',
        borderRadius: '6px',
        fontWeight: 'bold',
        cursor: 'pointer',
        border: 'none',
        transition: 'all 0.2s',
        backgroundColor: isActive ? '#FFFFFF' : 'transparent',
        color: isActive ? '#111827' : '#6B7280',
        boxShadow: isActive ? '0 1px 2px 0 rgba(0, 0, 0, 0.05)' : 'none',
    }),
    notificationContainer: {
        position: 'relative',
    },
    notificationBtn: {
        position: 'relative',
        padding: '8px',
        color: '#6B7280',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    badge: {
        position: 'absolute',
        top: '6px',
        insetInlineEnd: '8px',
        width: '10px',
        height: '10px',
        backgroundColor: '#EF4444',
        borderRadius: '50%',
        border: '2px solid #FFFFFF',
    },
    dropdownMenu: {
        position: 'absolute',
        insetInlineEnd: 0,
        marginTop: '12px',
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        border: '1px solid #E5E7EB',
        overflow: 'hidden',
        padding: '8px 0',
        zIndex: 60,
        width: '320px',
        transformOrigin: 'top right',
    },
    dropdownHeader: {
        padding: '12px 20px',
        borderBottom: '1px solid #E5E7EB',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    dropdownTitle: {
        fontWeight: 'bold',
        color: '#111827',
        fontSize: '14px',
        margin: 0,
    },
    unreadTag: {
        backgroundColor: '#FEF3C7',
        color: '#D97706',
        fontSize: '12px',
        fontWeight: 'bold',
        padding: '2px 8px',
        borderRadius: '9999px',
    },
    notifList: {
        maxHeight: '320px',
        overflowY: 'auto',
    },
    notifItem: (unread) => ({
        width: '100%',
        textAlign: 'start',
        padding: '12px 20px',
        backgroundColor: unread ? '#FFFFFF' : '#F9FAFB',
        border: 'none',
        borderInlineStart: `4px solid ${unread ? '#A68B50' : 'transparent'}`,
        cursor: 'pointer',
        transition: 'background-color 0.2s',
    }),
    notifItemTitle: (unread) => ({
        fontSize: '14px',
        fontWeight: unread ? '600' : '400',
        color: unread ? '#111827' : '#4B5563',
        margin: 0,
    }),
    notifItemTime: {
        fontSize: '12px',
        color: '#9CA3AF',
        marginTop: '4px',
        margin: 0,
    },
    viewAllBtn: {
        width: '100%',
        padding: '8px',
        fontSize: '14px',
        fontWeight: '600',
        color: '#A68B50',
        backgroundColor: 'transparent',
        border: 'none',
        cursor: 'pointer',
        textAlign: 'center',
    },
    divider: {
        width: '1px',
        height: '32px',
        backgroundColor: '#E5E7EB',
    },
    profileBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: 0,
    },
    profileInfo: (isRtl) => ({
        display: 'flex',
        flexDirection: 'column',
        alignItems: isRtl ? 'flex-start' : 'flex-end',
    }),
    profileName: {
        fontSize: '14px',
        fontWeight: 'bold',
        color: '#111827',
    },
    roleBadge: {
        fontSize: '10px',
        fontWeight: '700',
        color: 'var(--primary)',
        backgroundColor: '#FCF7ED',
        padding: '2px 8px',
        borderRadius: '6px',
        border: '1px solid #F0E6D2',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        marginTop: '2px',
        display: 'inline-block',
    },
    avatar: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: '#A68B50',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: '16px',
    },
    dropdownItem: {
        width: '100%',
        textAlign: 'start',
        padding: '10px 20px',
        fontSize: '14px',
        fontWeight: '500',
        color: '#4B5563',
        backgroundColor: 'transparent',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    dropdownItemLogout: {
        color: '#EF4444',
    },
    dropdownDivider: {
        height: '1px',
        backgroundColor: '#E5E7EB',
        margin: '4px 0',
    }
};

export default Header;
