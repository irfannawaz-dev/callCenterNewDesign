import React from 'react';
import { XIcon, RefreshIcon } from './icons/Icons';

interface ReminderModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const reminderData = [
    { description: 'WA', createdOn: '2025-08-15', createdBy: 'Rabia Binte-e-Rashid', reminderTime: '2016-07-27 23:12:00', isDead: 'Yes' },
    { description: 'WA', createdOn: '2025-08-15', createdBy: 'Rabia Binte-e-Rashid', reminderTime: '2016-07-27 23:12:00', isDead: 'Yes' },
    { description: 'reminder1', createdOn: '2025-08-15', createdBy: 'Rabia Binte-e-Rashid', reminderTime: '2016-07-27 00:00:00', isDead: 'Yes' },
    { description: 'reminder1', createdOn: '2025-08-15', createdBy: 'Rabia Binte-e-Rashid', reminderTime: '2016-07-27 00:00:00', isDead: 'Yes' },
    { description: 'reminder1', createdOn: '2025-08-15', createdBy: 'Rabia Binte-e-Rashid', reminderTime: '2016-07-27 00:00:00', isDead: 'Yes' },
    { description: 'reminder1', createdOn: '2025-08-15', createdBy: 'Rabia Binte-e-Rashid', reminderTime: '2016-07-27 00:00:00', isDead: 'Yes' },
    { description: 'reminder1', createdOn: '2025-08-15', createdBy: 'Rabia Binte-e-Rashid', reminderTime: '2016-07-27 00:00:00', isDead: 'Yes' },
    { description: 'reminder1', createdOn: '2025-08-15', createdBy: 'Rabia Binte-e-Rashid', reminderTime: '2016-07-27 00:00:00', isDead: 'Yes' },
    { description: 'reminder1', createdOn: '2025-08-15', createdBy: 'Rabia Binte-e-Rashid', reminderTime: '2016-07-27 00:00:00', isDead: 'Yes' },
    { description: 'reminder1', createdOn: '2025-08-15', createdBy: 'Rabia Binte-e-Rashid', reminderTime: '2016-07-27 00:00:00', isDead: 'Yes' },
];

const headers = ["Description", "Created On", "Created By", "Reminder Time", "Is Dead"];

export const ReminderModal: React.FC<ReminderModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-gray-100 rounded-xl shadow-2xl w-full max-w-6xl h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="p-3 border-b border-gray-300 bg-white rounded-t-xl flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-6 text-sm font-semibold">
                       <span>Caller: 03161285578</span>
                       <span>Query ID: 236051</span>
                    </div>
                     <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
                        <XIcon className="h-6 w-6 text-gray-500" />
                    </button>
                    <span className="text-sm font-semibold">Caller ID:</span>
                </header>
                <main className="p-6 flex-1 overflow-y-auto">
                    <div className="flex gap-6 h-full">
                        <div className="bg-white p-6 rounded-lg shadow-sm border w-1/3 flex flex-col">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-bold">Add Reminder</h2>
                                <button className="p-1.5 rounded-md hover:bg-gray-100 border text-sm font-semibold flex items-center gap-1">
                                    <RefreshIcon className="w-4 h-4" />
                                    Refresh
                                </button>
                            </div>
                            <div className="space-y-4 flex-1">
                                <div>
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                                    <textarea id="description" rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm" placeholder="What should we be reminded about?"></textarea>
                                    <p className="text-right text-xs text-gray-500 mt-1">0 / 1000</p>
                                </div>
                                <div>
                                    <label htmlFor="reminder-datetime" className="block text-sm font-medium text-gray-700">Reminder Date & Time</label>
                                    <input type="datetime-local" id="reminder-datetime" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm" placeholder="mm/dd/yyyy, : -- --"/>
                                </div>
                                <div>
                                    <label htmlFor="send-to" className="block text-sm font-medium text-gray-700">Send To (Optional)</label>
                                    <select id="send-to" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm">
                                        <option>--Select--</option>
                                    </select>
                                    <p className="text-xs text-gray-500 mt-1">List comes from /api/reminder-users (DeptId=14).</p>
                                </div>
                                <div className="flex items-center">
                                    <input id="is-dead" name="is-dead" type="checkbox" className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                                    <label htmlFor="is-dead" className="ml-2 block text-sm text-gray-900">Is Dead</label>
                                </div>
                            </div>
                            <div className="mt-auto pt-4 space-x-2">
                                <button className="border border-gray-300 bg-white text-gray-700 font-semibold py-2 px-4 rounded-md hover:bg-gray-50">Send Reminder</button>
                                <button className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Add Reminder</button>
                            </div>
                             <p className="text-sm text-gray-500 mt-4">Created By: Rabia Binte-e-Rashid</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-sm border w-2/3 flex flex-col">
                            <h2 className="text-xl font-bold mb-4">Reminder List</h2>
                            <div className="flex-1 overflow-y-auto">
                                <table className="w-full text-sm text-left text-gray-600">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                        <tr>
                                            {headers.map(h => <th key={h} scope="col" className="px-4 py-3 font-bold whitespace-nowrap">{h}</th>)}
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {reminderData.map((row, index) => (
                                            <tr key={index} className="bg-white hover:bg-gray-50">
                                                <td className="px-4 py-3 whitespace-nowrap">{row.description}</td>
                                                <td className="px-4 py-3">{row.createdOn}</td>
                                                <td className="px-4 py-3">{row.createdBy}</td>
                                                <td className="px-4 py-3">{row.reminderTime}</td>
                                                <td className="px-4 py-3">{row.isDead}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <footer className="pt-4 flex items-center justify-between text-sm text-gray-500">
                                <p>Tip: double-click a row to load its value into the form.</p>
                                <div className="flex items-center space-x-6">
                                    <span>Rows per page: 10</span>
                                    <span>1-10 of 13</span>
                                    <div className="flex items-center space-x-2">
                                        <button className="p-1">{"<"}</button>
                                        <button className="p-1">{">"}</button>
                                    </div>
                                </div>
                            </footer>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};