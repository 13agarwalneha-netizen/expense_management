
import React from 'react';
import { useAppContext } from '../state/StoreProvider';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/formatCurrency';

const Home: React.FC = () => {
  const { state } = useAppContext();
  const { currentUser, groups } = state;

  if (!currentUser) return null;

  const totalExpenses = groups.reduce((acc, group) => 
    acc + group.expenses.reduce((expAcc, exp) => expAcc + exp.amount, 0), 0);

  const userGroups = groups.filter(g => g.members.some(m => m.id === currentUser.id));

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h1 className="text-3xl font-bold text-gray-800">Hello, {currentUser.name}!</h1>
        <p className="text-gray-600 mt-2">Welcome back to your ExpenseShare dashboard.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Total Groups</h3>
          <p className="text-3xl font-bold text-indigo-600 mt-2">{userGroups.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Total Expenses Tracked</h3>
          <p className="text-3xl font-bold text-indigo-600 mt-2">{formatCurrency(totalExpenses)}</p>
        </div>
         <div className="bg-white p-6 rounded-lg shadow flex flex-col items-center justify-center">
          <Link to="/groups" className="w-full text-center bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 font-semibold">
            Manage Your Groups
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
