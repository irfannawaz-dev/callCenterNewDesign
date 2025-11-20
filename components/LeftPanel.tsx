import React, { useState } from 'react';
import { PhoneMissedCallIcon, DialpadIcon, HoldIcon, MuteIcon, TransferIcon, SmsIcon, SearchIcon, ListIcon, UserCircleIcon, BellIcon, HistoryIcon, BuildingIcon, WheelchairIcon } from './icons/Icons';

interface LeftPanelProps {
    isLive: boolean;
    onDialpadOpen: () => void;
    onTransferOpen: () => void;
    onSearchHistoryOpen: () => void;
    onListOpen: () => void;
    onProfileOpen: () => void;
    onReminderOpen: () => void;
    onViewHistoryOpen: () => void;
    onVideoChatOpen: (topic: 'justiceHub' | 'depd') => void;
}

export const LeftPanel: React.FC<LeftPanelProps> = ({ isLive, onDialpadOpen, onTransferOpen, onSearchHistoryOpen, onListOpen, onProfileOpen, onReminderOpen, onViewHistoryOpen, onVideoChatOpen }) => {
    const [isMuted, setIsMuted] = useState(false);
    const [isOnHold, setIsOnHold] = useState(false);
    const [consentGiven, setConsentGiven] = useState(false);

    const getStatusText = () => {
        if (isOnHold) return "On Hold";
        if (isMuted) return "Muted";
        if (isLive) return "Connected";
        return "Call Ended";
    };

    const getStatusColor = () => {
        if (isOnHold) return "bg-amber-100 text-amber-800";
        if (isMuted) return "bg-amber-100 text-amber-800";
        if (isLive) return "bg-green-100 text-green-800";
        return "bg-gray-100 text-gray-800";
    };

    return (
        <div className="bg-white rounded-lg shadow-sm p-4 flex flex-col h-full border border-gray-200">
            <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-lg text-gray-800">Call Controls</h2>
                <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor()}`}>
                    {getStatusText()}
                </div>
            </div>
            
            <div className="grid grid-cols-3 gap-3 mb-4">
                <ControlButton icon={<DialpadIcon />} label="Dialpad" onClick={onDialpadOpen} />
                <ControlButton icon={<HoldIcon />} label="Hold" isActive={isOnHold} onClick={() => setIsOnHold(!isOnHold)} />
                <ControlButton icon={<MuteIcon />} label="Mute" isActive={isMuted} onClick={() => setIsMuted(!isMuted)} />
                <ControlButton icon={<TransferIcon />} label="Transfer" onClick={onTransferOpen} />
                <ControlButton icon={<SearchIcon />} label="Search" onClick={onSearchHistoryOpen} />
                <ControlButton icon={<ListIcon />} label="Notes" onClick={onListOpen} />
                <ControlButton icon={<UserCircleIcon />} label="Profile" onClick={onProfileOpen} />
                <ControlButton icon={<BellIcon />} label="Reminder" onClick={onReminderOpen} />
                <ControlButton icon={<HistoryIcon />} label="View History" onClick={onViewHistoryOpen} />
                <ControlButton icon={<BuildingIcon />} label="Justice Hub" onClick={() => onVideoChatOpen('justiceHub')} />
                <ControlButton icon={<WheelchairIcon />} label="DEPD Assist" onClick={() => onVideoChatOpen('depd')} />
            </div>

            <div className="border-t border-gray-200 pt-4">
                 <div className="flex items-center gap-2 p-2 rounded-md bg-red-50 text-red-700">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="font-semibold text-sm">REC 03:45</span>
                </div>
                <div className="mt-3 flex items-start space-x-3">
                    <input
                        id="consent"
                        type="checkbox"
                        checked={consentGiven}
                        onChange={(e) => setConsentGiven(e.target.checked)}
                        className="h-5 w-5 rounded border-gray-300 text-[#1E63F0] focus:ring-[#1E63F0] mt-0.5"
                    />
                    <label htmlFor="consent" className="text-sm text-gray-600">
                        Caller consent for recording has been verbally obtained.
                    </label>
                </div>
            </div>

            <div className="mt-auto space-y-3">
                <button className="w-full flex items-center justify-center gap-2 bg-blue-50 text-blue-700 font-semibold py-2.5 rounded-md hover:bg-blue-100 transition-colors">
                    <SmsIcon className="h-5 w-5" />
                    Send SMS
                </button>
                <button className="w-full flex items-center justify-center gap-2 bg-red-600 text-white font-semibold py-2.5 rounded-md hover:bg-red-700 transition-colors">
                    <PhoneMissedCallIcon className="h-5 w-5" />
                    End Call
                </button>
            </div>
        </div>
    );
};

const ControlButton: React.FC<{icon: React.ReactNode, label: string, onClick?: () => void, isActive?: boolean}> = ({ icon, label, onClick, isActive }) => (
    <button 
        onClick={onClick} 
        className={`flex flex-col items-center justify-center p-3 rounded-md transition-colors aspect-square ${isActive ? 'bg-[#1E63F0] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
    >
        <div className="h-6 w-6 mb-1">{icon}</div>
        <span className="text-xs font-medium">{label}</span>
    </button>
);