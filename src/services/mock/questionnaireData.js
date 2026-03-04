export const mockQuestionnaireStats = {
    totalQuestions: 4,
    totalResponses: 247,
    completionRate: 89,
    lastUpdated: 'February 24, 2026 At 10:30 AM'
};

export const mockQuestions = [
    {
        id: 'Q-001',
        number: '01',
        text: 'What Type Of Activities Interest You Most?',
        type: 'Multiple Choice',
        responses: 247,
        optionsCount: 4,
        options: [
            { label: 'Swimming & Spa', percentage: 45 },
            { label: 'Guided Tours', percentage: 25 },
            { label: 'Cooking Classes', percentage: 15 },
            { label: 'Gym & Fitness', percentage: 15 }
        ]
    },
    {
        id: 'Q-002',
        number: '02',
        text: 'What Is Your Preferred Dining Style?',
        type: 'Multiple Choice',
        responses: 247,
        optionsCount: 4,
        options: [
            { label: 'Fine Dining', percentage: 40 },
            { label: 'Casual Buffet', percentage: 35 },
            { label: 'In-Room Dining', percentage: 15 },
            { label: 'Outdoor Cafe', percentage: 10 }
        ]
    },
    {
        id: 'Q-003',
        number: '03',
        text: 'Are You Traveling With Children?',
        type: 'Multiple Choice',
        responses: 336,
        optionsCount: 3,
        options: [
            { label: 'No', percentage: 65 },
            { label: 'Yes (1-2 Children)', percentage: 25 },
            { label: 'Yes (3+ Children)', percentage: 10 }
        ]
    },
    {
        id: 'Q-004',
        number: '04',
        text: 'How Did You Hear About Us?',
        type: 'Multiple Choice',
        responses: 240,
        optionsCount: 5,
        options: [
            { label: 'Social Media', percentage: 30 },
            { label: 'Friends & Family', percentage: 25 },
            { label: 'Online Search', percentage: 20 },
            { label: 'Travel Agent', percentage: 15 },
            { label: 'Others', percentage: 10 }
        ]
    }
];
