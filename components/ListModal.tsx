import React from 'react';
import { XIcon } from './icons/Icons';

interface ListModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const notesData = [
    { noteId: 39799, queryId: 236048, noteOn: '2025-11-06 08:12:40...', noteBy: 'Rabia Binte-e-Rashid', queryNote: 'dfdfdfdf', noteType: 'follow up inbound' },
];

const headers = ["NoteID", "QueryID", "NoteOn", "NoteBy", "QueryNote", "NoteType"];

export const ListModal: React.FC<ListModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-gray-100 rounded-xl shadow-2xl w-full max-w-6xl h-[70vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="p-3 border-b border-gray-300 bg-white rounded-t-xl flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-6 text-sm font-semibold">
                       <span>Caller: 0345</span>
                       <span>Query ID: 236048</span>
                    </div>
                     <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
                        <XIcon className="h-6 w-6 text-gray-500" />
                    </button>
                    <span className="text-sm font-semibold">Caller ID:</span>
                </header>
                <main className="p-6 flex-1 overflow-y-auto">
                    <h1 className="text-2xl font-bold mb-4">List</h1>
                    <div className="flex gap-6 h-full">
                        <div className="bg-white p-6 rounded-lg shadow-sm border w-1/3 flex flex-col">
                            <h2 className="text-xl font-bold mb-4">Note Entry</h2>
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="query-id" className="block text-sm font-medium text-gray-700">Query ID</label>
                                    <input type="text" id="query-id" defaultValue="236048" readOnly className="mt-1 block w-full rounded-md border-gray-300 bg-gray-100 shadow-sm sm:text-sm p-2" />
                                </div>
                                <div>
                                    <label htmlFor="note" className="block text-sm font-medium text-gray-700">Note</label>
                                    <textarea id="note" rows={5} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm" placeholder="Enter note"></textarea>
                                </div>
                                <div>
                                    <label htmlFor="note-type" className="block text-sm font-medium text-gray-700">Note Type</label>
                                    <select id="note-type" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm p-2">
                                        <option>--Select Note Type--</option>
                                        <option>follow up inbound</option>
                                    </select>
                                </div>
                            </div>
                             <div className="mt-auto pt-4">
                                <button className="w-full bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-md hover:bg-blue-700">Save Note</button>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-sm border w-2/3 flex flex-col">
                             <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-bold">Notes Table</h2>
                                <button className="p-2 rounded-md hover:bg-gray-100 border text-sm font-semibold">
                                    Refresh
                                </button>
                            </div>
                            <div className="flex-1 overflow-y-auto">
                                <table className="w-full text-sm text-left text-gray-600">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                        <tr>
                                            {headers.map(h => <th key={h} scope="col" className="px-4 py-3 font-bold whitespace-nowrap">{h}</th>)}
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {notesData.map((row) => (
                                            <tr key={row.noteId} className="bg-white hover:bg-gray-50">
                                                <td className="px-4 py-3">{row.noteId}</td>
                                                <td className="px-4 py-3">{row.queryId}</td>
                                                <td className="px-4 py-3">{row.noteOn}</td>
                                                <td className="px-4 py-3">{row.noteBy}</td>
                                                <td className="px-4 py-3">{row.queryNote}</td>
                                                <td className="px-4 py-3">{row.noteType}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                             <footer className="pt-4 flex items-center justify-end text-sm text-gray-500 space-x-6">
                                <span>Rows per page: 10</span>
                                <span>1-1 of 1</span>
                                <div className="flex items-center space-x-2">
                                    <button className="p-1">{"<"}</button>
                                    <button className="p-1">{">"}</button>
                                </div>
                            </footer>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};