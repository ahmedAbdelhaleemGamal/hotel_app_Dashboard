import React, { useState } from 'react';
import {
    ChevronRight, ChevronLeft, ChevronDown, ChevronUp,
    Download, HelpCircle, Users, PieChart, List, Sparkles
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const stats = {
    totalQuestions: 4,
    totalResponses: 247,
    completionRate: 89,
    lastUpdated: 'February 24, 2026 At 10:30 AM'
};

const questions = [
    {
        id: 'Q-001', number: '01',
        text: 'What Type Of Activities Interest You Most?',
        type: 'Multiple Choice', responses: 247, optionsCount: 4,
        options: [
            { label: 'Morning Person', tags: ['morning', 'breakfast', 'sunrise'], percentage: 59, guests: 145 },
            { label: 'Afternoon Explorer', tags: ['afternoon', 'lunch', 'daytime'], percentage: 28, guests: 68 },
            { label: 'Evening Enthusiast', tags: ['evening', 'dinner', 'nightlife'], percentage: 14, guests: 34 },
            { label: 'Flexible Schedule', tags: ['flexible', 'anytime'], percentage: 0, guests: 0 },
        ]
    },
    {
        id: 'Q-002', number: '02',
        text: 'What Is Your Preferred Dining Style?',
        type: 'Multiple Choice', responses: 247, optionsCount: 4,
        options: [
            { label: 'Fine Dining', tags: ['fine', 'gourmet', 'luxury'], percentage: 40, guests: 99 },
            { label: 'Casual Buffet', tags: ['buffet', 'casual'], percentage: 35, guests: 86 },
            { label: 'In-Room Dining', tags: ['room', 'private'], percentage: 15, guests: 37 },
            { label: 'Outdoor Cafe', tags: ['outdoor', 'fresh'], percentage: 10, guests: 25 },
        ]
    },
    {
        id: 'Q-003', number: '03',
        text: 'Are You Traveling With Children?',
        type: 'Multiple Choice', responses: 336, optionsCount: 3,
        options: [
            { label: 'No', tags: ['solo', 'couple'], percentage: 65, guests: 218 },
            { label: 'Yes (1-2 Children)', tags: ['family', 'kids'], percentage: 25, guests: 84 },
            { label: 'Yes (3+ Children)', tags: ['large family'], percentage: 10, guests: 34 },
        ]
    },
    {
        id: 'Q-004', number: '04',
        text: 'What Time Of Day Do You Prefer To Be Active?',
        type: 'Multiple Choice', responses: 247, optionsCount: 4,
        options: [
            { label: 'Morning Person', tags: ['morning', 'breakfast', 'sunrise'], percentage: 59, guests: 145 },
            { label: 'Afternoon Explorer', tags: ['afternoon', 'lunch', 'daytime'], percentage: 28, guests: 68 },
            { label: 'Evening Enthusiast', tags: ['evening', 'dinner', 'nightlife'], percentage: 14, guests: 34 },
            { label: 'Flexible Schedule', tags: ['flexible', 'anytime'], percentage: 0, guests: 0 },
        ]
    },
];

const insightData = [
    { label: 'Wellness Seekers', percentage: 38, color: '#7C4DFF' },
    { label: 'Family Travelers', percentage: 28, color: '#448AFF' },
    { label: 'Dining Enthusiasts', percentage: 18, color: '#FF9800' },
    { label: 'Adventure Seekers', percentage: 16, color: '#4CAF50' },
];

// Simple SVG Pie Chart
const PieChartSVG = ({ data }) => {
    const size = 200;
    const radius = 90;
    const cx = size / 2;
    const cy = size / 2;

    let cumulative = 0;
    const slices = data.map(item => {
        const startAngle = (cumulative / 100) * 2 * Math.PI - Math.PI / 2;
        cumulative += item.percentage;
        const endAngle = (cumulative / 100) * 2 * Math.PI - Math.PI / 2;
        const x1 = cx + radius * Math.cos(startAngle);
        const y1 = cy + radius * Math.sin(startAngle);
        const x2 = cx + radius * Math.cos(endAngle);
        const y2 = cy + radius * Math.sin(endAngle);
        const largeArc = item.percentage > 50 ? 1 : 0;
        // Label position
        const midAngle = startAngle + (endAngle - startAngle) / 2;
        const lx = cx + (radius + 28) * Math.cos(midAngle);
        const ly = cy + (radius + 28) * Math.sin(midAngle);
        return { ...item, x1, y1, x2, y2, largeArc, lx, ly, startAngle, endAngle };
    });

    return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            {slices.map((s, i) => (
                <path
                    key={i}
                    d={`M ${cx} ${cy} L ${s.x1} ${s.y1} A ${radius} ${radius} 0 ${s.largeArc} 1 ${s.x2} ${s.y2} Z`}
                    fill={s.color}
                    stroke="#FFF"
                    strokeWidth="2"
                />
            ))}
        </svg>
    );
};

