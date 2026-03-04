import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Save, Image as ImageIcon, Calendar, Tag, DollarSign, Type } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { mockOffers } from '../services/mock/offersData';

const AddEditOfferPage = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const { id } = useParams();
    const isEdit = !!id;

    const existingOffer = isEdit ? mockOffers.find(o => o.id === id) : null;

    const [formData, setFormData] = useState({
        title: existingOffer?.title || '',
        promoCode: existingOffer?.promoCode || '',
        validFrom: existingOffer?.validFrom || '',
        validUntil: existingOffer?.validUntil || '',
        originalPrice: existingOffer?.originalPrice || '',
        discountedPrice: existingOffer?.discountedPrice || '',
        image: existingOffer?.image || '',
        description: existingOffer?.description || ''
    });

    const handleChange = (e) => {
        let { name, value } = e.target;

        // Arabic to English number conversion
        const arabicNumbers = [/'٠'/g, /'١'/g, /'٢'/g, /'٣'/g, /'٤'/g, /'٥'/g, /'٦'/g, /'٧'/g, /'٨'/g, /'٩'/g];
        const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

        arabicDigits.forEach((digit, index) => {
            const regex = new RegExp(digit, 'g');
            value = value.replace(regex, index.toString());
        });

        // Restricted numeric input for price fields
        if (['originalPrice', 'discountedPrice'].includes(name)) {
            // Allow only numbers and one decimal point
            value = value.replace(/[^0-9.]/g, '');
            // Prevent multiple decimal points
            const parts = value.split('.');
            if (parts.length > 2) value = parts[0] + '.' + parts.slice(1).join('');
        }

        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Saving offer:', formData);
        navigate('/offers');
    };

    return (
        <div style={{ ...styles.container, direction: isRtl ? 'rtl' : 'ltr' }}>
            <div style={styles.topBar}>
                <button onClick={() => navigate('/offers')} style={styles.backLink}>
                    <ChevronLeft size={20} style={{ transform: isRtl ? 'rotate(180deg)' : 'none' }} />
                    {t('offers.form.backToOffers')}
                </button>
                <div style={styles.actions}>
                    <button onClick={() => navigate('/offers')} style={styles.cancelBtn}>{t('offers.form.cancel')}</button>
                    <button onClick={handleSubmit} style={styles.saveBtn}>
                        <Save size={18} />
                        {isEdit ? t('offers.form.updateOffer') : t('offers.form.createOffer')}
                    </button>
                </div>
            </div>

            <div style={styles.header}>
                <h1 style={styles.title}>{isEdit ? `${t('offers.form.editTitle')}: ${existingOffer?.title}` : t('offers.form.addTitle')}</h1>
                <p style={styles.subtitle}>{isEdit ? t('offers.form.editSubtitle') : t('offers.form.addSubtitle')}</p>
            </div>

            <form style={styles.form} onSubmit={handleSubmit}>
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>{t('offers.form.sectionTitle')}</h2>

                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('offers.form.offerTitle')}</label>
                            <div style={styles.inputWrapper}>
                                <Type size={18} style={{ ...styles.inputIcon, [isRtl ? 'right' : 'left']: '16px', [isRtl ? 'left' : 'right']: 'auto' }} />
                                <input
                                    type="text"
                                    name="title"
                                    placeholder={t('offers.form.offerTitlePlaceholder')}
                                    style={{ ...styles.input, [isRtl ? 'paddingRight' : 'paddingLeft']: '48px', [isRtl ? 'paddingLeft' : 'paddingRight']: '16px' }}
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('offers.form.promoCode')}</label>
                            <div style={styles.inputWrapper}>
                                <Tag size={18} style={{ ...styles.inputIcon, [isRtl ? 'right' : 'left']: '16px', [isRtl ? 'left' : 'right']: 'auto' }} />
                                <input
                                    type="text"
                                    name="promoCode"
                                    placeholder={t('offers.form.promoCodePlaceholder')}
                                    style={{ ...styles.input, [isRtl ? 'paddingRight' : 'paddingLeft']: '48px', [isRtl ? 'paddingLeft' : 'paddingRight']: '16px' }}
                                    value={formData.promoCode}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('offers.form.validFrom')}</label>
                            <div style={styles.inputWrapper}>
                                <Calendar size={18} style={{ ...styles.inputIcon, [isRtl ? 'right' : 'left']: '16px', [isRtl ? 'left' : 'right']: 'auto' }} />
                                <input
                                    type="date"
                                    name="validFrom"
                                    style={{ ...styles.input, [isRtl ? 'paddingRight' : 'paddingLeft']: '48px', [isRtl ? 'paddingLeft' : 'paddingRight']: '16px' }}
                                    value={formData.validFrom}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('offers.form.validUntil')}</label>
                            <div style={styles.inputWrapper}>
                                <Calendar size={18} style={{ ...styles.inputIcon, [isRtl ? 'right' : 'left']: '16px', [isRtl ? 'left' : 'right']: 'auto' }} />
                                <input
                                    type="date"
                                    name="validUntil"
                                    style={{ ...styles.input, [isRtl ? 'paddingRight' : 'paddingLeft']: '48px', [isRtl ? 'paddingLeft' : 'paddingRight']: '16px' }}
                                    value={formData.validUntil}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('offers.form.originalPrice')}</label>
                            <div style={styles.inputWrapper}>
                                <DollarSign size={18} style={{ ...styles.inputIcon, [isRtl ? 'right' : 'left']: '16px', [isRtl ? 'left' : 'right']: 'auto' }} />
                                <input
                                    type="text"
                                    inputMode="decimal"
                                    name="originalPrice"
                                    placeholder={t('offers.form.originalPricePlaceholder')}
                                    style={{ ...styles.input, [isRtl ? 'paddingRight' : 'paddingLeft']: '48px', [isRtl ? 'paddingLeft' : 'paddingRight']: '16px' }}
                                    value={formData.originalPrice}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>{t('offers.form.discountedPrice')}</label>
                            <div style={styles.inputWrapper}>
                                <DollarSign size={18} style={{ ...styles.inputIcon, [isRtl ? 'right' : 'left']: '16px', [isRtl ? 'left' : 'right']: 'auto' }} />
                                <input
                                    type="text"
                                    inputMode="decimal"
                                    name="discountedPrice"
                                    placeholder={t('offers.form.discountedPricePlaceholder')}
                                    style={{ ...styles.input, [isRtl ? 'paddingRight' : 'paddingLeft']: '48px', [isRtl ? 'paddingLeft' : 'paddingRight']: '16px' }}
                                    value={formData.discountedPrice}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>{t('offers.form.offerImage')}</label>
                        <div style={styles.inputWrapper}>
                            <ImageIcon size={18} style={{ ...styles.inputIcon, [isRtl ? 'right' : 'left']: '16px', [isRtl ? 'left' : 'right']: 'auto' }} />
                            <input
                                type="text"
                                name="image"
                                placeholder={t('offers.form.offerImagePlaceholder')}
                                style={{ ...styles.input, [isRtl ? 'paddingRight' : 'paddingLeft']: '48px', [isRtl ? 'paddingLeft' : 'paddingRight']: '16px' }}
                                value={formData.image}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>{t('offers.form.description')}</label>
                        <textarea
                            name="description"
                            placeholder={t('offers.form.descriptionPlaceholder')}
                            style={styles.textarea}
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>
            </form>
        </div>
    );
};

