import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
    ChevronLeft,
    Save,
    Image as ImageIcon,
    Clock,
    MapPin,
    Type,
    Link as LinkIcon,
    FileText,
    Plus,
    Trash2,
    GripVertical,
    Coffee,
    Utensils,
    Info
} from 'lucide-react';
import { mockRestaurants } from '../services/mock/restaurantsData';

const AddEditRestaurantPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;

    const existingRestaurant = isEdit ? mockRestaurants.find(r => r.id === id) : null;

    const [isSaving, setIsSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: existingRestaurant?.name || '',
        cuisine: existingRestaurant?.cuisine || '',
        location: existingRestaurant?.location || '',
        hours: existingRestaurant?.hours || '',
        description: existingRestaurant?.description || '',
        status: existingRestaurant?.status || 'Open',
        pricing: existingRestaurant?.pricing || 'Included',
        image: existingRestaurant?.image || '',
        menuLink: existingRestaurant?.menuLink || '',
        menuCategories: existingRestaurant?.menuCategories || []
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Menu Management Logic
    const addCategory = () => {
        const newCategory = {
            id: `cat-${Date.now()}`,
            name: '',
            items: []
        };
        setFormData(prev => ({
            ...prev,
            menuCategories: [...prev.menuCategories, newCategory]
        }));
    };

    const removeCategory = (catId) => {
        setFormData(prev => ({
            ...prev,
            menuCategories: prev.menuCategories.filter(c => c.id !== catId)
        }));
    };

    const updateCategoryName = (catId, name) => {
        setFormData(prev => ({
            ...prev,
            menuCategories: prev.menuCategories.map(c =>
                c.id === catId ? { ...c, name } : c
            )
        }));
    };

    const addItem = (catId) => {
        const newItem = {
            id: `item-${Date.now()}`,
            name: '',
            description: '',
            price: '',
            isAvailable: true
        };
        setFormData(prev => ({
            ...prev,
            menuCategories: prev.menuCategories.map(c =>
                c.id === catId ? { ...c, items: [...c.items, newItem] } : c
            )
        }));
    };

    const removeItem = (catId, itemId) => {
        setFormData(prev => ({
            ...prev,
            menuCategories: prev.menuCategories.map(c =>
                c.id === catId ? { ...c, items: c.items.filter(i => i.id !== itemId) } : c
            )
        }));
    };

    const updateItem = (catId, itemId, field, value) => {
        setFormData(prev => ({
            ...prev,
            menuCategories: prev.menuCategories.map(c =>
                c.id === catId ? {
                    ...c,
                    items: c.items.map(i => i.id === itemId ? { ...i, [field]: value } : i)
                } : c
            )
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSaving(true);
        console.log('Saving restaurant:', formData);

        // Simulate API call
        setTimeout(() => {
            setIsSaving(false);
            navigate('/restaurants');
        }, 1500);
    };

    return (
        <div style={styles.container}>
            <div style={styles.topBar}>
                <button onClick={() => navigate('/restaurants')} style={styles.backLink}>
                    <ChevronLeft size={20} />
                    Back to Restaurants
                </button>
                <div style={styles.actions}>
                    <button onClick={() => navigate('/restaurants')} style={styles.cancelBtn}>Cancel</button>
                    <button onClick={handleSubmit} style={styles.saveBtn} disabled={isSaving}>
                        {isSaving ? <span style={styles.loader}>Saving...</span> : (
                            <>
                                <Save size={18} />
                                {isEdit ? 'Update Restaurant' : 'Create Restaurant'}
                            </>
                        )}
                    </button>
                </div>
            </div>

            <div style={styles.header}>
                <h1 style={styles.title}>{isEdit ? 'Edit Restaurant' : 'Add New Restaurant'}</h1>
                <p style={styles.subtitle}>Enter the details and manage the menu for this dining option.</p>
            </div>

            <form style={styles.form} onSubmit={handleSubmit}>
                {/* General Details Section */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <div style={styles.sectionIconContainer}>
                            <Utensils size={20} />
                        </div>
                        <h2 style={styles.sectionTitle}>Restaurant Details</h2>
                    </div>
                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Restaurant Name</label>
                            <div style={styles.inputWrapper}>
                                <Type size={18} style={styles.inputIcon} />
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="e.g. Azure"
                                    style={styles.input}
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Cuisine Type</label>
                            <select
                                name="cuisine"
                                style={styles.select}
                                value={formData.cuisine === 'Add new cuisine' || ![
                                    'Mediterranean Fine Dining',
                                    'International Buffet',
                                    'Japanese',
                                    'Italian',
                                    'Steakhouse',
                                    'Cafe'
                                ].includes(formData.cuisine) && formData.cuisine !== '' ? 'Add new cuisine' : formData.cuisine}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    setFormData(prev => ({
                                        ...prev,
                                        cuisine: val === 'Add new cuisine' ? '' : val
                                    }));
                                }}
                                required
                            >
                                <option value="">Select Cuisine</option>
                                <option value="Mediterranean Fine Dining">Mediterranean Fine Dining</option>
                                <option value="International Buffet">International Buffet</option>
                                <option value="Japanese">Japanese</option>
                                <option value="Italian">Italian</option>
                                <option value="Steakhouse">Steakhouse</option>
                                <option value="Cafe">Cafe</option>
                                <option value="Add new cuisine">+ Add new cuisine</option>
                            </select>
                        </div>
                    </div>

                    {(formData.cuisine === '' || ![
                        'Mediterranean Fine Dining',
                        'International Buffet',
                        'Japanese',
                        'Italian',
                        'Steakhouse',
                        'Cafe'
                    ].includes(formData.cuisine)) && (
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>New Cuisine Type</label>
                                <div style={styles.inputWrapper}>
                                    <Type size={18} style={styles.inputIcon} />
                                    <input
                                        type="text"
                                        name="cuisine"
                                        placeholder="e.g. French Fusion"
                                        style={styles.input}
                                        value={formData.cuisine}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                        )}

                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Location</label>
                            <div style={styles.inputWrapper}>
                                <MapPin size={18} style={styles.inputIcon} />
                                <input
                                    type="text"
                                    name="location"
                                    placeholder="e.g. Level 24 - Main Tower"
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
                                    placeholder="e.g. 6:00 PM - 11:00 PM"
                                    style={styles.input}
                                    value={formData.hours}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Description</label>
                        <div style={styles.textareaWrapper}>
                            <textarea
                                name="description"
                                placeholder="Exquisite Mediterranean cuisine with fresh seafood and premium ingredients..."
                                style={styles.textarea}
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </div>

                {/* Media Section */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <div style={styles.sectionIconContainer}>
                            <ImageIcon size={20} />
                        </div>
                        <h2 style={styles.sectionTitle}>Restaurant Media</h2>
                    </div>
                    <div style={styles.row}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Restaurant Image URL</label>
                            <div style={styles.inputWrapper}>
                                <LinkIcon size={18} style={styles.inputIcon} />
                                <input
                                    type="text"
                                    name="image"
                                    placeholder="https://images.unsplash.com/..."
                                    style={styles.input}
                                    value={formData.image}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>External Menu Link (Optional)</label>
                            <div style={styles.inputWrapper}>
                                <LinkIcon size={18} style={styles.inputIcon} />
                                <input
                                    type="text"
                                    name="menuLink"
                                    placeholder="www.scanmenu.com/..."
                                    style={styles.input}
                                    value={formData.menuLink}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>
                    {formData.image && (
                        <div style={styles.previewContainer}>
                            <label style={styles.label}>Image Preview</label>
                            <img src={formData.image} alt="Preview" style={styles.previewImage} onError={(e) => e.target.style.display = 'none'} />
                        </div>
                    )}
                </div>

                {/* Menu Builder Section */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <div style={styles.sectionIconContainer}>
                            <Coffee size={20} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <h2 style={styles.sectionTitle}>Digital Menu Management</h2>
                            <p style={styles.sectionSubtitle}>Build and organize categories and items for the in-app digital menu.</p>
                        </div>
                        <button type="button" onClick={addCategory} style={styles.addCategoryBtn}>
                            <Plus size={18} />
                            Add Category
                        </button>
                    </div>

                    <div style={styles.menuCategoriesList}>
                        {formData.menuCategories.map((category) => (
                            <div key={category.id} style={styles.categoryCard}>
                                <div style={styles.categoryHeader}>
                                    <GripVertical size={20} style={styles.dragIcon} />
                                    <input
                                        type="text"
                                        placeholder="Category Name (e.g. Starters)"
                                        style={styles.categoryInput}
                                        value={category.name}
                                        onChange={(e) => updateCategoryName(category.id, e.target.value)}
                                    />
                                    <button type="button" onClick={() => removeCategory(category.id)} style={styles.removeCatBtn}>
                                        <Trash2 size={18} />
                                    </button>
                                </div>

                                <div style={styles.itemsList}>
                                    {category.items.map((item) => (
                                        <div key={item.id} style={styles.itemRow}>
                                            <div style={styles.itemMain}>
                                                <input
                                                    type="text"
                                                    placeholder="Item Name"
                                                    style={styles.itemNameInput}
                                                    value={item.name}
                                                    onChange={(e) => updateItem(category.id, item.id, 'name', e.target.value)}
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Short Description"
                                                    style={styles.itemDescInput}
                                                    value={item.description}
                                                    onChange={(e) => updateItem(category.id, item.id, 'description', e.target.value)}
                                                />
                                            </div>
                                            <div style={styles.itemSide}>
                                                <div style={styles.priceWrapper}>
                                                    <span style={styles.currency}>$</span>
                                                    <input
                                                        type="text"
                                                        placeholder="0.00"
                                                        style={styles.itemPriceInput}
                                                        value={item.price}
                                                        onChange={(e) => updateItem(category.id, item.id, 'price', e.target.value)}
                                                    />
                                                </div>
                                                <button type="button" onClick={() => removeItem(category.id, item.id)} style={styles.removeItemBtn}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                    <button type="button" onClick={() => addItem(category.id)} style={styles.addItemBtn}>
                                        <Plus size={16} />
                                        Add Item To {category.name || 'Category'}
                                    </button>
                                </div>
                            </div>
                        ))}
                        {formData.menuCategories.length === 0 && (
                            <div style={styles.emptyState}>
                                <Info size={32} color="var(--text-muted)" />
                                <p>No menu categories added yet. Start by adding a category like "Breakfast" or "Drinks".</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Settings Section */}
                <div style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <div style={styles.sectionIconContainer}>
                            <FileText size={20} />
                        </div>
                        <h2 style={styles.sectionTitle}>Restaurant Settings</h2>
                    </div>
                    <div style={styles.settingsRow}>
                        <div style={styles.settingItem}>
                            <div style={styles.settingInfo}>
                                <label style={styles.label}>Operational Status</label>
                                <p style={styles.settingDesc}>Visible and available for guests.</p>
                            </div>
                            <div
                                style={{
                                    ...styles.toggle,
                                    backgroundColor: formData.status === 'Open' ? 'var(--primary)' : '#9CA3AF'
                                }}
                                onClick={() => setFormData(prev => ({ ...prev, status: prev.status === 'Open' ? 'Closed' : 'Open' }))}
                            >
                                <div style={{
                                    ...styles.toggleCircle,
                                    transform: formData.status === 'Open' ? 'translateX(24px)' : 'translateX(0px)'
                                }} />
                            </div>
                        </div>

                        <div style={styles.settingItem}>
                            <div style={styles.settingInfo}>
                                <label style={styles.label}>Access Type</label>
                            </div>
                            <div style={styles.radioGroup}>
                                <div
                                    style={{
                                        ...styles.radioOption,
                                        borderColor: formData.pricing === 'Included' ? 'var(--primary)' : 'var(--border)',
                                        backgroundColor: formData.pricing === 'Included' ? '#F9F7F2' : 'transparent'
                                    }}
                                    onClick={() => setFormData(prev => ({ ...prev, pricing: 'Included' }))}
                                >
                                    <div style={{
                                        ...styles.radioCircle,
                                        borderColor: formData.pricing === 'Included' ? 'var(--primary)' : 'var(--border)'
                                    }}>
                                        {formData.pricing === 'Included' && <div style={styles.radioInner} />}
                                    </div>
                                    <div>
                                        <span style={styles.radioLabel}>Included</span>
                                        <p style={styles.radioDesc}>Free for all guests.</p>
                                    </div>
                                </div>

                                <div
                                    style={{
                                        ...styles.radioOption,
                                        borderColor: formData.pricing === 'Paid' ? 'var(--primary)' : 'var(--border)',
                                        backgroundColor: formData.pricing === 'Paid' ? '#F9F7F2' : 'transparent'
                                    }}
                                    onClick={() => setFormData(prev => ({ ...prev, pricing: 'Paid' }))}
                                >
                                    <div style={{
                                        ...styles.radioCircle,
                                        borderColor: formData.pricing === 'Paid' ? 'var(--primary)' : 'var(--border)'
                                    }}>
                                        {formData.pricing === 'Paid' && <div style={styles.radioInner} />}
                                    </div>
                                    <div>
                                        <span style={styles.radioLabel}>Paid</span>
                                        <p style={styles.radioDesc}>Requires payment.</p>
                                    </div>
                                </div>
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
        minWidth: '200px',
        justifyContent: 'center',
    },
    loader: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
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
        paddingBottom: '100px',
    },
    section: {
        backgroundColor: '#FFF',
        padding: '32px',
        borderRadius: '24px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        border: '1px solid var(--border)',
    },
    sectionHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        paddingBottom: '20px',
        borderBottom: '1.5px solid var(--border)',
        marginBottom: '8px',
    },
    sectionIconContainer: {
        width: '40px',
        height: '40px',
        borderRadius: '10px',
        backgroundColor: 'rgba(166, 139, 80, 0.08)',
        color: 'var(--primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    sectionTitle: {
        fontSize: '20px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    sectionSubtitle: {
        fontSize: '14px',
        color: 'var(--text-muted)',
        marginTop: '2px',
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
        fontSize: '15px',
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
        transition: 'all 0.2s',
        '&:focus': {
            borderColor: 'var(--primary)',
            backgroundColor: '#FFF',
        }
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
        minHeight: '120px',
        padding: '16px',
        borderRadius: '12px',
        border: '1.5px solid var(--border)',
        fontSize: '16px',
        outline: 'none',
        backgroundColor: '#F9FAFB',
        resize: 'vertical',
    },
    previewContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        marginTop: '8px',
    },
    previewImage: {
        width: '100%',
        maxHeight: '300px',
        objectFit: 'cover',
        borderRadius: '16px',
        border: '1px solid var(--border)',
    },
    addCategoryBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 20px',
        borderRadius: '10px',
        border: '1.5px solid var(--primary)',
        backgroundColor: 'transparent',
        color: 'var(--primary)',
        fontWeight: '600',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    categoryCard: {
        padding: '24px',
        borderRadius: '16px',
        backgroundColor: '#F9FAFB',
        border: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        marginBottom: '20px',
    },
    categoryHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    dragIcon: {
        color: 'var(--text-muted)',
    },
    categoryInput: {
        flex: 1,
        height: '48px',
        padding: '0 16px',
        borderRadius: '8px',
        border: '1.5px solid var(--border)',
        fontSize: '16px',
        fontWeight: '700',
        outline: 'none',
    },
    removeCatBtn: {
        padding: '10px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: 'rgba(239, 68, 68, 0.08)',
        color: '#EF4444',
        cursor: 'pointer',
    },
    itemsList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        paddingLeft: '32px',
    },
    itemRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        padding: '16px',
        backgroundColor: '#FFF',
        borderRadius: '12px',
        border: '1px solid var(--border)',
    },
    itemMain: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    itemNameInput: {
        border: 'none',
        outline: 'none',
        fontSize: '15px',
        fontWeight: '600',
        color: 'var(--text-main)',
    },
    itemDescInput: {
        border: 'none',
        outline: 'none',
        fontSize: '13px',
        color: 'var(--text-muted)',
    },
    itemSide: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
    },
    priceWrapper: {
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        backgroundColor: '#F9FAFB',
        padding: '4px 12px',
        borderRadius: '8px',
        border: '1px solid var(--border)',
    },
    currency: {
        fontWeight: '700',
        color: 'var(--primary)',
    },
    itemPriceInput: {
        width: '60px',
        border: 'none',
        outline: 'none',
        backgroundColor: 'transparent',
        fontSize: '15px',
        fontWeight: '700',
        textAlign: 'right',
    },
    removeItemBtn: {
        padding: '8px',
        borderRadius: '6px',
        border: 'none',
        backgroundColor: 'transparent',
        color: 'var(--text-muted)',
        cursor: 'pointer',
        '&:hover': {
            color: '#EF4444',
        }
    },
    addItemBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '12px',
        borderRadius: '8px',
        border: '2px dashed var(--border)',
        backgroundColor: 'transparent',
        color: 'var(--text-muted)',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        justifyContent: 'center',
        transition: 'all 0.2s',
    },
    emptyState: {
        padding: '40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
        color: 'var(--text-muted)',
        textAlign: 'center',
        backgroundColor: '#F9FAFB',
        borderRadius: '16px',
        border: '2px dashed var(--border)',
    },
    settingsRow: {
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
    },
    settingItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '24px',
        backgroundColor: '#F9FAFB',
        borderRadius: '16px',
        border: '1px solid var(--border)',
    },
    settingInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    settingDesc: {
        fontSize: '14px',
        color: 'var(--text-muted)',
    },
    toggle: {
        width: '56px',
        height: '32px',
        borderRadius: '16px',
        padding: '4px',
        cursor: 'pointer',
        transition: 'background-color 0.3s',
    },
    toggleCircle: {
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        backgroundColor: '#FFF',
        transition: 'transform 0.3s',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
    radioGroup: {
        display: 'flex',
        gap: '16px',
        flex: 1,
        marginLeft: '32px',
    },
    radioOption: {
        flex: 1,
        display: 'flex',
        alignItems: 'flex-start',
        gap: '16px',
        padding: '16px',
        borderRadius: '12px',
        border: '2px solid transparent',
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    radioCircle: {
        width: '20px',
        height: '20px',
        borderRadius: '50%',
        border: '2px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '2px',
        flexShrink: 0,
    },
    radioInner: {
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        backgroundColor: 'var(--primary)',
    },
    radioLabel: {
        fontSize: '16px',
        fontWeight: '700',
        color: 'var(--text-main)',
        display: 'block',
        marginBottom: '2px',
    },
    radioDesc: {
        fontSize: '13px',
        color: 'var(--text-muted)',
    }
};

export default AddEditRestaurantPage;
