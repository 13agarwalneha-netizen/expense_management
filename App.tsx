
import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAppContext } from './state/StoreProvider';
import Home from './pages/Home';
import Groups from './pages/Groups';
import AddExpense from './pages/AddExpense';
import GroupDetail from './pages/GroupDetail';
import Profile from './pages/Profile';
import Layout from './components/Layout';

const UserSelection: React.FC = () => {
    const { state, dispatch } = useAppContext();
    const [selectedUserId, setSelectedUserId] = useState<string>('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedUserId) {
            dispatch({ type: 'SET_CURRENT_USER', payload: selectedUserId });
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
                <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Welcome to ExpenseShare</h1>
                <form onSubmit={handleLogin}>
                    <label htmlFor="user-select" className="block text-sm font-medium text-gray-700 mb-2">
                        Select your username to sign in:
                    </label>
                    <select
                        id="user-select"
                        value={selectedUserId}
                        onChange={(e) => setSelectedUserId(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    >
                        <option value="" disabled>--Please choose a user--</option>
                        {state.users.map(user => (
                            <option key={user.id} value={user.id}>{user.name}</option>
                        ))}
                    </select>
                    <button
                        type="submit"
                        disabled={!selectedUserId}
                        className="w-full mt-6 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400"
                    >
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
};


function App() {
    const { state } = useAppContext();

    if (!state.currentUser) {
        return <UserSelection />;
    }

    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/groups" element={<Groups />} />
                <Route path="/group/:groupId" element={<GroupDetail />} />
                <Route path="/group/:groupId/add-expense" element={<AddExpense />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Layout>
    );
}

export default App;
