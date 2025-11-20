import React from 'react';
import { XIcon } from './icons/Icons';
import { CallerProfileStats } from '../types';

interface CallerProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const profileData: CallerProfileStats = {
    total: 14,
    closed: 0,
    initiated: 8,
    completed: 4,
    approved: "None",
    corrected: "None",
    refer: "None",
    advised: "None",
};

export const CallerProfileModal: React.FC<CallerProfileModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-gray-100 rounded-xl shadow-2xl w-full max-w-4xl h-auto flex flex-col" onClick={e => e.stopPropagation()}>
                 <header className="p-3 border-b border-gray-300 bg-white rounded-t-xl flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-6 text-sm font-semibold">
                       <span>Caller: 02100000000</span>
                       <span>Query ID: 246043</span>
                    </div>
                     <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
                        <XIcon className="h-6 w-6 text-gray-500" />
                    </button>
                    <span className="text-sm font-semibold">Caller ID:</span>
                </header>

                <main className="flex-1 p-6 overflow-y-auto">
                    <div className="bg-orange-300 text-center py-2 mb-6">
                        <h1 className="text-blue-800 font-bold text-xl">Current caller's history</h1>
                    </div>
                    <div className="bg-gray-300 p-4 rounded-lg shadow-inner">
                        <div className="flex items-end space-x-4 mb-4">
                            <div className="flex-1">
                                <label className="block text-sm font-semibold">Agent ID</label>
                                <input type="text" defaultValue="64" className="w-full mt-1 p-2 border rounded-md"/>
                            </div>
                             <div className="flex-1">
                                <label className="block text-sm font-semibold">From</label>
                                <input type="date" defaultValue="2023-11-06" className="w-full mt-1 p-2 border rounded-md"/>
                            </div>
                             <div className="flex-1">
                                <label className="block text-sm font-semibold">To</label>
                                <input type="date" defaultValue="2025-11-06" className="w-full mt-1 p-2 border rounded-md"/>
                            </div>
                            <button className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 h-10">Search</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                            <StatBox label="Total" value={profileData.total} />
                            <StatBox label="Closed" value={profileData.closed} />
                            <StatBox label="Initiated" value={profileData.initiated} />
                            <StatBox label="Completed" value={profileData.completed} />
                            <StatBox label="Approved" value={profileData.approved} />
                            <StatBox label="Corrected" value={profileData.corrected} />
                            <StatBox label="Refer" value={profileData.refer} />
                            <StatBox label="Advised" value={profileData.advised} />
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

const StatBox: React.FC<{label: string, value: string | number}> = ({label, value}) => (
    <div className="bg-yellow-400 border border-gray-400 p-2 flex items-center rounded-md">
        <span className="font-bold text-gray-800 w-28">{label} :</span>
        <span className="font-semibold text-gray-800">{value}</span>
    </div>
);