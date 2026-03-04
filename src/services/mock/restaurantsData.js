export const mockRestaurants = [
    {
        id: 'RES-001',
        name: 'Azure',
        cuisine: 'Mediterranean Fine Dining',
        status: 'Open',
        pricing: 'Included',
        hours: '6:00 PM - 11:00 PM',
        location: 'Level 24 - Main Tower',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        description: 'Exquisite Mediterranean cuisine with fresh seafood and premium ingredients. Ocean-view terrace seating available.',
        menuLink: 'https://www.scanmenu.com/restaurantazure',
        menuCategories: [
            {
                id: 'cat-1',
                name: 'Starters',
                items: [
                    { id: 'item-1', name: 'Fresh Oysters', description: 'Selection of fresh seasonal oysters with mignonette sauce', price: '24.00', isAvailable: true },
                    { id: 'item-2', name: 'Burrata Salad', description: 'Creamy burrata, heirloom tomatoes, basil pestos', price: '18.00', isAvailable: true }
                ]
            },
            {
                id: 'cat-2',
                name: 'Main Course',
                items: [
                    { id: 'item-3', name: 'Grilled Sea Bass', description: 'Mediterranean sea bass with roasted vegetables', price: '42.00', isAvailable: true },
                    { id: 'item-4', name: 'Lobster Risotto', description: 'Creamy carnaroli rice with fresh Atlantic lobster', price: '48.00', isAvailable: true }
                ]
            }
        ]
    },
    {
        id: 'RES-002',
        name: 'The Grand Buffet',
        cuisine: 'International Buffet',
        status: 'Open',
        pricing: 'Paid',
        hours: '6:30 AM - 10:30 PM',
        location: 'Level 24 - Main Tower',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
        description: 'A wide variety of international dishes served in a luxurious buffet setting.',
        menuLink: 'https://www.scanmenu.com/grandbuffet',
        menuCategories: []
    },
    {
        id: 'RES-003',
        name: 'Sakura Sushi Bar',
        cuisine: 'Japanese',
        status: 'Open',
        pricing: 'Paid',
        hours: '6:30 AM - 10:30 PM',
        location: 'Level 5 - East Wing',
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
        description: 'Authentic Japanese sushi and sashimi prepared by master chefs.',
        menuLink: 'https://www.scanmenu.com/sakura',
        menuCategories: []
    }
];
