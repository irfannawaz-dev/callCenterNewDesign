import React, { useState } from 'react';
import { XIcon, TransferIcon } from './icons/Icons';

interface TransferModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const TransferModal: React.FC<TransferModalProps> = ({ isOpen, onClose }) => {
    const [target, setTarget] = useState('');
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="p-4 border-b border-gray-200 flex justify-between items-center shrink-0">
                    <h2 className="text-lg font-bold text-gray-800">Transfer Call</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
                        <XIcon className="h-6 w-6 text-gray-500" />
                    </button>
                </header>
                <div className="p-6 space-y-4">
                    <div>
                        <label htmlFor="transfer-target" className="block text-sm font-medium text-gray-700">Agent Name or Number</label>
                        <input
                            type="text"
                            id="transfer-target"
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                            placeholder="e.g., Jane Doe or 0300..."
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1E63F0] focus:ring-[#1E63F0] sm:text-sm h-11 px-3"
                        />
                    </div>
                     <div>
                        <label htmlFor="transfer-type" className="block text-sm font-medium text-gray-700">Transfer Type</label>
                        <select
                            id="transfer-type"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1E63F0] focus:ring-[#1E63F0] sm:text-sm h-11 px-3"
                        >
                            <option>Warm Transfer (Consult first)</option>
                            <option>Cold Transfer (Direct)</option>
                        </select>
                    </div>
                </div>
                 <footer className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end items-center gap-3 shrink-0">
                    <button onClick={onClose} className="bg-white border border-gray-300 text-gray-700 font-semibold px-4 py-2 rounded-md hover:bg-gray-50 transition-colors">
                        Cancel
                    </button>
                    <button className="bg-[#1E63F0] text-white font-semibold px-5 py-2 rounded-md hover:bg-[#1852c9] transition-colors flex items-center gap-2">
                        <TransferIcon className="h-5 w-5"/>
                        Complete Transfer
                    </button>
                </footer>
            </div>
        </div>
    );
};
