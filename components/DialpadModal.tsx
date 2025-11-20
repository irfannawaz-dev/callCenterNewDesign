import React, { useState } from 'react';
import { XIcon, PhoneIcon } from './icons/Icons';

interface DialpadModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const buttons = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

export const DialpadModal: React.FC<DialpadModalProps> = ({ isOpen, onClose }) => {
    const [number, setNumber] = useState('');
    
    if (!isOpen) return null;

    const handleKeyPress = (key: string) => setNumber(prev => prev + key);
    const handleDelete = () => setNumber(prev => prev.slice(0, -1));

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-xs flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="p-4 border-b border-gray-200 flex justify-between items-center shrink-0">
                    <h2 className="text-lg font-bold text-gray-800">Dialpad</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
                        <XIcon className="h-6 w-6 text-gray-500" />
                    </button>
                </header>
                <div className="p-4">
                    <div className="bg-gray-100 rounded-lg text-center p-4 mb-4">
                        <input 
                            type="text"
                            value={number}
                            readOnly
                            className="bg-transparent w-full text-3xl font-mono text-gray-800 text-center tracking-wider border-0 focus:ring-0"
                            placeholder="Enter number"
                        />
                         {number.length > 0 && <button onClick={handleDelete} className="text-sm text-gray-500 hover:text-red-600 mt-1">Delete</button>}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {buttons.map(btn => (
                            <button key={btn} onClick={() => handleKeyPress(btn)} className="text-2xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg aspect-square flex items-center justify-center transition-colors">
                                {btn}
                            </button>
                        ))}
                    </div>
                     <button className="w-full mt-4 flex items-center justify-center gap-2 bg-green-600 text-white font-semibold py-3 rounded-md hover:bg-green-700 transition-colors">
                        <PhoneIcon className="h-5 w-5" />
                        Call
                    </button>
                </div>
            </div>
        </div>
    );
};
