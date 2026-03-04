import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Clock,
    User,
    MapPin,
    Calendar,
    AlertCircle,
    CheckCircle2,
    PlayCircle,
    RotateCcw,
    MessageSquare,
    ChevronRight
} from 'lucide-react';
import { mockRequests, statusColors } from '../services/mock/mockData';
import StatusBadge from '../components/StatusBadge';

const ServiceRequestDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Find request in mock data
    const request = mockRequests.find(r => r.id === id) || mockRequests[0];

    const timeline = [
        { status: 'Submitted', time: 'Mar 02, 10:04 AM', user: 'Ahmed Mohamed (Guest)', note: 'Initial request submitted', current: request.status === 'Submitted' },
        { status: 'In Progress', time: 'Mar 02, 10:15 AM', user: 'Staff: John Smith', note: 'Staff dispatched to room', current: request.status === 'In Progress' },
        { status: 'Completed', time: 'Mar 02, 10:30 AM', user: 'Staff: John Smith', note: 'Guest confirmed satisfaction', current: request.status === 'Completed' },
    ].filter((item, idx) => {
        const statusOrder = ['Submitted', 'In Progress', 'Completed'];
        return statusOrder.indexOf(item.status) <= statusOrder.indexOf(request.status);
    });

    return (
        <div style={styles.container}>
            <div style={styles.topBar}>
                <button onClick={() => navigate('/service-requests')} style={styles.backBtn}>
                    <ArrowLeft size={18} />
                    Back to list
                </button>
                <div style={styles.actions}>
                    <button style={styles.assignBtn}>Assign to Staff</button>
                    <button style={styles.completeBtn}>Mark as Completed</button>
                </div>
            </div>

            <div style={styles.header}>
                <div style={styles.headerLeft}>
                    <div style={styles.idBadge}>{request.id}</div>
                    <h1 style={styles.title}>{request.category}: {request.subcategory}</h1>
                    <div style={styles.headerMeta}>
                        <StatusBadge status={request.status} colors={statusColors} />
                        <span style={{
                            ...styles.priorityBadge,
                            color: getPriorityColor(request.priority),
                            borderColor: getPriorityColor(request.priority)
                        }}>
                            {request.priority} Priority
                        </span>
                    </div>
                </div>
                <div style={styles.slaCard}>
                    <div style={styles.slaTop}>
                        <Clock size={16} color="var(--primary)" />
                        <span style={styles.slaLabel}>SLA Deadline</span>
                    </div>
                    <span style={styles.slaValue}>10:19 AM (15m total)</span>
                    <div style={styles.slaProgress}>
                        <div style={{ ...styles.slaBar, width: '65%', backgroundColor: 'var(--primary)' }} />
                    </div>
                    <span style={styles.slaRemaining}>4 minutes remaining</span>
                </div>
            </div>

            <div style={styles.contentGrid}>
                <div style={styles.leftCol}>
                    <div style={styles.card}>
                        <h2 style={styles.cardTitle}>Guest Information</h2>
                        <div style={styles.infoGrid}>
                            <div style={styles.infoItem}>
                                <User size={18} style={styles.infoIcon} />
                                <div style={styles.infoContent}>
                                    <span style={styles.infoLabel}>Guest Name</span>
                                    <span style={styles.infoValue}>{request.guest}</span>
                                </div>
                            </div>
                            <div style={styles.infoItem}>
                                <MapPin size={18} style={styles.infoIcon} />
                                <div style={styles.infoContent}>
                                    <span style={styles.infoLabel}>Room Number</span>
                                    <span style={styles.infoValue}>{request.room}</span>
                                </div>
                            </div>
                            <div style={styles.infoItem}>
                                <Calendar size={18} style={styles.infoIcon} />
                                <div style={styles.infoContent}>
                                    <span style={styles.infoLabel}>Stay Duration</span>
                                    <span style={styles.infoValue}>Mar 01 - Mar 07</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={styles.card}>
                        <h2 style={styles.cardTitle}>Request Details</h2>
                        <div style={styles.detailsBox}>
                            <p style={styles.description}>
                                Guest requested extra towels and complementary water bottles.
                                They mentioned they are checking out late tomorrow and need fresh linens.
                            </p>
                            <div style={styles.metaRow}>
                                <span style={styles.metaLabel}>Submitted:</span>
                                <span style={styles.metaValue}>{request.time}</span>
                            </div>
                            <div style={styles.metaRow}>
                                <span style={styles.metaLabel}>Category:</span>
                                <span style={styles.metaValue}>{request.category}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={styles.rightCol}>
                    <div style={styles.card}>
                        <h2 style={styles.cardTitle}>Status Timeline</h2>
                        <div style={styles.timeline}>
                            {timeline.reverse().map((item, idx) => (
                                <div key={idx} style={styles.timelineItem}>
                                    <div style={styles.timelineMarker}>
                                        <div style={{
                                            ...styles.markerCircle,
                                            backgroundColor: idx === 0 ? 'var(--primary)' : 'var(--border)'
                                        }}>
                                            {idx === 0 ? <PlayCircle size={14} color="#FFF" /> : <div style={styles.innerDot} />}
                                        </div>
                                        {idx !== timeline.length - 1 && <div style={styles.timelineLine} />}
                                    </div>
                                    <div style={styles.timelineContent}>
                                        <div style={styles.timelineHeader}>
                                            <span style={styles.timelineStatus}>{item.status}</span>
                                            <span style={styles.timelineTime}>{item.time}</span>
                                        </div>
                                        <span style={styles.timelineUser}>{item.user}</span>
                                        <p style={styles.timelineNote}>{item.note}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={styles.reopenSection}>
                        <h2 style={styles.cardTitle}>Actions</h2>
                        <div style={styles.btnStack}>
                            <button style={styles.actionBtnSecondary}><AlertCircle size={18} /> Escalate to L2</button>
                            <button style={styles.actionBtnSecondary}><RotateCcw size={18} /> Reopen Request</button>
                            <button style={styles.actionBtnPrimary}><MessageSquare size={18} /> Send Message to Guest</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const getPriorityColor = (priority) => {
    switch (priority) {
        case 'Urgent': return '#EF4444';
        case 'High': return '#F97316';
        case 'Medium': return '#3B82F6';
        default: return '#22C55E';
    }
};

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    topBar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    backBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '14px',
        fontWeight: '600',
        color: 'var(--text-muted)',
        transition: 'color 0.2s',
    },
    actions: {
        display: 'flex',
        gap: '12px',
    },
    assignBtn: {
        backgroundColor: '#FFF',
        border: '1px solid var(--border)',
        padding: '10px 18px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '600',
        color: 'var(--text-main)',
    },
    completeBtn: {
        backgroundColor: 'var(--primary)',
        color: '#FFF',
        padding: '10px 18px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '600',
    },
    header: {
        backgroundColor: '#FFF',
        padding: '30px',
        borderRadius: '12px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: 'var(--shadow)',
    },
    headerLeft: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    idBadge: {
        fontSize: '12px',
        fontWeight: '800',
        color: 'var(--primary)',
        backgroundColor: 'rgba(166, 139, 80, 0.1)',
        padding: '4px 8px',
        borderRadius: '4px',
        display: 'inline-block',
        width: 'fit-content',
    },
    title: {
        fontSize: '28px',
        fontWeight: '800',
        color: 'var(--text-main)',
    },
    headerMeta: {
        display: 'flex',
        gap: '12px',
        alignItems: 'center',
    },
    priorityBadge: {
        fontSize: '11px',
        fontWeight: '700',
        textTransform: 'uppercase',
        padding: '4px 10px',
        borderRadius: '6px',
        border: '1px solid currentColor',
    },
    slaCard: {
        backgroundColor: 'var(--bg-main)',
        padding: '20px',
        borderRadius: '10px',
        width: '280px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    slaTop: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    slaLabel: {
        fontSize: '12px',
        fontWeight: '600',
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
    },
    slaValue: {
        fontSize: '18px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    slaProgress: {
        height: '6px',
        backgroundColor: '#E5E7EB',
        borderRadius: '3px',
        overflow: 'hidden',
        marginTop: '4px',
    },
    slaBar: {
        height: '100%',
        borderRadius: '3px',
    },
    slaRemaining: {
        fontSize: '12px',
        fontWeight: '600',
        color: '#EF4444',
    },
    contentGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 380px',
        gap: '24px',
    },
    leftCol: {
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    rightCol: {
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    card: {
        backgroundColor: '#FFF',
        padding: '24px',
        borderRadius: '12px',
        boxShadow: 'var(--shadow)',
    },
    cardTitle: {
        fontSize: '16px',
        fontWeight: '700',
        color: 'var(--text-main)',
        marginBottom: '20px',
        paddingBottom: '12px',
        borderBottom: '1px solid var(--border)',
    },
    infoGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '20px',
    },
    infoItem: {
        display: 'flex',
        gap: '12px',
        alignItems: 'flex-start',
    },
    infoIcon: {
        color: 'var(--primary)',
        marginTop: '4px',
    },
    infoContent: {
        display: 'flex',
        flexDirection: 'column',
    },
    infoLabel: {
        fontSize: '12px',
        color: 'var(--text-muted)',
    },
    infoValue: {
        fontSize: '15px',
        fontWeight: '600',
        color: 'var(--text-main)',
    },
    detailsBox: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    description: {
        fontSize: '15px',
        lineHeight: '1.6',
        color: 'var(--text-main)',
        backgroundColor: 'var(--bg-main)',
        padding: '16px',
        borderRadius: '8px',
    },
    metaRow: {
        display: 'flex',
        gap: '8px',
        fontSize: '14px',
    },
    metaLabel: {
        color: 'var(--text-muted)',
        width: '80px',
    },
    metaValue: {
        fontWeight: '500',
    },
    timeline: {
        display: 'flex',
        flexDirection: 'column',
    },
    timelineItem: {
        display: 'flex',
        gap: '16px',
        paddingBottom: '24px',
    },
    timelineMarker: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    markerCircle: {
        width: '24px',
        height: '24px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
    },
    innerDot: {
        width: '8px',
        height: '8px',
        borderRadius: '4px',
        backgroundColor: '#FFF',
    },
    timelineLine: {
        width: '2px',
        flex: 1,
        backgroundColor: 'var(--border)',
        marginTop: '4px',
        marginBottom: '-28px',
    },
    timelineContent: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    timelineHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    timelineStatus: {
        fontSize: '14px',
        fontWeight: '700',
        color: 'var(--text-main)',
    },
    timelineTime: {
        fontSize: '12px',
        color: 'var(--text-muted)',
    },
    timelineUser: {
        fontSize: '13px',
        color: 'var(--primary)',
        fontWeight: '600',
    },
    timelineNote: {
        fontSize: '13px',
        color: 'var(--text-muted)',
        marginTop: '4px',
    },
    reopenSection: {
        backgroundColor: 'rgba(239, 68, 68, 0.03)',
        padding: '24px',
        borderRadius: '12px',
        border: '1px dashed #EF4444',
    },
    btnStack: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    actionBtnPrimary: {
        backgroundColor: 'var(--secondary)',
        color: '#FFF',
        padding: '12px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
    },
    actionBtnSecondary: {
        backgroundColor: '#FFF',
        border: '1px solid var(--border)',
        color: 'var(--text-main)',
        padding: '12px',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        transition: 'background 0.2s',
    },
};

export default ServiceRequestDetailPage;
