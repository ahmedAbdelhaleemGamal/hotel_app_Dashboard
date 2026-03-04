import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, Eye, EyeOff } from 'lucide-react';
import { mockAdmins, roles, departments } from '../services/mock/adminsData';

const AddEditAdminPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);
    const existing = isEdit ? mockAdmins.find(a => a.id === id) : null;

    const [form, setForm] = useState({
        name: existing?.name || '',
        email: existing?.email || '',
        phone: existing?.phone || '',
        role: existing?.role || 'Staff',
        department: existing?.department || 'Front Desk',
        status: existing?.status || 'Active',
        password: '',
        confirmPassword: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleChange = e => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = e => {
        e.preventDefault();
        if (!isEdit && form.password !== form.confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        alert(isEdit ? 'Admin updated successfully!' : 'Admin created successfully!');
        navigate('/admins');
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.breadcrumbs}>
                    <span style={styles.crumbLink} onClick={() => navigate('/')}>Dashboard</span>
                    <ChevronRight size={14} />
                    <span style={styles.crumbLink} onClick={() => navigate('/admins')}>Admin Management</span>
                    <ChevronRight size={14} />
                    <span style={styles.activeCrumb}>{isEdit ? 'Edit Admin' : 'Add Admin'}</span>
                </div>
                <h1 style={styles.title}>{isEdit ? 'Edit Admin' : 'Add Admin'}</h1>
                <p style={styles.subtitle}>{isEdit ? 'Update admin account details and permissions.' : 'Create a new admin account and assign a role.'}</p>
            </div>

            <form style={styles.form} onSubmit={handleSubmit}>
                {/* Personal Info */}
                <div style={styles.card}>
                    <h2 style={styles.cardTitle}>Personal Information</h2>
                    <div style={styles.twoCol}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Full Name</label>
                            <input name="name" placeholder="e.g. Ahmed Mohamed" style={styles.input} value={form.name} onChange={handleChange} required />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Phone Number</label>
                            <input name="phone" placeholder="e.g. +971 50 123 4567" style={styles.input} value={form.phone} onChange={handleChange} />
                        </div>
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email Address</label>
                        <input name="email" type="email" placeholder="e.g. admin@blendhotels.com" style={styles.input} value={form.email} onChange={handleChange} required />
                    </div>
                </div>

                {/* Role & Access */}
                <div style={styles.card}>
                    <h2 style={styles.cardTitle}>Role & Access</h2>

                    {/* Role selector cards */}
                    <div>
                        <label style={styles.label}>Role</label>
                        <div style={styles.roleGrid}>
                            {roles.map(r => {
                                const isSelected = form.role === r;
                                const roleDesc = {
                                    'Super Admin': 'Full system access & settings',
                                    'Manager': 'Manage staff and operations',
                                    'Supervisor': 'Oversee department activities',
                                    'Staff': 'Basic operational access',
                                }[r];
                                return (
                                    <div
                                        key={r}
                                        style={{
                                            ...styles.roleCard,
                                            borderColor: isSelected ? '#A68B50' : 'var(--border)',
                                            backgroundColor: isSelected ? '#FDF9F2' : '#FFF',
                                        }}
                                        onClick={() => setForm(prev => ({ ...prev, role: r }))}
                                    >
                                        <div style={styles.roleCardTop}>
                                            <span style={{ ...styles.roleCardName, color: isSelected ? '#A68B50' : 'var(--text-main)' }}>{r}</span>
                                            <div style={{
                                                ...styles.radioCircle,
                                                borderColor: isSelected ? '#A68B50' : 'var(--border)',
                                                backgroundColor: isSelected ? '#A68B50' : 'transparent',
                                            }}>
                                                {isSelected && <div style={styles.radioDot} />}
                                            </div>
                                        </div>
                                        <p style={styles.roleCardDesc}>{roleDesc}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div style={styles.twoCol}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Department</label>
                            <select name="department" style={styles.select} value={form.department} onChange={handleChange}>
                                {departments.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Status</label>
                            <select name="status" style={styles.select} value={form.status} onChange={handleChange}>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Password */}
                {!isEdit && (
                    <div style={styles.card}>
                        <h2 style={styles.cardTitle}>Security</h2>
                        <div style={styles.twoCol}>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Password</label>
                                <div style={styles.passwordWrapper}>
                                    <input
                                        name="password" type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter password" style={{ ...styles.input, paddingRight: '48px' }}
                                        value={form.password} onChange={handleChange} required={!isEdit}
                                    />
                                    <button type="button" style={styles.eyeBtn} onClick={() => setShowPassword(p => !p)}>
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Confirm Password</label>
                                <div style={styles.passwordWrapper}>
                                    <input
                                        name="confirmPassword" type={showConfirm ? 'text' : 'password'}
                                        placeholder="Confirm password" style={{ ...styles.input, paddingRight: '48px' }}
                                        value={form.confirmPassword} onChange={handleChange} required={!isEdit}
                                    />
                                    <button type="button" style={styles.eyeBtn} onClick={() => setShowConfirm(p => !p)}>
                                        {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Actions */}
                <div style={styles.actions}>
                    <button type="submit" style={styles.submitBtn}>
                        {isEdit ? 'Save Changes' : 'Create Admin'}
                    </button>
                    <button type="button" style={styles.cancelBtn} onClick={() => navigate('/admins')}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

const styles = {
    container: { padding: '24px 48px', maxWidth: '960px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '28px' },
    header: { display: 'flex', flexDirection: 'column', gap: '6px' },
    breadcrumbs: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-muted)', marginBottom: '4px' },
    crumbLink: { cursor: 'pointer' },
    activeCrumb: { color: 'var(--text-main)', fontWeight: '600' },
    title: { fontSize: '30px', fontWeight: '700', color: 'var(--text-main)' },
    subtitle: { fontSize: '15px', color: 'var(--text-muted)' },
    form: { display: 'flex', flexDirection: 'column', gap: '24px' },
    card: {
        backgroundColor: '#FFF', padding: '36px 40px', borderRadius: '16px',
        border: '1px solid var(--border)', boxShadow: 'var(--shadow)',
        display: 'flex', flexDirection: 'column', gap: '24px',
    },
    cardTitle: { fontSize: '20px', fontWeight: '700', color: '#A68B50', marginBottom: '4px' },
    twoCol: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: '10px' },
    label: { fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' },
    input: { height: '52px', padding: '0 18px', borderRadius: '12px', border: '1.5px solid var(--border)', fontSize: '15px', backgroundColor: '#F9FAFB', outline: 'none' },
    select: { height: '52px', padding: '0 18px', borderRadius: '12px', border: '1.5px solid var(--border)', fontSize: '15px', backgroundColor: '#F9FAFB', outline: 'none', cursor: 'pointer' },
    roleGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginTop: '8px' },
    roleCard: { padding: '20px', borderRadius: '12px', border: '2px solid', cursor: 'pointer', transition: 'all 0.2s' },
    roleCardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' },
    roleCardName: { fontSize: '15px', fontWeight: '700' },
    roleCardDesc: { fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' },
    radioCircle: { width: '20px', height: '20px', borderRadius: '50%', border: '2px solid', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
    radioDot: { width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#FFF' },
    passwordWrapper: { position: 'relative' },
    eyeBtn: { position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' },
    actions: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' },
    submitBtn: { width: '420px', height: '56px', backgroundColor: '#A68B50', color: '#FFF', border: 'none', borderRadius: '30px', fontSize: '17px', fontWeight: '600', cursor: 'pointer' },
    cancelBtn: { width: '420px', height: '56px', backgroundColor: 'transparent', color: '#A68B50', border: '2px solid #A68B50', borderRadius: '30px', fontSize: '17px', fontWeight: '600', cursor: 'pointer' },
};

export default AddEditAdminPage;
