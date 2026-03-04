import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Send } from 'lucide-react';

const AddEditNotificationPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        message: '',
        deepLink: '',
        targetAudience: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Sending notification:', formData);
        // Simulate push success
        alert('Push Notification Sent Successfully!');
        navigate('/notifications');
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.breadcrumbs}>
                    <span onClick={() => navigate('/')} style={styles.breadcrumbLink}>Dashboard</span>
                    <ChevronRight size={14} />
                    <span onClick={() => navigate('/notifications')} style={styles.breadcrumbLink}>Notifications</span>
                    <ChevronRight size={14} />
                    <span style={styles.activeBreadcrumb}>Send Notification</span>
                </div>
                <h1 style={styles.title}>Send Notification</h1>
            </div>

            <form style={styles.formContainer} onSubmit={handleSubmit}>
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>Notification Details</h2>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Title</label>
                        <input
                            type="text"
                            name="title"
                            placeholder="Enter title (e.g., SUMMER25)"
                            style={styles.input}
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Message</label>
                        <textarea
                            name="message"
                            placeholder="Enter your notification message ..."
                            style={styles.textarea}
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Deep Link</label>
                        <input
                            type="text"
                            name="deepLink"
                            placeholder="e.g., Link to: /features/new"
                            style={styles.input}
                            value={formData.deepLink}
                            onChange={handleChange}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Target Audience</label>
                        <select
                            name="targetAudience"
                            style={styles.select}
                            value={formData.targetAudience}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled>Select target audience</option>
                            <option value="All Guests">All Guests</option>
                            <option value="Premium Members">Premium Members</option>
                            <option value="In-House Guests">In-House Guests</option>
                            <option value="Check-ins Today">Check-ins Today</option>
                        </select>
                    </div>
                </div>

                <div style={styles.actionButtons}>
                    <button type="submit" style={styles.sendBtn}>
                        Send Notification
                    </button>
                    <button type="button" style={styles.cancelBtn} onClick={() => navigate('/notifications')}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

const styles = {
    container: {
        padding: '24px 48px',
        maxWidth: '1000px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
    },
    header: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    breadcrumbs: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '14px',
        color: 'var(--text-muted)',
    },
    breadcrumbLink: {
        cursor: 'pointer',
        ':hover': { color: 'var(--primary)' }
    },
    activeBreadcrumb: {
        color: 'var(--text-main)',
        fontWeight: '500',
    },
    title: {
        fontSize: '32px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    formContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
    },
    section: {
        backgroundColor: '#FFF',
        padding: '40px',
        borderRadius: '16px',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow)',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    sectionTitle: {
        fontSize: '22px',
        fontWeight: '700',
        color: 'var(--primary)',
        marginBottom: '8px',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    label: {
        fontSize: '16px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    input: {
        height: '60px',
        padding: '0 20px',
        borderRadius: '12px',
        border: '1.5px solid var(--border)',
        fontSize: '16px',
        backgroundColor: '#F9FAFB',
        outline: 'none',
        transition: 'border-color 0.2s',
        ':focus': { borderColor: 'var(--primary)' }
    },
    textarea: {
        height: '160px',
        padding: '20px',
        borderRadius: '12px',
        border: '1.5px solid var(--border)',
        fontSize: '16px',
        backgroundColor: '#F9FAFB',
        outline: 'none',
        resize: 'none',
        transition: 'border-color 0.2s',
        ':focus': { borderColor: 'var(--primary)' }
    },
    select: {
        height: '60px',
        padding: '0 20px',
        borderRadius: '12px',
        border: '1.5px solid var(--border)',
        fontSize: '16px',
        backgroundColor: '#F9FAFB',
        outline: 'none',
        cursor: 'pointer',
    },
    actionButtons: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
    },
    sendBtn: {
        width: '450px',
        height: '60px',
        backgroundColor: 'var(--primary)',
        color: '#FFF',
        border: 'none',
        borderRadius: '30px',
        fontSize: '18px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
    },
    cancelBtn: {
        width: '450px',
        height: '60px',
        backgroundColor: 'transparent',
        color: 'var(--primary)',
        border: '2px solid var(--primary)',
        borderRadius: '30px',
        fontSize: '18px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s',
    }
};

export default AddEditNotificationPage;
