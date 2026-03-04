export const mockStats = [
    { label: 'Active Requests', value: 6, icon: 'Clock', color: '#A68B50' },
    { label: 'Completed Requests', value: 4, icon: 'CheckCircle', color: '#A68B50' },
    { label: 'Available Facilities', value: 5, icon: 'Building2', color: '#A68B50' },
    { label: 'Available Restaurants', value: 8, icon: 'Utensils', color: '#A68B50' },
    { label: 'Upcoming Events', value: 4, icon: 'Calendar', color: '#A68B50' },
    { label: 'Active Offers', value: 6, icon: 'Tag', color: '#A68B50' },
];

export const mockRequests = [
    { id: '#Sr7', guest: 'Ahmed Mohamed', room: '220', category: 'Laundry', status: 'Submitted', created: '30min ago' },
    { id: '#Sr5', guest: 'Mohamed Ali', room: '603', category: 'Wake-Up Call', status: 'In Progress', created: '45min ago' },
    { id: '#Sr2', guest: 'Nour Ahmed', room: '432', category: 'Housekeeping', status: 'Cancelled', created: '1hr ago' },
    { id: '#Sr6', guest: 'Ahmed Khalid', room: '804', category: 'Book A Taxi', status: 'Submitted', created: '1hr 10min ago' },
];

export const statusColors = {
    'Submitted': 'var(--status-submitted)',
    'In Progress': 'var(--status-in-progress)',
    'Completed': 'var(--status-completed)',
    'Escalated': 'var(--status-escalated)',
    'Reopened': 'var(--status-reopened)',
    'Cancelled': 'var(--status-cancelled)',
};
