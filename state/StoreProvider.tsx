
import React, { createContext, useReducer, useEffect, useContext, ReactNode } from 'react';
import { AppState, Action, User } from './types';
import { MOCK_STATE } from './mockData';

const LOCAL_STORAGE_KEY = 'expenseShareState';

const initialState: AppState = {
  users: [],
  groups: [],
  currentUser: null,
};

const AppContext = createContext<{ state: AppState; dispatch: React.Dispatch<Action> }>({
  state: initialState,
  dispatch: () => null,
});

const reducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'SET_CURRENT_USER': {
      const user = state.users.find(u => u.id === action.payload);
      return { ...state, currentUser: user || null };
    }
    case 'CREATE_GROUP': {
      const { name, memberIds } = action.payload;
      const members = state.users.filter(u => memberIds.includes(u.id));
      const newGroup = {
        id: `group-${Date.now()}`,
        name,
        members,
        expenses: [],
      };
      return { ...state, groups: [...state.groups, newGroup] };
    }
    case 'ADD_EXPENSE': {
      const { groupId, description, amount, paidById, participantIds } = action.payload;
      const amountInPaise = Math.round(amount * 100);
      const sharePerPerson = Math.floor(amountInPaise / participantIds.length);
      const remainder = amountInPaise % participantIds.length;
      
      const payer = state.users.find(u => u.id === paidById);

      const newExpense = {
        id: `expense-${Date.now()}`,
        description,
        amount: amountInPaise,
        paidById,
        paidByName: payer?.name || 'Unknown',
        splitBetween: participantIds.map((id, index) => ({
          userId: id,
          amount: sharePerPerson + (index < remainder ? 1 : 0),
        })),
        createdAt: new Date().toISOString(),
      };

      return {
        ...state,
        groups: state.groups.map(group =>
          group.id === groupId
            ? { ...group, expenses: [...group.expenses, newExpense] }
            : group
        ),
      };
    }
    case 'RESET_DATA':
      return { ...MOCK_STATE, currentUser: state.currentUser };
    default:
      return state;
  }
};

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState, () => {
    try {
      const localData = localStorage.getItem(LOCAL_STORAGE_KEY);
      return localData ? JSON.parse(localData) : MOCK_STATE;
    } catch (error) {
      console.error("Could not parse localStorage data", error);
      return MOCK_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Could not save state to localStorage", error);
    }
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
