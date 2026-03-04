export const mockPromos = [
    {
        id: 'PRM-001',
        code: 'WELCOME20',
        type: 'Percentage',
        value: '20',
        usage: 45,
        limit: 100,
        validFrom: '2026-01-01',
        validUntil: '2026-12-31',
        status: 'Active',
        description: '20% discount for first-time guests on all room bookings.'
    },
    {
        id: 'PRM-002',
        code: 'FREESHIP',
        type: 'Fixed Amount',
        value: '0',
        usage: 120,
        limit: 500,
        validFrom: '2026-02-01',
        validUntil: '2026-03-01',
        status: 'Expired',
        description: 'Complimentary shipping on all gift shop items ordered via app.'
    },
    {
        id: 'PRM-003',
        code: 'SPA50OFF',
        type: 'Percentage',
        value: '50',
        usage: 12,
        limit: 50,
        validFrom: '2026-02-15',
        validUntil: '2026-04-15',
        status: 'Active',
        description: 'Special 50% discount on all spa treatments during weekdays.'
    },
    {
        id: 'PRM-004',
        code: 'LATECHECK',
        type: 'Fixed Amount',
        value: '0',
        usage: 8,
        limit: 20,
        validFrom: '2026-03-01',
        validUntil: '2026-03-31',
        status: 'Active',
        description: 'Free late check-out till 4:00 PM for premium members.'
    }
];
