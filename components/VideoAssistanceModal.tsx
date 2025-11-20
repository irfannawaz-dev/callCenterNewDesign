import React from 'react';
import { XIcon, VideoCameraIcon } from './icons/Icons';

interface VideoAssistanceModalProps {
    isOpen: boolean;
    onClose: () => void;
}

// In a real application, this URL would be dynamically generated and managed.
const GOOGLE_MEET_URL = "https://meet.google.com/lookup/d5qfk4f5q5";

export const VideoAssistanceModal: React.FC<VideoAssistanceModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="p-4 border-b border-gray-200 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-3">
                        <VideoCameraIcon className="h-6 w-6 text-[#1E63F0]" />
                        <h2 className="text-xl font-bold text-gray-800">Video Assistance for Differently Abled</h2>
                    </div>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
                        <XIcon className="h-6 w-6 text-gray-500" />
                    </button>
                </header>
                
                <div className="flex-1 flex flex-col p-6 min-h-0 bg-gray-50">
                    <p className="text-center text-gray-600 mb-4">
                        Please wait for a legal aid agent to join the call. This service is for sign language users and those who require video assistance.
                    </p>
                    <div className="flex-1 border border-gray-300 rounded-lg overflow-hidden shadow-inner">
                        <iframe
                            src={GOOGLE_MEET_URL}
                            className="w-full h-full"
                            allow="camera; microphone; fullscreen; display-capture"
                            title="Video Assistance Call"
                        ></iframe>
                    </div>
                </div>

                <footer className="p-4 bg-gray-100 border-t border-gray-200 flex justify-end items-center gap-3 shrink-0">
                    <button onClick={onClose} className="bg-red-600 text-white font-semibold px-5 py-2 rounded-md hover:bg-red-700 transition-colors">
                        End Call & Close
                    </button>
                </footer>
            </div>
        </div>
    );
};