const styles = {
    container: {
        padding: '24px 48px',
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
    },
    topBar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    backLink: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        backgroundColor: 'transparent',
        border: 'none',
        color: 'var(--text-muted)',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    actions: {
        display: 'flex',
        gap: '12px',
    },
    cancelBtn: {
        padding: '12px 24px',
        borderRadius: '12px',
        border: '1.5px solid var(--border)',
        backgroundColor: '#FFF',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    saveBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '12px 24px',
        borderRadius: '12px',
        border: 'none',
        backgroundColor: 'var(--primary)',
        color: '#FFF',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    header: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    title: {
        fontSize: '32px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    subtitle: {
        fontSize: '18px',
        color: 'var(--text-muted)',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '40px',
    },
    section: {
        backgroundColor: '#FFF',
        padding: '32px',
        borderRadius: '20px',
        boxShadow: 'var(--shadow)',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    sectionTitle: {
        fontSize: '20px',
        fontWeight: '700',
        color: 'var(--primary)',
        paddingBottom: '16px',
        borderBottom: '1.5px solid var(--border)',
        marginBottom: '8px',
    },
    row: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '24px',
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
    inputWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
    },
    inputIcon: {
        position: 'absolute',
        color: 'var(--primary)',
        zIndex: 1,
    },
    input: {
        width: '100%',
        height: '56px',
        borderRadius: '12px',
        border: '1.5px solid var(--border)',
        fontSize: '16px',
        outline: 'none',
        backgroundColor: '#F9FAFB',
    },
    textarea: {
        width: '100%',
        minHeight: '120px',
        padding: '16px',
        borderRadius: '12px',
        border: '1.5px solid var(--border)',
        fontSize: '16px',
        outline: 'none',
        backgroundColor: '#F9FAFB',
        resize: 'vertical',
    }
};

export default AddEditOfferPage;
