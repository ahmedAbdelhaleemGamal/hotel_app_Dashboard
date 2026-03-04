import React from 'react';
import { User, Mail, Shield, Bell, Key } from 'lucide-react';

const ProfilePage = () => {
    const user = {
        name: 'Ahmed Mohamed',
        role: 'Super Admin',
        email: 'admin@blendhotels.com',
        avatar: 'A',
        lastLogin: 'Today, 10:04 AM'
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>My Profile</h1>
                <p style={styles.subtitle}>Manage your account settings and preferences.</p>
            </div>

            <div style={styles.content}>
                <div style={styles.profileCard}>
                    <div style={styles.avatarLarge}>{user.avatar}</div>
                    <h2 style={styles.userName}>{user.name}</h2>
                    <span style={styles.userRoleBadge}>{user.role}</span>

                    <div style={styles.divider}></div>

                    <div style={styles.infoList}>
                        <div style={styles.infoItem}>
                            <Mail size={18} style={styles.infoIcon} />
                            <div style={styles.infoText}>
                                <span style={styles.infoLabel}>Email Address</span>
                                <span style={styles.infoValue}>{user.email}</span>
                            </div>
                        </div>
                        <div style={styles.infoItem}>
                            <Shield size={18} style={styles.infoIcon} />
                            <div style={styles.infoText}>
                                <span style={styles.infoLabel}>Account Status</span>
                                <span style={{ ...styles.infoValue, color: '#22C55E' }}>Active • Super Admin Access</span>
                            </div>
                        </div>
                        <div style={styles.infoItem}>
                            <Key size={18} style={styles.infoIcon} />
                            <div style={styles.infoText}>
                                <span style={styles.infoLabel}>Last Password Change</span>
                                <span style={styles.infoValue}>2 months ago</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={styles.settingsSection}>
                    <h3 style={styles.sectionTitle}>Account Security</h3>
                    <div style={styles.settingsGrid}>
                        <button style={styles.settingsCard}>
                            <Key size={24} style={styles.settingsIcon} />
                            <div style={styles.settingsContent}>
                                <span style={styles.settingsLabel}>Change Password</span>
                                <span style={styles.settingsDesc}>Update your login credentials</span>
                            </div>
                        </button>
                        <button style={styles.settingsCard}>
                            <Shield size={24} style={styles.settingsIcon} />
                            <div style={styles.settingsContent}>
                                <span style={styles.settingsLabel}>Two-Factor Auth</span>
                                <span style={styles.settingsDesc}>Add an extra layer of security</span>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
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
    content: {
        display: 'grid',
        gridTemplateColumns: '350px 1fr',
        gap: '30px',
        alignItems: 'start',
    },
    profileCard: {
        backgroundColor: '#FFF',
        borderRadius: '16px',
        padding: '40px 30px',
        boxShadow: 'var(--shadow)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    avatarLarge: {
        width: '100px',
        height: '100px',
        borderRadius: '50px',
        backgroundColor: 'rgba(166, 139, 80, 0.1)',
        color: 'var(--primary)',
        fontSize: '40px',
        fontWeight: '800',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '20px',
    },
    userName: {
        fontSize: '20px',
        fontWeight: '700',
        color: 'var(--text-main)',
        marginBottom: '8px',
    },
    userRoleBadge: {
        padding: '6px 12px',
        backgroundColor: 'rgba(166, 139, 80, 0.08)',
        color: 'var(--primary)',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        marginBottom: '30px',
    },
    divider: {
        width: '100%',
        height: '1px',
        backgroundColor: 'var(--border)',
        marginBottom: '30px',
    },
    infoList: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    infoItem: {
        display: 'flex',
        gap: '15px',
        alignItems: 'flex-start',
    },
    infoIcon: {
        color: 'var(--text-muted)',
        marginTop: '2px',
    },
    infoText: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
    },
    infoLabel: {
        fontSize: '12px',
        color: 'var(--text-muted)',
        fontWeight: '500',
    },
    infoValue: {
        fontSize: '14px',
        fontWeight: '600',
        color: 'var(--text-main)',
    },
    settingsSection: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    sectionTitle: {
        fontSize: '18px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    settingsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '20px',
    },
    settingsCard: {
        backgroundColor: '#FFF',
        borderRadius: '12px',
        padding: '24px',
        display: 'flex',
        gap: '20px',
        alignItems: 'center',
        textAlign: 'left',
        boxShadow: 'var(--shadow)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
    },
    settingsIcon: {
        color: 'var(--primary)',
    },
    settingsContent: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    settingsLabel: {
        fontSize: '15px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    settingsDesc: {
        fontSize: '13px',
        color: 'var(--text-muted)',
    },
};

export default ProfilePage;
