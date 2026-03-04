import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Save, X, Image as ImageIcon, Clock, MapPin, Type, AlignLeft } from 'lucide-react';
import { mockFacilities } from '../services/mock/facilitiesData';

const AddEditFacilityPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;

    const existingFacility = isEdit ? mockFacilities.find(f => f.id === id) : null;

    const [formData, setFormData] = useState({
        name: existingFacility?.name || '',
        category: existingFacility?.category || '',
        location: existingFacility?.location || '',
        hours: existingFacility?.hours || '',
        description: existingFacility?.description || '',
        status: existingFacility?.status || 'Open',
        pricing: existingFacility?.pricing || 'Included',
        image: existingFacility?.image || ''
    });

    const [isSaving, setIsSaving] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        setIsSaving(true);

        // Simulate API delay
        setTimeout(() => {
            console.log('Saving facility:', formData);
            setIsSaving(false);
            navigate('/facilities');
        }, 1200);
    };

    return (
        <div style={styles.container}>
            <div style={styles.topBar}>
                <button onClick={() => navigate('/facilities')} style={styles.backLink}>
                    <ChevronLeft size={20} />
                    Back to Facilities
                </button>
                <div style={styles.actions}>
                    <button onClick={() => navigate('/facilities')} style={styles.cancelBtn} disabled={isSaving}>Cancel</button>
                    <button onClick={handleSubmit} style={styles.saveBtn} disabled={isSaving}>
                        <Save size={18} />
                        {isSaving ? 'Saving...' : (isEdit ? 'Save Changes' : 'Create Facility')}
                    </button>
                </div>
            </div>

            <div style={styles.header}>
                <h1 style={styles.title}>{isEdit ? 'Edit Facility' : 'Add New Facility'}</h1>
                <p style={styles.subtitle}>Enter the details for the hotel facility or amenity.</p>
            </div>

            <form style={styles.form} onSubmit={handleSubmit}>
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>Facility Details</h2>
                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Facility Name</label>
                            <div style={styles.inputWrapper}>
                                <Type size={18} style={styles.inputIcon} />
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="e.g. Infinity Pool"
                                    style={styles.input}
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Category</label>
                            <select
                                name="category"
                                style={styles.select}
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Category</option>
                                <option value="Pool & Beach">Pool & Beach</option>
                                <option value="Fitness">Fitness</option>
                                <option value="Spa & Wellness">Spa & Wellness</option>
                                <option value="Dining">Dining</option>
                                <option value="Entertainment">Entertainment</option>
                                <option value="Family">Family</option>
                            </select>
                        </div>
                    </div>

                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Location</label>
                            <div style={styles.inputWrapper}>
                                <MapPin size={18} style={styles.inputIcon} />
                                <input
                                    type="text"
                                    name="location"
                                    placeholder="e.g. Rooftop - Level 25"
                                    style={styles.input}
                                    value={formData.location}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Opening Hours</label>
                            <div style={styles.inputWrapper}>
                                <Clock size={18} style={styles.inputIcon} />
                                <input
                                    type="text"
                                    name="hours"
                                    placeholder="e.g. 6:00 AM - 10:00 PM"
                                    style={styles.input}
                                    value={formData.hours}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Facility Image URL</label>
                        <div style={styles.inputWrapper}>
                            <ImageIcon size={18} style={styles.inputIcon} />
                            <input
                                type="text"
                                name="image"
                                placeholder="https://..."
                                style={styles.input}
                                value={formData.image}
                                onChange={handleChange}
                            />
                        </div>
                        {formData.image && (
                            <div style={styles.imagePreviewWrapper}>
                                <img src={formData.image} alt="Preview" style={styles.previewImage} onError={(e) => e.target.style.display = 'none'} />
                                <span style={styles.previewLabel}>Image Preview</span>
                            </div>
                        )}
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Description</label>
                        <textarea
                            name="description"
                            placeholder="Enter a detailed description of the facility..."
                            style={styles.textarea}
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>Facility Settings</h2>
                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Status</label>
                            <div style={styles.radioGroup}>
                                <label style={styles.radioLabel}>
                                    <input
                                        type="radio"
                                        name="status"
                                        value="Open"
                                        checked={formData.status === 'Open'}
                                        onChange={handleChange}
                                    />
                                    Open
                                </label>
                                <label style={styles.radioLabel}>
                                    <input
                                        type="radio"
                                        name="status"
                                        value="Closed"
                                        checked={formData.status === 'Closed'}
                                        onChange={handleChange}
                                    />
                                    Closed
                                </label>
                            </div>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Pricing Strategy</label>
                            <div style={styles.radioGroup}>
                                <label style={styles.radioLabel}>
                                    <input
                                        type="radio"
                                        name="pricing"
                                        value="Included"
                                        checked={formData.pricing === 'Included'}
                                        onChange={handleChange}
                                    />
                                    Included
                                </label>
                                <label style={styles.radioLabel}>
                                    <input
                                        type="radio"
                                        name="pricing"
                                        value="Paid"
                                        checked={formData.pricing === 'Paid'}
                                        onChange={handleChange}
                                    />
                                    Paid
                                </label>
                            </div>
                        </div>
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
        left: '16px',
        color: 'var(--primary)',
    },
    input: {
        width: '100%',
        height: '56px',
        paddingLeft: '48px',
        paddingRight: '16px',
        borderRadius: '12px',
        border: '1.5px solid var(--border)',
        fontSize: '16px',
        outline: 'none',
        backgroundColor: '#F9FAFB',
        transition: 'border-color 0.2s',
    },
    select: {
        width: '100%',
        height: '56px',
        padding: '0 16px',
        borderRadius: '12px',
        border: '1.5px solid var(--border)',
        fontSize: '16px',
        outline: 'none',
        backgroundColor: '#F9FAFB',
    },
    textarea: {
        width: '100%',
        minHeight: '150px',
        padding: '16px',
        borderRadius: '12px',
        border: '1.5px solid var(--border)',
        fontSize: '16px',
        outline: 'none',
        backgroundColor: '#F9FAFB',
        resize: 'vertical',
    },
    radioGroup: {
        display: 'flex',
        gap: '40px',
        padding: '16px 0',
    },
    radioLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    imagePreviewWrapper: {
        marginTop: '12px',
        position: 'relative',
        width: '100%',
        height: '200px',
        borderRadius: '12px',
        overflow: 'hidden',
        border: '1.5px solid var(--border)',
        backgroundColor: '#F3F4F6',
    },
    previewImage: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    previewLabel: {
        position: 'absolute',
        top: '12px',
        left: '12px',
        backgroundColor: 'rgba(0,0,0,0.6)',
        color: '#FFF',
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
    }
};

export default AddEditFacilityPage;
