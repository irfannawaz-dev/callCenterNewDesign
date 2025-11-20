import React from 'react';
import { XIcon, VideoCameraIcon } from './icons/Icons';

interface VideoChatPopupProps {
    topic: 'justiceHub' | 'depd' | null;
    onClose: () => void;
}

const TOPICS_CONFIG = {
    justiceHub: {
        title: 'Justice Hub Terminal',
        url: 'https://meet.google.com/lookup/d5qfk4f5q5',
    },
    depd: {
        title: 'DEPD Assistance',
        url: 'https://meet.google.com/lookup/d5qfk4f5q5', // Using same for demo
    },
};

export const VideoChatPopup: React.FC<VideoChatPopupProps> = ({ topic, onClose }) => {
    const config = topic ? TOPICS_CONFIG[topic] : null;

    return (
        <div 
            className={`fixed top-0 right-0 h-full bg-white shadow-2xl w-full max-w-lg z-40 flex flex-col border-l border-gray-200 transition-transform duration-300 ease-in-out ${
                topic ? 'translate-x-0' : 'translate-x-full'
            }`}
            aria-hidden={!topic}
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-chat-title"
        >
            {config && (
                <>
                    <header className="p-4 border-b border-gray-200 flex justify-between items-center shrink-0">
                        <div className="flex items-center gap-3">
                            <VideoCameraIcon className="h-6 w-6 text-[#1E63F0]" />
                            <h2 id="video-chat-title" className="text-xl font-bold text-gray-800">{config.title}</h2>
                        </div>
                        <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100" aria-label="Close video chat">
                            <XIcon className="h-6 w-6 text-gray-500" />
                        </button>
                    </header>

                    <div className="flex-1 flex flex-col p-4 min-h-0 bg-gray-50">
                        <div className="flex-1 border border-gray-300 rounded-lg overflow-hidden shadow-inner">
                            <iframe
                                src={config.url}
                                className="w-full h-full"
                                allow="camera; microphone; fullscreen; display-capture"
                                title={config.title}
                            ></iframe>
                        </div>
                    </div>

                    <footer className="p-4 bg-gray-100 border-t border-gray-200 flex justify-end items-center shrink-0">
                        <button onClick={onClose} className="bg-red-600 text-white font-semibold px-5 py-2 rounded-md hover:bg-red-700 transition-colors">
                            Close Window
                        </button>
                    </footer>
                </>
            )}
        </div>
    );
};