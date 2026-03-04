import React from 'react';

const StatusBadge = ({ status, colors }) => {
    const color = colors[status] || 'var(--text-muted)';

    return (
        <span style={{
            padding: '4px 10px',
            borderRadius: '6px',
            fontSize: '11px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.3px',
            backgroundColor: `${color}15`,
            color: color,
            display: 'inline-block',
            whiteSpace: 'nowrap'
        }}>
            {status}
        </span>
    );
};

export default StatusBadge;
