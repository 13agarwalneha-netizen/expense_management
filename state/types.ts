
export interface User {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number; // in paise
  paidById: string;
  paidByName: string;
  splitBetween: { userId: string; amount: number }[]; // amount in paise
  createdAt: string;
}

export interface Group {
  id: string;
  name: string;
  members: User[];
  expenses: Expense[];
}

export interface AppState {
  users: User[];
  groups: Group[];
  currentUser: User | null;
}

export type Action =
  | { type: 'SET_CURRENT_USER'; payload: string }
  | { type: 'CREATE_GROUP'; payload: { name: string; memberIds: string[] } }
  | {
      type: 'ADD_EXPENSE';
      payload: {
        groupId: string;
        description: string;
        amount: number; // in rupees
        paidById: string;
        participantIds: string[];
      };
    }
  | { type: 'RESET_DATA' };
