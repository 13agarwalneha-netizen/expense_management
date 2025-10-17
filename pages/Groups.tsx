
import React, { useState } from 'react';
import { useAppContext } from '../state/StoreProvider';
import { Link } from 'react-router-dom';

const Groups: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [newGroupName, setNewGroupName] = useState('');
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([]);
  const { currentUser, users, groups } = state;
  
  if (!currentUser) return null;

  const userGroups = groups.filter(group => group.members.some(m => m.id === currentUser.id));

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGroupName && selectedMemberIds.length > 0 && !selectedMemberIds.includes(currentUser.id)) {
        selectedMemberIds.push(currentUser.id);
    }
    if (newGroupName && selectedMemberIds.length > 1) {
      dispatch({ type: 'CREATE_GROUP', payload: { name: newGroupName, memberIds: selectedMemberIds } });
      setNewGroupName('');
      setSelectedMemberIds([]);
    }
  };

  const handleMemberSelection = (userId: string) => {
    setSelectedMemberIds(prev =>
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold">Your Groups</h1>
        {userGroups.length > 0 ? (
          <div className="bg-white shadow rounded-lg">
            <ul className="divide-y divide-gray-200">
              {userGroups.map(group => (
                <li key={group.id}>
                   <Link to={`/group/${group.id}`} className="block hover:bg-gray-50 p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-lg font-medium text-indigo-600 truncate">{group.name}</p>
                        <span className="text-sm text-gray-500">{group.members.length} members</span>
                      </div>
                   </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-gray-500">You are not a part of any group yet. Create one!</p>
        )}
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Create New Group</h2>
        <form onSubmit={handleCreateGroup} className="bg-white p-6 rounded-lg shadow space-y-4">
          <div>
            <label htmlFor="groupName" className="block text-sm font-medium text-gray-700">Group Name</label>
            <input
              type="text"
              id="groupName"
              value={newGroupName}
              onChange={e => setNewGroupName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Select Members</label>
            <div className="mt-2 space-y-2 max-h-60 overflow-y-auto border border-gray-200 rounded-md p-2">
              {users.filter(u => u.id !== currentUser.id).map(user => (
                <div key={user.id} className="flex items-center">
                  <input
                    id={`user-${user.id}`}
                    type="checkbox"
                    checked={selectedMemberIds.includes(user.id)}
                    onChange={() => handleMemberSelection(user.id)}
                    className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                  />
                  <label htmlFor={`user-${user.id}`} className="ml-3 text-sm text-gray-700">{user.name}</label>
                </div>
              ))}
            </div>
             <p className="text-xs text-gray-500 mt-2">You ({currentUser.name}) will be added automatically.</p>
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">
            Create Group
          </button>
        </form>
      </div>
    </div>
  );
};

export default Groups;
