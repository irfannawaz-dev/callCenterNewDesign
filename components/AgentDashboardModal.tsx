import React from 'react';
import { XIcon } from './icons/Icons';

interface AgentDashboardModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const dashboardData = {
    total: 3246,
    initiated: 8,
    completed: 4,
    reviewed: 0,
    referred: 0,
    corrected: 0,
    advised: 0,
    closed: 3232,
};

const StatBox: React.FC<{label: string, value: number, color: string}> = ({ label, value, color }) => {
    const colorClasses = {
        gray: 'border-gray-400',
        yellow: 'border-yellow-400',
        green: 'border-green-500',
        cyan: 'border-cyan-400',
        blue: 'border-blue-400',
        red: 'border-red-500',
    };

    return (
        <div className={`bg-white p-4 rounded-md border ${colorClasses[color]} flex justify-between items-start shadow-sm`}>
             <p className="text-md font-semibold text-gray-700">{label}</p>
             <p className="text-3xl font-bold text-gray-800">{value}</p>
        </div>
    );
};

export const AgentDashboardModal: React.FC<AgentDashboardModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-gray-100 rounded-xl shadow-2xl w-full max-w-5xl relative" onClick={e => e.stopPropagation()}>
                <main className="p-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold">Agent Dashboard</h2>
                            <button className="px-3 py-1.5 rounded-md border bg-white hover:bg-gray-100 text-sm font-semibold">
                                Refresh
                            </button>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <StatBox label="Total" value={dashboardData.total} color="gray" />
                            <StatBox label="Initiated" value={dashboardData.initiated} color="yellow" />
                            <StatBox label="Completed" value={dashboardData.completed} color="green" />
                            <StatBox label="Reviewed (Approved)" value={dashboardData.reviewed} color="cyan" />
                            <StatBox label="Referred" value={dashboardData.referred} color="gray" />
                            <StatBox label="Corrected" value={dashboardData.corrected} color="blue" />
                            <StatBox label="Advised" value={dashboardData.advised} color="blue" />
                            <StatBox label="Closed" value={dashboardData.closed} color="red" />
                        </div>
                    </div>
                </main>
                 <button onClick={onClose} className="absolute top-2 right-2 p-1 rounded-full hover:bg-gray-200 text-gray-600">
                    <XIcon className="h-6 w-6" />
                </button>
            </div>
        </div>
    );
};