const QuestionnairePage = () => {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const [expandedId, setExpandedId] = useState(null);
    const toggle = (id) => setExpandedId(expandedId === id ? null : id);

    const ChevronDir = isRtl ? ChevronLeft : ChevronRight;

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <div>
                    <div style={styles.breadcrumbs}>
                        <span>Dashboard</span>
                        <ChevronDir size={14} />
                        <span style={styles.activeBreadcrumb}>{t('questionnaire.title')}</span>
                    </div>
                    <h1 style={styles.title}>{t('questionnaire.title')}</h1>
                    <p style={styles.subtitle}>{t('questionnaire.subtitle')}</p>
                </div>
                <button style={styles.exportBtn}>
                    <Download size={18} />
                    {t('questionnaire.exportBtn')}
                </button>
            </div>

            <div style={styles.lastUpdated}>
                {t('questionnaire.lastUpdated')} <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{stats.lastUpdated}</span>
            </div>

            {/* Stats */}
            <div style={styles.statsGrid}>
                {[
                    { icon: <HelpCircle size={28} color="#A68B50" />, value: stats.totalQuestions, label: t('questionnaire.stats.totalQuestions') },
                    { icon: <Users size={28} color="#A68B50" />, value: stats.totalResponses, label: t('questionnaire.stats.totalResponses') },
                    { icon: <PieChart size={28} color="#A68B50" />, value: `${stats.completionRate}%`, label: t('questionnaire.stats.completionRate') },
                ].map((item, i) => (
                    <div key={i} style={styles.statCard}>
                        <div style={styles.iconCircle}>{item.icon}</div>
                        <div>
                            <div style={styles.statValue}>{item.value}</div>
                            <div style={styles.statLabel}>{item.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Questions */}
            <div style={styles.questionsHeader}>
                <h2 style={styles.sectionTitle}>{t('questionnaire.questions')}</h2>
                <span style={styles.countBadge}>{t('questionnaire.countBadge', { count: questions.length })}</span>
            </div>

            <div style={styles.questionsList}>
                {questions.map((q) => (
                    <div key={q.id} style={styles.questionCard}>
                        <div style={styles.questionMain} onClick={() => toggle(q.id)}>
                            <div style={styles.leftInfo}>
                                <div style={styles.numberBadge}>{q.number}</div>
                                <div>
                                    <div style={styles.questionRow}>
                                        <h3 style={styles.questionText}>{q.text}</h3>
                                        <span style={styles.typeBadge}>{q.type}</span>
                                    </div>
                                    <div style={styles.metaRow}>
                                        <div style={styles.metaItem}><Users size={14} /><span>{q.responses} responses</span></div>
                                        <div style={styles.metaItem}><List size={14} /><span>{q.optionsCount} options</span></div>
                                    </div>
                                </div>
                            </div>
                            <div>{expandedId === q.id ? <ChevronUp size={24} color="#A68B50" /> : <ChevronDown size={24} color="#A68B50" />}</div>
                        </div>

                        {expandedId === q.id && (
                            <div style={styles.expandedContent}>
                                <div style={styles.divider} />
                                <p style={styles.answerDistLabel}>Answer Distribution</p>
                                <div style={styles.optionsList}>
                                    {q.options.map((opt, idx) => (
                                        <div key={idx} style={styles.optionCard}>
                                            <div style={styles.optionCardTop}>
                                                <div>
                                                    <div style={styles.optionName}>{opt.label}</div>
                                                    <div style={styles.tagRow}>
                                                        {opt.tags.map((tag, ti) => (
                                                            <span key={ti} style={styles.tag}>{tag}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div style={styles.optionStat}>
                                                    <span style={styles.optionPct}>{opt.percentage}%</span>
                                                    <span style={styles.optionGuests}>{opt.guests} Guests</span>
                                                </div>
                                            </div>
                                            <div style={styles.progressTrack}>
                                                <div style={{ ...styles.progressFill, width: `${opt.percentage}%` }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Guest Preference Insights */}
            <div style={styles.insightsCard}>
                <div style={styles.insightsHeader}>
                    <h2 style={styles.sectionTitle}>Guest Preference Insights</h2>
                    <p style={styles.insightsSubtitle}>Distribution Of Guest Interests Based On Questionnaire Responses</p>
                </div>

                <div style={styles.insightsBody}>
                    <div style={styles.chartArea}>
                        <div style={{ position: 'relative' }}>
                            <PieChartSVG data={insightData} />
                        </div>
                        <div style={styles.chartLegend}>
                            {insightData.map((item, i) => (
                                <div key={i} style={styles.legendItem}>
                                    <div style={{ ...styles.legendDot, backgroundColor: item.color }} />
                                    <span style={styles.legendLabel}>{item.label}</span>
                                    <span style={{ ...styles.legendPct, color: item.color }}>{item.percentage}%</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={styles.insightBarsArea}>
                        {insightData.map((item, i) => (
                            <div key={i} style={styles.insightBarRow}>
                                <div style={styles.insightBarTop}>
                                    <div style={styles.insightBarLabel}>
                                        <div style={{ ...styles.legendDotSmall, backgroundColor: item.color }} />
                                        <span>{item.label}</span>
                                    </div>
                                    <span style={{ ...styles.insightBarPct, color: item.color }}>{item.percentage}%</span>
                                </div>
                                <div style={styles.progressTrack}>
                                    <div style={{ ...styles.progressFill, width: `${item.percentage}%`, backgroundColor: '#A68B50' }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={styles.keyInsightBox}>
                    <div style={styles.keyInsightTitle}>
                        <Sparkles size={18} color="#A68B50" />
                        <span>Key Insight</span>
                    </div>
                    <p style={styles.keyInsightText}>
                        <strong>38% of guests</strong> show strong interest in wellness facilities, making it the most popular preference segment. Consider highlighting spa and wellness offerings in communications to this group.
                    </p>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { padding: '24px 48px', display: 'flex', flexDirection: 'column', gap: '24px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    breadcrumbs: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-muted)', marginBottom: '6px' },
    activeBreadcrumb: { color: 'var(--text-main)', fontWeight: '500' },
    title: { fontSize: '28px', fontWeight: '700', color: 'var(--text-main)' },
    subtitle: { fontSize: '15px', color: 'var(--text-muted)' },
    exportBtn: {
        display: 'flex', alignItems: 'center', gap: '10px',
        backgroundColor: '#A68B50', color: '#FFF', border: 'none',
        padding: '12px 28px', borderRadius: '16px', fontWeight: '600', cursor: 'pointer', fontSize: '15px',
    },
    lastUpdated: { fontSize: '15px', color: 'var(--text-muted)', marginTop: '-8px' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' },
    statCard: {
        backgroundColor: '#FFF', padding: '32px', borderRadius: '20px',
        border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '20px',
    },
    iconCircle: { width: '64px', height: '64px', borderRadius: '32px', backgroundColor: '#F9F7F2', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    statValue: { fontSize: '32px', fontWeight: '700', color: 'var(--text-main)', lineHeight: '1' },
    statLabel: { fontSize: '15px', color: 'var(--text-muted)', marginTop: '4px' },
    // Insights
    insightsCard: {
        backgroundColor: '#FFF', padding: '36px', borderRadius: '20px',
        border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '28px',
    },
    insightsHeader: { display: 'flex', flexDirection: 'column', gap: '4px' },
    insightsSubtitle: { fontSize: '15px', color: 'var(--text-muted)' },
    insightsBody: { display: 'grid', gridTemplateColumns: '260px 1fr', gap: '48px', alignItems: 'center' },
    chartArea: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' },
    chartLegend: { display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' },
    legendItem: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' },
    legendDot: { width: '12px', height: '12px', borderRadius: '50%', flexShrink: 0 },
    legendLabel: { flex: 1, color: 'var(--text-main)', fontWeight: '500' },
    legendPct: { fontWeight: '700', fontSize: '15px' },
    insightBarsArea: { display: 'flex', flexDirection: 'column', gap: '20px' },
    insightBarRow: { display: 'flex', flexDirection: 'column', gap: '8px' },
    insightBarTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    insightBarLabel: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px', fontWeight: '500', color: 'var(--text-main)' },
    legendDotSmall: { width: '10px', height: '10px', borderRadius: '50%' },
    insightBarPct: { fontWeight: '700', fontSize: '16px' },
    keyInsightBox: {
        backgroundColor: '#F9F7F2', borderRadius: '12px', padding: '20px 24px',
        display: 'flex', flexDirection: 'column', gap: '8px',
        border: '1px solid rgba(166,139,80,0.2)',
    },
    keyInsightTitle: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px', fontWeight: '700', color: 'var(--primary)' },
    keyInsightText: { fontSize: '15px', color: 'var(--text-main)', lineHeight: '1.6' },
    // Questions
    questionsHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' },
    sectionTitle: { fontSize: '22px', fontWeight: '700', color: 'var(--text-main)' },
    countBadge: { backgroundColor: '#F3F0E9', color: '#A68B50', padding: '4px 16px', borderRadius: '12px', fontSize: '14px', fontWeight: '600' },
    questionsList: { display: 'flex', flexDirection: 'column', gap: '16px' },
    questionCard: { backgroundColor: '#FFF', borderRadius: '16px', border: '1px solid var(--border)', overflow: 'hidden' },
    questionMain: { padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' },
    leftInfo: { display: 'flex', alignItems: 'center', gap: '24px' },
    numberBadge: {
        width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#A68B50',
        color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '18px', fontWeight: '700', flexShrink: 0,
    },
    questionRow: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' },
    questionText: { fontSize: '18px', fontWeight: '700', color: 'var(--text-main)' },
    typeBadge: { backgroundColor: '#F8F9FA', border: '1px solid var(--border)', padding: '2px 12px', borderRadius: '12px', fontSize: '12px', color: 'var(--text-muted)' },
    metaRow: { display: 'flex', gap: '16px' },
    metaItem: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: 'var(--text-muted)' },
    expandedContent: { padding: '0 32px 32px' },
    divider: { height: '1px', backgroundColor: 'var(--border)', marginBottom: '20px' },
    answerDistLabel: { fontSize: '16px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '16px' },
    optionsList: { display: 'flex', flexDirection: 'column', gap: '14px' },
    optionCard: {
        backgroundColor: '#FAFAFA', borderRadius: '14px',
        border: '1px solid var(--border)', padding: '18px 20px',
        display: 'flex', flexDirection: 'column', gap: '12px',
    },
    optionCardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
    optionName: { fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' },
    tagRow: { display: 'flex', flexWrap: 'wrap', gap: '6px' },
    tag: {
        backgroundColor: '#FFF', border: '1px solid var(--border)',
        borderRadius: '20px', padding: '2px 12px',
        fontSize: '13px', color: 'var(--text-muted)',
    },
    optionStat: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px', flexShrink: 0 },
    optionPct: { fontSize: '22px', fontWeight: '700', color: '#A68B50', lineHeight: '1' },
    optionGuests: { fontSize: '13px', color: 'var(--text-muted)' },
    progressTrack: { height: '8px', backgroundColor: '#E8E0D0', borderRadius: '4px', overflow: 'hidden' },
    progressFill: { height: '100%', backgroundColor: '#A68B50', borderRadius: '4px', transition: 'width 0.5s ease-out' },
};

export default QuestionnairePage;
