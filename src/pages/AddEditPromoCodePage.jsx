import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, Save } from 'lucide-react';
import { mockPromos } from '../services/mock/promosData';

const AddEditPromoCodePage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;

    const existingPromo = isEdit ? mockPromos.find(p => p.id === id) : null;

    const [formData, setFormData] = useState({
        code: existingPromo?.code || '',
        type: existingPromo?.type || 'Percentage',
        value: existingPromo?.value || '',
        usage: existingPromo?.usage || 0,
        limit: existingPromo?.limit || '',
        validFrom: existingPromo?.validFrom || '',
        validUntil: existingPromo?.validUntil || '',
        description: existingPromo?.description || '',
        status: existingPromo?.status || 'Active'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Saving promo code:', formData);
        navigate('/promo-codes');
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.breadcrumbs}>
                    <span onClick={() => navigate('/')} style={styles.breadcrumbLink}>Dashboard</span>
                    <ChevronRight size={14} />
                    <span onClick={() => navigate('/promo-codes')} style={styles.breadcrumbLink}>Promo Codes</span>
                    <ChevronRight size={14} />
                    <span style={styles.activeBreadcrumb}>{isEdit ? `Edit ${existingPromo?.code} Code` : 'Create Promo Code'}</span>
                </div>
                <h1 style={styles.title}>{isEdit ? `Edit ${existingPromo?.code} Code` : 'Create Promo Code'}</h1>
            </div>

            <form style={styles.formContainer} onSubmit={handleSubmit}>
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>Code Details</h2>

                    <div style={styles.grid}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Promo Code</label>
                            <input
                                type="text"
                                name="code"
                                placeholder="SPAWELL"
                                style={styles.input}
                                value={formData.code}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Usage Limit</label>
                            <input
                                type="number"
                                name="limit"
                                placeholder="100"
                                style={styles.input}
                                value={formData.limit}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Discount Type</label>
                            <select
                                name="type"
                                style={styles.select}
                                value={formData.type}
                                onChange={handleChange}
                            >
                                <option value="Percentage">Percentage (%)</option>
                                <option value="Fixed Amount">Fixed Amount ($)</option>
                            </select>
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Discount Value</label>
                            <input
                                type="text"
                                name="value"
                                placeholder="44%"
                                style={styles.input}
                                value={formData.value}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Valid From</label>
                            <input
                                type="date"
                                name="validFrom"
                                style={styles.input}
                                value={formData.validFrom}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Valid Until</label>
                            <input
                                type="date"
                                name="validUntil"
                                style={styles.input}
                                value={formData.validUntil}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div style={styles.inputGroupFull}>
                            <label style={styles.label}>Status</label>
                            <select
                                name="status"
                                style={styles.select}
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="Expired">Expired</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div style={styles.actionButtons}>
                    <button type="submit" style={styles.saveBtn}>
                        {isEdit ? 'Edit Promo Code' : 'Create Promo Code'}
                    </button>
                    <button type="button" style={styles.cancelBtn} onClick={() => navigate('/promo-codes')}>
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
        maxWidth: '1100px',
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
        padding: '32px',
        borderRadius: '16px',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow)',
    },
    sectionTitle: {
        fontSize: '20px',
        fontWeight: '700',
        color: 'var(--primary)',
        marginBottom: '24px',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '24px',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    inputGroupFull: {
        gridColumn: '1 / span 2',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    label: {
        fontSize: '16px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    input: {
        height: '56px',
        padding: '0 16px',
        borderRadius: '12px',
        border: '1.5px solid var(--border)',
        fontSize: '16px',
        backgroundColor: '#F9FAFB',
        outline: 'none',
    },
    select: {
        height: '56px',
        padding: '0 16px',
        borderRadius: '12px',
        border: '1.5px solid var(--border)',
        fontSize: '16px',
        backgroundColor: '#F9FAFB',
        outline: 'none',
    },
    actionButtons: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
        marginTop: '16px',
    },
    saveBtn: {
        width: '400px',
        height: '56px',
        backgroundColor: 'var(--primary)',
        color: '#FFF',
        border: 'none',
        borderRadius: '28px',
        fontSize: '18px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    cancelBtn: {
        width: '400px',
        height: '56px',
        backgroundColor: 'transparent',
        color: 'var(--primary)',
        border: '1.5px solid var(--primary)',
        borderRadius: '28px',
        fontSize: '18px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s',
    }
};

export default AddEditPromoCodePage;
