
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../state/StoreProvider';

const AddExpense: React.FC = () => {
  const { groupId } = useParams<{ groupId: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useAppContext();
  const group = state.groups.find(g => g.id === groupId);

  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [paidById, setPaidById] = useState(state.currentUser?.id || '');
  const [participantIds, setParticipantIds] = useState<string[]>(group?.members.map(m => m.id) || []);
  const [error, setError] = useState('');

  if (!group) {
    return <div>Group not found.</div>;
  }

  const handleParticipantChange = (userId: string) => {
    setParticipantIds(prev =>
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid amount greater than zero.');
      return;
    }
    if (participantIds.length < 1) { // 1 is okay for personal expense, but 2 makes sense for splitting
      setError('Please select at least one participant.');
      return;
    }

    dispatch({
      type: 'ADD_EXPENSE',
      payload: {
        groupId: group.id,
        description,
        amount: numericAmount,
        paidById,
        participantIds,
      },
    });
    navigate(`/group/${group.id}`);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Add Expense to "{group.name}"</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow space-y-6">
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
          <input type="text" id="description" value={description} onChange={e => setDescription(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"/>
        </div>
        <div className="flex space-x-4">
          <div className="flex-1">
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Amount (INR)</label>
            <input type="number" id="amount" value={amount} onChange={e => setAmount(e.target.value)} required min="0.01" step="0.01" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"/>
          </div>
          <div className="flex-1">
            <label htmlFor="paidBy" className="block text-sm font-medium text-gray-700">Paid by</label>
            <select id="paidBy" value={paidById} onChange={e => setPaidById(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm">
              {group.members.map(member => (
                <option key={member.id} value={member.id}>{member.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Split equally among</label>
          <div className="mt-2 grid grid-cols-2 gap-4">
            {group.members.map(member => (
              <div key={member.id} className="flex items-center">
                <input id={`participant-${member.id}`} type="checkbox" checked={participantIds.includes(member.id)} onChange={() => handleParticipantChange(member.id)} className="h-4 w-4 text-indigo-600 border-gray-300 rounded"/>
                <label htmlFor={`participant-${member.id}`} className="ml-3 block text-sm text-gray-900">{member.name}</label>
              </div>
            ))}
          </div>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <div className="flex justify-end space-x-4">
            <button type="button" onClick={() => navigate(-1)} className="bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300">Cancel</button>
            <button type="submit" className="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">Add Expense</button>
        </div>
      </form>
    </div>
  );
};

export default AddExpense;
