import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const mockGuests = [
    { id: 'GS-1001', fullName: 'Ahmed Mohamed', email: 'ahmed@email.com', phone: '+971 50 123 4567', roomNumber: '302', checkInDate: '2026-03-01', checkOutDate: '2026-03-07', gender: 'Male', idNumber: 'ID123456', bookingType: 'Online', roomCode: 'RM-302', virfLink: 'https://verify.com/123', language: 'Arabic', parentId: '', age: 30, password: '' },
];

const AddEditGuestPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const parentIdFromUrl = searchParams.get('parentId') || '';

    const isEdit = Boolean(id);
    const existing = isEdit ? mockGuests.find(g => g.id === id) : null;
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const ChevronDir = isRtl ? ChevronLeft : ChevronRight;

    const [form, setForm] = useState({
        fullName: existing?.fullName || '',
        phone: existing?.phone || '',
        email: existing?.email || '',
        password: existing?.password || '',
        gender: existing?.gender || 'Male',
        idNumber: existing?.idNumber || '',
        bookingType: existing?.bookingType || 'Online',
        roomNumber: existing?.roomNumber || '',
        checkInDate: existing?.checkInDate || '',
        checkOutDate: existing?.checkOutDate || '',
        roomCode: existing?.roomCode || '',
        virfLink: existing?.virfLink || '',
        language: existing?.language || 'English',
        parentId: existing?.parentId || parentIdFromUrl,
        age: existing?.age || '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        // 1. Convert Arabic numbers (١٢٣) to English numbers (123)
        const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
        let updatedValue = value.replace(/[٠-٩]/g, (w) => arabicNumbers.indexOf(w));

        // 2. Restrict specific fields to only allow numbers (no characters)
        const strictlyNumericFields = ['age', 'roomNumber', 'idNumber'];
        if (strictlyNumericFields.includes(name)) {
            updatedValue = updatedValue.replace(/[^0-9]/g, '');
        }

        // 3. Special handling for phone (only digits and optionally +)
        if (name === 'phone') {
            updatedValue = updatedValue.replace(/[^0-9+]/g, '');
        }

        setForm(prev => ({ ...prev, [name]: updatedValue }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(isEdit ? t('guests.form.updateSuccess') : t('guests.form.createSuccess'));
        navigate('/guests');
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.breadcrumbs}>
                    <span onClick={() => navigate('/')} style={styles.breadcrumbLink}>{t('sidebar.dashboard')}</span>
                    <ChevronDir size={14} />
                    <span onClick={() => navigate('/guests')} style={styles.breadcrumbLink}>{t('sidebar.guests')}</span>
                    <ChevronDir size={14} />
                    <span style={styles.activeCrumb}>{isEdit ? t('guests.form.editTitle') : t('guests.form.addTitle')}</span>
                </div>
                <h1 style={styles.title}>{isEdit ? t('guests.form.editTitle') : t('guests.form.addTitle')}</h1>
                <p style={styles.subtitle}>{isEdit ? t('guests.form.editSubtitle') : t('guests.form.addSubtitle')}</p>
                {form.parentId && (
                    <div style={styles.subGuestIndicator}>
                        {t('guests.form.subGuestFor')} <span style={{ fontWeight: '700' }}>#{form.parentId}</span>
                    </div>
                )}
            </div>

            <form style={styles.form} onSubmit={handleSubmit}>
                <div style={styles.card}>
                    <h2 style={styles.sectionTitle}>{t('guests.form.personalInfo')}</h2>
                    <div style={styles.twoCol}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.fullName')}</label>
                            <input name="fullName" placeholder={t('guests.form.fullNamePlaceholder')} style={styles.input} value={form.fullName} onChange={handleChange} required />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.idNumber')}</label>
                            <input name="idNumber" placeholder={t('guests.form.idNumberPlaceholder')} style={styles.input} value={form.idNumber} onChange={handleChange} />
                        </div>
                    </div>
                    <div style={styles.twoCol}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.age')}</label>
                            <input name="age" type="text" inputMode="numeric" placeholder={t('guests.form.agePlaceholder')} style={styles.input} value={form.age} onChange={handleChange} />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.gender')}</label>
                            <select name="gender" style={styles.select} value={form.gender} onChange={handleChange}>
                                <option value="Male">{t('guests.form.genderMale')}</option>
                                <option value="Female">{t('guests.form.genderFemale')}</option>
                                <option value="Other">{t('guests.form.genderOther')}</option>
                            </select>
                        </div>
                    </div>
                    <div style={styles.twoCol}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.phone')}</label>
                            <input name="phone" placeholder={t('guests.form.phonePlaceholder')} style={styles.input} value={form.phone} onChange={handleChange} />
                        </div>
                    </div>
                </div>

                <div style={styles.card}>
                    <h2 style={styles.sectionTitle}>{t('guests.form.accountDetails')}</h2>
                    <div style={styles.twoCol}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.email')}</label>
                            <input name="email" type="email" placeholder={t('guests.form.emailPlaceholder')} style={styles.input} value={form.email} onChange={handleChange} required />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.password')}</label>
                            <input name="password" type="password" placeholder="••••••••" style={styles.input} value={form.password} onChange={handleChange} required />
                        </div>
                    </div>
                    <div style={styles.twoCol}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.preferredLanguage')}</label>
                            <select name="language" style={styles.select} value={form.language} onChange={handleChange}>
                                <option value="English">{t('guests.form.langEnglish')}</option>
                                <option value="Arabic">{t('guests.form.langArabic')}</option>
                            </select>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.virfLink')}</label>
                            <input name="virfLink" placeholder={t('guests.form.virfLinkPlaceholder')} style={styles.input} value={form.virfLink} onChange={handleChange} />
                        </div>
                    </div>
                </div>

                <div style={styles.card}>
                    <h2 style={styles.sectionTitle}>{t('guests.form.stayDetails')}</h2>
                    <div style={styles.twoCol}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.roomNumber')}</label>
                            <input name="roomNumber" placeholder={t('guests.form.roomNumberPlaceholder')} style={styles.input} value={form.roomNumber} onChange={handleChange} required />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.roomCode')}</label>
                            <input name="roomCode" placeholder={t('guests.form.roomCodePlaceholder')} style={styles.input} value={form.roomCode} onChange={handleChange} />
                        </div>
                    </div>
                    <div style={styles.twoCol}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.checkInDate')}</label>
                            <input name="checkInDate" type="date" style={styles.input} value={form.checkInDate} onChange={handleChange} required />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.checkOutDate')}</label>
                            <input name="checkOutDate" type="date" style={styles.input} value={form.checkOutDate} onChange={handleChange} required />
                        </div>
                    </div>
                    <div style={styles.twoCol}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('guests.form.bookingType')}</label>
                            <select name="bookingType" style={styles.select} value={form.bookingType} onChange={handleChange}>
                                <option value="Online">{t('guests.form.typeOnline')}</option>
                                <option value="Walk-in">{t('guests.form.typeWalkIn')}</option>
                                <option value="Corporate">{t('guests.form.typeCorporate')}</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div style={styles.actions}>
                    <button type="submit" style={styles.submitBtn}>
                        {isEdit ? t('guests.form.saveChanges') : t('guests.form.createGuestBtn')}
                    </button>
                    <button type="button" style={styles.cancelBtn} onClick={() => navigate('/guests')}>
                        {t('guests.form.cancel')}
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
        gap: '28px',
    },
    header: { display: 'flex', flexDirection: 'column', gap: '6px' },
    breadcrumbs: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-muted)', marginBottom: '4px' },
    breadcrumbLink: { cursor: 'pointer' },
    activeCrumb: { color: 'var(--text-main)', fontWeight: '600' },
    title: { fontSize: '30px', fontWeight: '700', color: 'var(--text-main)' },
    subtitle: { fontSize: '15px', color: 'var(--text-muted)' },
    subGuestIndicator: {
        marginTop: '8px',
        padding: '8px 16px',
        backgroundColor: 'rgba(166,139,80,0.1)',
        color: 'var(--primary)',
        borderRadius: '8px',
        fontSize: '14px',
        width: 'fit-content',
        border: '1px solid rgba(166,139,80,0.2)'
    },
    form: { display: 'flex', flexDirection: 'column', gap: '24px' },
    card: {
        backgroundColor: '#FFF',
        padding: '36px 40px',
        borderRadius: '16px',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow)',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    sectionTitle: { fontSize: '20px', fontWeight: '700', color: 'var(--primary)', marginBottom: '8px' },
    twoCol: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '24px' },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: '10px' },
    label: { fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' },
    input: {
        height: '56px', padding: '0 18px', borderRadius: '12px',
        border: '1.5px solid var(--border)', fontSize: '15px',
        backgroundColor: '#F9FAFB', outline: 'none',
    },
    select: {
        height: '56px', padding: '0 18px', borderRadius: '12px',
        border: '1.5px solid var(--border)', fontSize: '15px',
        backgroundColor: '#F9FAFB', outline: 'none', cursor: 'pointer',
    },
    actions: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' },
    submitBtn: {
        width: '420px', height: '58px',
        backgroundColor: 'var(--primary)', color: '#FFF',
        border: 'none', borderRadius: '30px',
        fontSize: '18px', fontWeight: '600', cursor: 'pointer',
    },
    cancelBtn: {
        width: '420px', height: '58px',
        backgroundColor: 'transparent', color: 'var(--primary)',
        border: '2px solid var(--primary)', borderRadius: '30px',
        fontSize: '18px', fontWeight: '600', cursor: 'pointer',
    },
};

export default AddEditGuestPage;
