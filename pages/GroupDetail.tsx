
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../state/StoreProvider';
import { formatCurrency } from '../utils/formatCurrency';
import { simplifyDebts, Balance, Transaction } from '../utils/simplifyDebts';
import { Expense } from '../state/types';

const GroupDetail: React.FC = () => {
  const { groupId } = useParams<{ groupId: string }>();
  const { state } = useAppContext();
  const group = state.groups.find(g => g.id === groupId);

  if (!group) {
    return <div>Group not found.</div>;
  }

  const calculateBalances = (): Balance[] => {
    const balances = new Map<string, number>();
    group.members.forEach(member => balances.set(member.id, 0));

    group.expenses.forEach(expense => {
      const paidBy = expense.paidById;
      balances.set(paidBy, (balances.get(paidBy) || 0) + expense.amount);

      expense.splitBetween.forEach(share => {
        balances.set(share.userId, (balances.get(share.userId) || 0) - share.amount);
      });
    });

    return group.members.map(member => ({
      userId: member.id,
      userName: member.name,
      balancePaise: balances.get(member.id) || 0,
    }));
  };

  const balances = calculateBalances();
  const transactions = simplifyDebts(JSON.parse(JSON.stringify(balances)));

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">{group.name}</h1>
        <Link 
          to={`/group/${groupId}/add-expense`}
          className="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
        >
          Add Expense
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Balances</h2>
          <div className="bg-white shadow rounded-lg p-4">
            <ul className="divide-y divide-gray-200">
              {balances.map(b => (
                <li key={b.userId} className="py-3 flex justify-between items-center">
                  <span>{b.userName}</span>
                  <span className={`font-semibold ${b.balancePaise >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {b.balancePaise >= 0 ? "gets back " : "owes "}
                    {formatCurrency(Math.abs(b.balancePaise))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Settle Up</h2>
          <div className="bg-white shadow rounded-lg p-4">
            {transactions.length > 0 ? (
              <ul className="space-y-3">
                {transactions.map((t, i) => (
                  <li key={i} className="flex items-center text-gray-700">
                     <span className="font-bold text-red-600">{t.fromName}</span>
                     <span className="mx-2">→</span>
                     <span className="font-bold text-green-600">{t.toName}</span>
                     <span className="ml-auto font-mono">{formatCurrency(t.amountPaise)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">All debts are settled!</p>
            )}
          </div>
        </div>
      </div>

       <div>
          <h2 className="text-2xl font-semibold mb-4">Expenses ({group.expenses.length})</h2>
          <div className="bg-white shadow rounded-lg">
            <ul className="divide-y divide-gray-200">
            {group.expenses.slice().reverse().map((expense: Expense) => (
              <li key={expense.id} className="p-4">
                <div className="flex justify-between">
                    <div>
                        <p className="text-lg font-medium">{expense.description}</p>
                        <p className="text-sm text-gray-500">Paid by {expense.paidByName}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-lg font-semibold">{formatCurrency(expense.amount)}</p>
                        <p className="text-sm text-gray-500">{new Date(expense.createdAt).toLocaleDateString()}</p>
                    </div>
                </div>
              </li>
            ))}
            </ul>
          </div>
        </div>
    </div>
  );
};

export default GroupDetail;
