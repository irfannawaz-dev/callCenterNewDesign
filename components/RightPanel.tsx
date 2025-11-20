import React, { useEffect, useRef, useState, useCallback } from 'react';
import { TranscriptEntry, Speaker, FormData } from '../types';
import { BookmarkIcon, ClipboardCopyIcon, TranslateIcon, RefreshIcon } from './icons/Icons';
import { translateTranscript } from '../services/geminiService';

interface RightPanelProps {
    transcript: TranscriptEntry[];
    isLive: boolean;
    onTextInsert: (field: keyof FormData, value: string) => void;
}

interface ContextMenu {
    visible: boolean;
    x: number;
    y: number;
    text: string;
}

export const RightPanel: React.FC<RightPanelProps> = ({ transcript, isLive, onTextInsert }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [contextMenu, setContextMenu] = useState<ContextMenu>({ visible: false, x: 0, y: 0, text: ''});
    
    const [isTranslated, setIsTranslated] = useState(false);
    const [translatedTranscript, setTranslatedTranscript] = useState<TranscriptEntry[]>([]);
    const [isTranslating, setIsTranslating] = useState(false);
    const [translationError, setTranslationError] = useState<string | null>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [transcript, translatedTranscript, isTranslated]);

    const handleMouseUp = () => {
        const selection = window.getSelection();
        if (selection && selection.toString().trim().length > 0) {
            const range = selection.getRangeAt(0);
            const rect = range.getBoundingClientRect();
            setContextMenu({
                visible: true,
                x: rect.left + rect.width / 2,
                y: rect.top - 10,
                text: selection.toString().trim(),
            });
        } else {
            setContextMenu({ ...contextMenu, visible: false });
        }
    };
    
    const handleInsert = (field: keyof FormData) => {
        onTextInsert(field, contextMenu.text);
        setContextMenu({ ...contextMenu, visible: false });
    };

    const handleTranslate = useCallback(async () => {
        if (isTranslated) {
            setIsTranslated(false);
            return;
        }

        if (translatedTranscript.length > 0 && !isTranslated) {
            setIsTranslated(true);
            return;
        }

        setIsTranslating(true);
        setTranslationError(null);
        try {
            const translatedText = await translateTranscript(transcript);
            const parsed: TranscriptEntry[] = translatedText
                .split('\n')
                .map((line, index) => {
                    const parts = line.split(':');
                    if (parts.length < 2) return null;
                    
                    const speakerLabel = parts[0].trim();
                    const text = parts.slice(1).join(':').trim();
                    const originalEntry = transcript[index] || { speaker: Speaker.Agent, timestamp: '00:00' };
                    
                    return {
                        speaker: speakerLabel === 'Agent' ? Speaker.Agent : Speaker.Caller,
                        text,
                        timestamp: originalEntry.timestamp,
                    };
                })
                .filter((item): item is TranscriptEntry => item !== null);

            setTranslatedTranscript(parsed);
            setIsTranslated(true);
        } catch (err) {
            console.error(err);
            setTranslationError("Failed to translate. Please try again.");
        } finally {
            setIsTranslating(false);
        }
    }, [transcript, isTranslated, translatedTranscript]);


    useEffect(() => {
        const handleClickOutside = () => setContextMenu({ ...contextMenu, visible: false });
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [contextMenu]);

    const currentTranscript = isTranslated ? translatedTranscript : transcript;

    return (
        <div className="bg-white rounded-lg shadow-sm flex flex-col h-full border border-gray-200">
            {contextMenu.visible && (
                <div 
                    style={{ top: `${contextMenu.y}px`, left: `${contextMenu.x}px` }} 
                    className="absolute z-50 -translate-x-1/2 -translate-y-full bg-gray-800 text-white rounded-md shadow-lg p-1 flex items-center gap-1"
                    onMouseDown={(e) => e.stopPropagation()}
                >
                    <button onClick={() => handleInsert('query')} className="px-2 py-1 hover:bg-gray-700 rounded text-sm">Insert to Query</button>
                    <div className="w-px h-4 bg-gray-600"></div>
                    <button onClick={() => navigator.clipboard.writeText(contextMenu.text)} className="px-2 py-1 hover:bg-gray-700 rounded text-sm">Copy</button>
                </div>
            )}
            <header className="p-3 border-b border-gray-200 shrink-0">
                <div className="flex items-center justify-between">
                    <h2 className="font-bold text-lg text-gray-800">Live Transcript</h2>
                    <div className="flex items-center gap-2">
                         {isLive && <span className="flex items-center gap-1.5 text-xs font-semibold text-red-600"><div className="w-2 h-2 rounded-full bg-red-500"></div>LIVE</span>}
                    </div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                    <ToolbarButton icon={<BookmarkIcon />} label="Bookmark"/>
                    <ToolbarButton icon={<ClipboardCopyIcon />} label="Copy"/>
                    <ToolbarButton 
                        icon={isTranslating ? <RefreshIcon className="h-4 w-4 animate-spin"/> : <TranslateIcon />}
                        label={isTranslating ? 'Translating...' : (isTranslated ? 'Show Original' : 'Translate')}
                        onClick={handleTranslate}
                        disabled={isTranslating}
                    />
                </div>
            </header>
            <div className="flex-1 p-4 overflow-y-auto" ref={scrollRef} onMouseUp={handleMouseUp}>
                {translationError && <div className="text-center text-sm text-red-600 py-2">{translationError}</div>}
                {currentTranscript.map((entry, index) => (
                    <div key={index} className="mb-4">
                        <div className={`flex items-baseline gap-3 ${entry.speaker === Speaker.Agent ? 'justify-start' : 'justify-start flex-row-reverse'}`}>
                            <div className={`rounded-lg p-3 max-w-sm ${entry.speaker === Speaker.Agent ? 'bg-gray-100 text-gray-800' : 'bg-[#1E63F0] text-white'}`}>
                                <p className="text-sm">{entry.text}</p>
                            </div>
                        </div>
                        <div className={`mt-1 text-xs text-gray-400 ${entry.speaker === Speaker.Agent ? 'text-left' : 'text-right'}`}>
                             <span>{entry.speaker} at {entry.timestamp}</span>
                        </div>
                    </div>
                ))}
                {!isLive && transcript.length > 0 && (
                     <div className="text-center text-sm text-gray-500 py-4">--- Call Ended ---</div>
                )}
            </div>
        </div>
    );
};

const ToolbarButton: React.FC<{icon: React.ReactNode, label: string, hasDropdown?: boolean, onClick?: () => void, disabled?: boolean}> = ({icon, label, hasDropdown, onClick, disabled}) => (
    <button onClick={onClick} disabled={disabled} className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
        <div className="h-4 w-4">{icon}</div>
        <span>{label}</span>
    </button>
);
