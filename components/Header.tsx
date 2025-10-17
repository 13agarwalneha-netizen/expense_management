
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAppContext } from '../state/StoreProvider';

const Header: React.FC = () => {
    const { state } = useAppContext();
    const activeLinkClass = "text-white bg-indigo-700";
    const defaultLinkClass = "text-indigo-100 hover:bg-indigo-700 hover:text-white";

    return (
        <header className="bg-indigo-600 shadow-md">
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                         <NavLink to="/" className="text-white font-bold text-xl">
                            ExpenseShare
                        </NavLink>
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                <NavLink to="/groups" className={({ isActive }) => `${isActive ? activeLinkClass : defaultLinkClass} px-3 py-2 rounded-md text-sm font-medium`}>
                                    Groups
                                </NavLink>
                                <NavLink to="/profile" className={({ isActive }) => `${isActive ? activeLinkClass : defaultLinkClass} px-3 py-2 rounded-md text-sm font-medium`}>
                                    Profile
                                </NavLink>
                            </div>
                        </div>
                    </div>
                    {state.currentUser && (
                         <div className="text-indigo-100 text-sm">
                            Signed in as <span className="font-semibold">{state.currentUser.name}</span>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Header;
