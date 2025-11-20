import React from 'react';
import { TranscriptEntry } from '../types';
import { XIcon, SparklesIcon, RefreshIcon } from './icons/Icons';

interface ComposerModalProps {
    isOpen: boolean;
    onClose: () => void;
    summary: string;
    isLoading: boolean;
    error: string | null;
    transcript: TranscriptEntry[];
    onSummaryChange: (newSummary: string) => void;
    onRegenerate: () => void;
}

export const ComposerModal: React.FC<ComposerModalProps> = ({ isOpen, onClose, summary, isLoading, error, transcript, onSummaryChange, onRegenerate }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="p-4 border-b border-gray-200 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-2">
                        <SparklesIcon className="h-6 w-6 text-[#1E63F0]" />
                        <h2 className="text-xl font-bold text-gray-800">AI-Assisted Composer</h2>
                    </div>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
                        <XIcon className="h-6 w-6 text-gray-500" />
                    </button>
                </header>
                
                <div className="flex-1 grid grid-cols-2 gap-6 p-6 min-h-0">
                    <div className="flex flex-col border border-gray-200 rounded-lg">
                        <h3 className="text-base font-semibold text-gray-700 p-3 bg-gray-50 border-b border-gray-200">
                            Source Transcript
                        </h3>
                        <div className="overflow-y-auto p-3 text-sm space-y-2">
                            {transcript.map((t, i) => (
                                <p key={i}>
                                    <span className={`font-semibold ${t.speaker === 'Agent' ? 'text-blue-600' : 'text-green-600'}`}>{t.speaker}:</span> {t.text}
                                </p>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col border border-gray-200 rounded-lg">
                         <div className="flex items-center justify-between p-3 bg-gray-50 border-b border-gray-200">
                             <h3 className="text-base font-semibold text-gray-700">
                                Generated Case Narrative
                            </h3>
                            <button 
                                onClick={onRegenerate} 
                                className="flex items-center gap-1.5 text-sm font-medium text-[#1E63F0] hover:text-[#1852c9] disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={isLoading}
                            >
                                <RefreshIcon className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                                Regenerate
                            </button>
                        </div>
                        <div className="overflow-y-auto p-1 flex-1">
                            {isLoading && (
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <SparklesIcon className="h-10 w-10 text-gray-400 animate-pulse mb-3" />
                                    <p className="font-semibold text-gray-700">Analyzing transcript...</p>
                                    <p className="text-sm text-gray-500">Please wait while the AI generates a summary.</p>
                                </div>
                            )}
                            {error && <div className="m-3 text-red-600 bg-red-50 p-4 rounded-md">{error}</div>}
                            {!isLoading && !error && (
                                <textarea 
                                    className="w-full h-full p-3 border-0 focus:ring-0 resize-none text-sm leading-6 text-gray-800"
                                    value={summary}
                                    onChange={(e) => onSummaryChange(e.target.value)}
                                    placeholder="Edit the summary..."
                                />
                            )}
                        </div>
                    </div>
                </div>

                <footer className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end items-center gap-3 shrink-0">
                    <button onClick={onClose} className="bg-white border border-gray-300 text-gray-700 font-semibold px-4 py-2 rounded-md hover:bg-gray-50 transition-colors">
                        Close
                    </button>
                    <button className="bg-[#1C7C54] text-white font-semibold px-5 py-2 rounded-md hover:bg-[#166142] transition-colors">
                        Accept & Initiate Case
                    </button>
                </footer>
            </div>
        </div>
    );
};