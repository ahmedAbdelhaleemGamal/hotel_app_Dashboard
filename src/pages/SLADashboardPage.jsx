import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line
} from 'recharts';
import { AlertTriangle, CheckCircle2, Clock, Zap } from 'lucide-react';

const data = [
    { name: 'Housekeeping', resolved: 45, breached: 2 },
    { name: 'Maintenance', resolved: 30, breached: 8 },
    { name: 'Room Service', resolved: 65, breached: 3 },
    { name: 'Laundry', resolved: 20, breached: 0 },
    { name: 'Concierge', resolved: 15, breached: 1 },
];

const trendData = [
    { time: '08:00', rate: 98 },
    { time: '10:00', rate: 94 },
    { time: '12:00', rate: 91 },
    { time: '14:00', rate: 95 },
    { time: '16:00', rate: 97 },
    { time: '18:00', rate: 99 },
];

const statusData = [
    { name: 'Within SLA', value: 92, color: 'var(--status-completed)' },
    { name: 'At Risk', value: 5, color: 'var(--status-reopened)' },
    { name: 'Breached', value: 3, color: 'var(--status-escalated)' },
];

const SLADashboardPage = () => {
    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>SLA Performance Dashboard</h1>
                <p style={styles.subtitle}>Real-time monitoring of service level agreements and resolution times.</p>
            </div>

            <div style={styles.statsGrid}>
                <div style={styles.statCard}>
                    <div style={styles.statIcon}><CheckCircle2 size={24} color="var(--status-completed)" /></div>
                    <div style={styles.statInfo}>
                        <span style={styles.statLabel}>Compliance Rate</span>
                        <span style={styles.statValue}>94.2%</span>
                        <span style={styles.statTrend}>+1.2% from yesterday</span>
                    </div>
                </div>
                <div style={styles.statCard}>
                    <div style={styles.statIcon}><Clock size={24} color="var(--primary)" /></div>
                    <div style={styles.statInfo}>
                        <span style={styles.statLabel}>Avg. Resolution Time</span>
                        <span style={styles.statValue}>18.5m</span>
                        <span style={styles.statTrend}>-2.1m from average</span>
                    </div>
                </div>
                <div style={styles.statCard}>
                    <div style={styles.statIcon}><Zap size={24} color="#3B82F6" /></div>
                    <div style={styles.statInfo}>
                        <span style={styles.statLabel}>Fastest Category</span>
                        <span style={styles.statValue}>Laundry</span>
                        <span style={styles.statTrend}>Avg. 9m resolution</span>
                    </div>
                </div>
                <div style={styles.statCard}>
                    <div style={{ ...styles.statIcon, backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
                        <AlertTriangle size={24} color="var(--status-escalated)" />
                    </div>
                    <div style={styles.statInfo}>
                        <span style={styles.statLabel}>SLA Breaches</span>
                        <span style={{ ...styles.statValue, color: 'var(--status-escalated)' }}>4</span>
                        <span style={styles.statTrend}>Requires attention</span>
                    </div>
                </div>
            </div>

            <div style={styles.chartsGrid}>
                <div style={styles.chartCardLarge}>
                    <h2 style={styles.chartTitle}>Resolution Volume by Category</h2>
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer>
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" fontSize={12} />
                                <YAxis fontSize={12} />
                                <Tooltip />
                                <Bar dataKey="resolved" fill="var(--primary)" radius={[4, 4, 0, 0]} name="Resolved" />
                                <Bar dataKey="breached" fill="var(--status-escalated)" radius={[4, 4, 0, 0]} name="Breached" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div style={styles.chartCardSmall}>
                    <h2 style={styles.chartTitle}>SLA Status Distribution</h2>
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div style={styles.legend}>
                            {statusData.map((s, i) => (
                                <div key={i} style={styles.legendItem}>
                                    <div style={{ ...styles.legendDot, backgroundColor: s.color }} />
                                    <span style={styles.legendText}>{s.name}: {s.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={styles.chartCardLarge}>
                    <h2 style={styles.chartTitle}>Hourly Compliance Trend</h2>
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer>
                            <LineChart data={trendData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="time" fontSize={12} />
                                <YAxis domain={[80, 100]} fontSize={12} />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="rate"
                                    stroke="var(--primary)"
                                    strokeWidth={3}
                                    dot={{ r: 6, fill: 'var(--primary)', strokeWidth: 2, stroke: '#FFF' }}
                                    activeDot={{ r: 8 }}
                                    name="Compliance %"
                                />
                            </LineChart>
                        </ResponsiveContainer>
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
        gap: '24px',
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
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
    },
    statCard: {
        backgroundColor: '#FFF',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: 'var(--shadow)',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
    },
    statIcon: {
        width: '48px',
        height: '48px',
        borderRadius: '10px',
        backgroundColor: 'rgba(166, 139, 80, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    statInfo: {
        display: 'flex',
        flexDirection: 'column',
    },
    statLabel: {
        fontSize: '12px',
        fontWeight: '600',
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
    },
    statValue: {
        fontSize: '20px',
        fontWeight: '800',
        color: 'var(--text-main)',
    },
    statTrend: {
        fontSize: '11px',
        fontWeight: '600',
        color: 'var(--status-completed)',
        marginTop: '2px',
    },
    chartsGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 350px',
        gap: '20px',
    },
    chartCardLarge: {
        backgroundColor: '#FFF',
        padding: '24px',
        borderRadius: '12px',
        boxShadow: 'var(--shadow)',
    },
    chartCardSmall: {
        backgroundColor: '#FFF',
        padding: '24px',
        borderRadius: '12px',
        boxShadow: 'var(--shadow)',
        display: 'flex',
        flexDirection: 'column',
    },
    chartTitle: {
        fontSize: '16px',
        fontWeight: '700',
        color: 'var(--text-main)',
        marginBottom: '24px',
    },
    legend: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        marginTop: '20px',
    },
    legendItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    legendDot: {
        width: '8px',
        height: '8px',
        borderRadius: '4px',
    },
    legendText: {
        fontSize: '12px',
        color: 'var(--text-muted)',
        fontWeight: '500',
    },
};

export default SLADashboardPage;
