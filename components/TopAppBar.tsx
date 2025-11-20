import React, { useState, useEffect } from 'react';
import { PhoneIcon, SearchIcon, UserCircleIcon, ClockIcon, DashboardIcon } from './icons/Icons';

interface TopAppBarProps {
    onNewCall: () => void;
    onLogout: () => void;
    onAgentDashboardOpen: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({ onNewCall, onLogout, onAgentDashboardOpen }) => {
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between shadow-sm z-10 shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-[#1E63F0]">LAS</span>
            <span className="text-sm font-semibold text-gray-500">Call Center</span>
        </div>
        <div className="relative hidden md:block">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Global Search (Ctrl+/)" 
            className="bg-gray-100 rounded-md pl-10 pr-4 py-2 w-64 focus:ring-2 focus:ring-[#1E63F0] focus:outline-none transition"
          />
        </div>
        <button onClick={onAgentDashboardOpen} className="hidden md:flex items-center gap-2 bg-gray-100 text-gray-600 hover:bg-gray-200 px-3 py-2 rounded-md text-sm font-semibold">
            <DashboardIcon className="h-5 w-5" />
            Agent Dashboard
        </button>
      </div>
      <div className="flex items-center gap-4 text-sm text-gray-600">
        <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">ID: 246043</span>
        <div className="flex items-center gap-2">
            <PhoneIcon className="h-4 w-4 text-gray-500" />
            <span>0316-XXXXXXX</span>
        </div>
        <div className="flex items-center gap-2">
            <UserCircleIcon className="h-5 w-5 text-gray-500" />
            <span className="font-semibold">Asad</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-base bg-gray-100 text-gray-800 px-3 py-1 rounded-md">
            <ClockIcon className="h-5 w-5 text-[#1E63F0]" />
            <span>{formatTime(timer)}</span>
        </div>
        <div className="h-6 w-px bg-gray-200"></div>
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1C7C54] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#1C7C54]"></span>
        </span>
        <span className="font-semibold text-[#1C7C54]">Connected</span>
        <button onClick={onNewCall} className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-md text-sm font-semibold">
            New Caller
        </button>
        <button onClick={onLogout} className="bg-red-50 text-red-600 hover:bg-red-100 px-3 py-1.5 rounded-md text-sm font-semibold">
            Logout
        </button>
      </div>
    </header>
  );
};