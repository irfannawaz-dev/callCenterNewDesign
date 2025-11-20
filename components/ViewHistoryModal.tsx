import React from 'react';
import { XIcon } from './icons/Icons';

interface ViewHistoryModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const headers = ["Date", "Time", "Agent", "Action", "Details"];

export const ViewHistoryModal: React.FC<ViewHistoryModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl min-h-[50vh] max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="p-3 border-b border-gray-300 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-6 text-sm font-semibold">
                       <span>Caller: 03161285578</span>
                       <span>Query ID: 236051</span>
                    </div>
                     <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
                        <XIcon className="h-6 w-6 text-gray-500" />
                    </button>
                    <span className="text-sm font-semibold">Caller ID:</span>
                </header>
                <main className="p-6 flex-1 flex flex-col">
                    <div className="border rounded-lg flex-1 flex flex-col">
                        <div className="flex justify-between items-center p-4">
                            <h2 className="text-lg font-bold">View History</h2>
                            <button className="px-3 py-1.5 rounded-md border bg-white hover:bg-gray-100 text-sm font-semibold">
                                Refresh
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto border-t">
                            <table className="w-full text-sm text-left text-gray-600">
                                <thead className="text-xs text-gray-700">
                                    <tr>
                                        {headers.map(h => <th key={h} scope="col" className="px-6 py-3 font-semibold whitespace-nowrap">{h}</th>)}
                                    </tr>
                                </thead>
                                <tbody>
                                    {/* Data is empty as per screenshot */}
                                </tbody>
                            </table>
                        </div>
                        <footer className="p-4 border-t flex items-center justify-end text-sm text-gray-500 space-x-6">
                            <span>Rows per page: 10</span>
                            <span>1-1 of 1</span>
                            <div className="flex items-center space-x-2">
                                <button className="p-1 text-gray-400" disabled>{"|<"}</button>
                                <button className="p-1 text-gray-400" disabled>{"<"}</button>
                                <button className="p-1 text-gray-400" disabled>{">"}</button>
                                <button className="p-1 text-gray-400" disabled>{">|"}</button>
                            </div>
                        </footer>
                    </div>
                </main>
            </div>
        </div>
    );
};