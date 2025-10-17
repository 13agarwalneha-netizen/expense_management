
import { AppState, User } from './types';

export const MOCK_USERS: User[] = [
  { id: 'user-1', name: 'Aarav' },
  { id: 'user-2', name: 'Priya' },
  { id: 'user-3', name: 'Rohan' },
  { id: 'user-4', name: 'Sanya' },
];

export const MOCK_STATE: AppState = {
  users: MOCK_USERS,
  currentUser: null,
  groups: [
    {
      id: 'group-1',
      name: 'Goa Trip',
      members: MOCK_USERS.slice(0, 3),
      expenses: [
        {
          id: 'expense-1',
          description: 'Flight Tickets',
          amount: 1200000, // 12,000.00 INR in paise
          paidById: 'user-1',
          paidByName: 'Aarav',
          splitBetween: [
            { userId: 'user-1', amount: 400000 },
            { userId: 'user-2', amount: 400000 },
            { userId: 'user-3', amount: 400000 },
          ],
          createdAt: new Date().toISOString(),
        },
      ],
    },
  ],
};
