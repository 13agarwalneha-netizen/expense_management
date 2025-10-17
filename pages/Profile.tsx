
import React from 'react';
import { useAppContext } from '../state/StoreProvider';
import { useNavigate } from 'react-router-dom';

const Profile: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const navigate = useNavigate();

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset all data? This will restore the demo data and cannot be undone.')) {
        // First reset the data in localStorage
        dispatch({ type: 'RESET_DATA' });
        // Then, clear the current user which will trigger a re-render to the UserSelection screen
        dispatch({ type: 'SET_CURRENT_USER', payload: '' }); 
        // Navigate to home which will then be redirected to user selection
        navigate('/');
    }
  };

  if (!state.currentUser) {
    return <div>Please sign in to view your profile.</div>;
  }

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow">
      <h1 className="text-2xl font-bold text-center mb-4">Profile</h1>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="font-medium text-gray-600">Username:</span>
          <span className="font-semibold text-gray-800">{state.currentUser.name}</span>
        </div>
        <div className="border-t pt-4">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Danger Zone</h2>
            <p className="text-sm text-gray-500 mb-4">Resetting will delete all your groups and expenses and restore the initial demo data.</p>
            <button
                onClick={handleResetData}
                className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
                Reset Demo Data
            </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
