import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Save, Image as ImageIcon, Clock, MapPin, Type, Calendar, FileText } from 'lucide-react';
import { mockEvents } from '../services/mock/eventsData';

const AddEditEventPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;

    const existingEvent = isEdit ? mockEvents.find(e => e.id === id) : null;

    const [formData, setFormData] = useState({
        title: existingEvent?.title || '',
        category: existingEvent?.category || '',
        location: existingEvent?.location || '',
        frequency: existingEvent?.frequency || '',
        date: existingEvent?.date || '',
        time: existingEvent?.time || '',
        description: existingEvent?.description || '',
        image: existingEvent?.image || ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Saving event:', formData);
        navigate('/events');
    };

    return (
        <div style={styles.container}>
            <div style={styles.topBar}>
                <button onClick={() => navigate('/events')} style={styles.backLink}>
                    <ChevronLeft size={20} />
                    Back to Events
                </button>
                <div style={styles.actions}>
                    <button onClick={() => navigate('/events')} style={styles.cancelBtn}>Cancel</button>
                    <button onClick={handleSubmit} style={styles.saveBtn}>
                        <Save size={18} />
                        {isEdit ? 'Update Event' : 'Create Event'}
                    </button>
                </div>
            </div>

            <div style={styles.header}>
                <h1 style={styles.title}>{isEdit ? 'Edit Event' : 'Create Event'}</h1>
                <p style={styles.subtitle}>{isEdit ? 'Update the details for this hotel event.' : 'Enter the details for the new hotel event.'}</p>
            </div>

            <form style={styles.form} onSubmit={handleSubmit}>
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>Event Details</h2>
                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Event Title</label>
                            <div style={styles.inputWrapper}>
                                <Type size={18} style={styles.inputIcon} />
                                <input
                                    type="text"
                                    name="title"
                                    placeholder="Type the event title"
                                    style={styles.input}
                                    value={formData.title}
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
                                <option value="">Select the event category</option>
                                <option value="Sports">Sports</option>
                                <option value="Show">Show</option>
                                <option value="Kids">Kids</option>
                                <option value="Wellness">Wellness</option>
                                <option value="Dining">Dining</option>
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
                                    placeholder="Type the event location"
                                    style={styles.input}
                                    value={formData.location}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Event Frequency</label>
                            <select
                                name="frequency"
                                style={styles.select}
                                value={formData.frequency}
                                onChange={handleChange}
                            >
                                <option value="">Select event frequency</option>
                                <option value="Every Monday">Every Monday</option>
                                <option value="Every Tuesday">Every Tuesday</option>
                                <option value="Every Wednesday">Every Wednesday</option>
                                <option value="Every Thursday">Every Thursday</option>
                                <option value="Every Friday">Every Friday</option>
                                <option value="Every Saturday">Every Saturday</option>
                                <option value="Every Sunday">Every Sunday</option>
                                <option value="One-time">One-time</option>
                            </select>
                        </div>
                    </div>

                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Date</label>
                            <div style={styles.inputWrapper}>
                                <Calendar size={18} style={styles.inputIcon} />
                                <input
                                    type="date"
                                    name="date"
                                    style={styles.input}
                                    value={formData.date}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Time</label>
                            <div style={styles.inputWrapper}>
                                <Clock size={18} style={styles.inputIcon} />
                                <input
                                    type="text"
                                    name="time"
                                    placeholder="-- : --  -  -- : --"
                                    style={styles.input}
                                    value={formData.time}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Event Image</label>
                        <div style={styles.inputWrapper}>
                            <ImageIcon size={18} style={styles.inputIcon} />
                            <input
                                type="text"
                                name="image"
                                placeholder="JPG/PNG up to 5MB • 16:9 recommended"
                                style={styles.input}
                                value={formData.image}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Description</label>
                        <div style={styles.textareaWrapper}>
                            <textarea
                                name="description"
                                placeholder="Type a detailed description of the event ..."
                                style={styles.textarea}
                                value={formData.description}
                                onChange={handleChange}
                            />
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
    textareaWrapper: {
        width: '100%',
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

export default AddEditEventPage;
