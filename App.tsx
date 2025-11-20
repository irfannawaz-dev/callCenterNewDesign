import React, { useState, useCallback } from 'react';
import { TopAppBar } from './components/TopAppBar';
import { LeftPanel } from './components/LeftPanel';
import { CenterPanel } from './components/CenterPanel';
import { RightPanel } from './components/RightPanel';
import { ComposerModal } from './components/ComposerModal';
import { FormData, TimelineEvent } from './types';
import { useLiveTranscription } from './hooks/useLiveTranscription';
import { summarizeTranscript } from './services/geminiService';
import { Login } from './components/Login';
import { DialpadModal } from './components/DialpadModal';
import { TransferModal } from './components/TransferModal';
import { SearchHistoryModal } from './components/SearchHistoryModal';
import { ListModal } from './components/ListModal';
import { CallerProfileModal } from './components/CallerProfileModal';
import { ReminderModal } from './components/ReminderModal';
import { ViewHistoryModal } from './components/ViewHistoryModal';
import { AgentDashboardModal } from './components/AgentDashboardModal';
import { VideoChatPopup } from './components/VideoChatPopup';


const timelineData: TimelineEvent[] = [
  { type: 'CALL_START', user: 'Asad', timestamp: '03:45 PM, Aug 01, 2024', content: 'Call started with caller 0316-XXXXXXX.' },
  { type: 'NOTE', user: 'Asad', timestamp: '03:48 PM, Aug 01, 2024', content: 'Caller is facing an issue with their landlord regarding an eviction notice. Rental agreement exists.' },
  { type: 'STATUS_CHANGE', user: 'Asad', timestamp: '03:55 PM, Aug 01, 2024', content: 'Case status changed from "Initialized" to "Initiated".' },
  { type: 'TASK', user: 'Asad', timestamp: '03:56 PM, Aug 01, 2024', content: 'Task created: "Follow up with caller in 2 days". Due: Aug 03, 2024.' },
];


const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [summary, setSummary] = useState('');
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isDialpadOpen, setIsDialpadOpen] = useState(false);
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const [isSearchHistoryOpen, setIsSearchHistoryOpen] = useState(false);
  const [isListModalOpen, setIsListModalOpen] = useState(false);
  const [isCallerProfileOpen, setIsCallerProfileOpen] = useState(false);
  const [isReminderOpen, setIsReminderOpen] = useState(false);
  const [isViewHistoryOpen, setIsViewHistoryOpen] = useState(false);
  const [isAgentDashboardOpen, setIsAgentDashboardOpen] = useState(false);
  const [videoChatTopic, setVideoChatTopic] = useState<'justiceHub' | 'depd' | null>(null);


  const [formData, setFormData] = useState<FormData>({
    // Identity
    name: '',
    cnic: '',
    gender: '',
    cli: '',
    age: '',
    province: '',
    district: '',
    city: '',
    country: '',
    heardFrom: '',
    fatherHusbandName: '',
    address: '',
    callback1: '',
    callback2: '',
    relation: '',
    religion: '',
    maritalStatus: '',
    remarks: '',

    // Details Tab
    queryId: '246043',
    status: 'Initiated',
    launchedBy: 'Asad_B',
    acceptedBy: '',
    launchedOn: '', // Should be date
    acceptedOn: '', // Should be date
    mainCategory: '',
    category: '', // subcategory
    subCategory: '', // sub category child
    faq: '',
    referredTo: false,
    referredToAgent: '',
    shortQuery: '',
    priority: 'Normal',
    source: 'Select',
    furtherHelp: '',
    sindhGovDepartment: 'Select',
    query: '',
    solution: '',
    smsText: '',
    oldTags: '',
    forMfl: '',
    forWrlmp: '',

    // Old fields
    facts: '', // Kept for potential use, can be removed
    closedBy: '',
    closedOn: '',
  });

  const { transcript, isLive, resetTranscript } = useLiveTranscription();

  const handleFieldUpdate = useCallback((field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);
  
  const generateSummary = useCallback(async () => {
    setIsSummarizing(true);
    setError(null);
    setSummary('');

    const fullTranscript = transcript.map(t => `${t.speaker}: ${t.text}`).join('\n');
    
    try {
      const result = await summarizeTranscript(fullTranscript);
      setSummary(result);
    } catch (err) {
      setError('Failed to generate summary. Please try again.');
      console.error(err);
    } finally {
      setIsSummarizing(false);
    }
  }, [transcript]);

  const handlePrepareInitiation = useCallback(() => {
    setIsComposerOpen(true);
    generateSummary();
  }, [generateSummary]);
  
  const handleNewCall = () => {
    // Reset logic here, simplified for brevity
    setFormData(prev => ({ ...prev, name: '', cnic: '', query: '', solution: '' }));
    resetTranscript();
  };
  
  const handleLogin = useCallback(async (username, password) => {
    // Mock authentication with a delay to simulate a network request
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (username === 'asad_b' && password === 'password') {
          setIsAuthenticated(true);
          resolve();
        } else {
          reject(new Error('Invalid username or password. Please try again.'));
        }
      }, 500);
    });
  }, []);

  const handleLogout = useCallback(() => {
    setIsAuthenticated(false);
  }, []);

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-gray-900 overflow-hidden">
      <TopAppBar 
        onNewCall={handleNewCall} 
        onLogout={handleLogout} 
        onAgentDashboardOpen={() => setIsAgentDashboardOpen(true)}
      />
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 min-h-0">
        <div className="lg:col-span-3 xl:col-span-2">
          <LeftPanel 
            isLive={isLive}
            onDialpadOpen={() => setIsDialpadOpen(true)}
            onTransferOpen={() => setIsTransferOpen(true)}
            onSearchHistoryOpen={() => setIsSearchHistoryOpen(true)}
            onListOpen={() => setIsListModalOpen(true)}
            onProfileOpen={() => setIsCallerProfileOpen(true)}
            onReminderOpen={() => setIsReminderOpen(true)}
            onViewHistoryOpen={() => setIsViewHistoryOpen(true)}
            onVideoChatOpen={setVideoChatTopic}
          />
        </div>
        <div className="lg:col-span-5 xl:col-span-6 min-h-0">
          <CenterPanel 
            formData={formData} 
            onFieldUpdate={handleFieldUpdate}
            onPrepareInitiation={handlePrepareInitiation} 
            timelineData={timelineData}
          />
        </div>
        <div className="lg:col-span-4 xl:col-span-4 min-h-0">
          <RightPanel transcript={transcript} isLive={isLive} onTextInsert={handleFieldUpdate} />
        </div>
      </main>
      <VideoChatPopup topic={videoChatTopic} onClose={() => setVideoChatTopic(null)} />
      <ComposerModal 
        isOpen={isComposerOpen} 
        onClose={() => setIsComposerOpen(false)}
        summary={summary}
        isLoading={isSummarizing}
        error={error}
        transcript={transcript}
        onSummaryChange={setSummary}
        onRegenerate={generateSummary}
      />
      <DialpadModal isOpen={isDialpadOpen} onClose={() => setIsDialpadOpen(false)} />
      <TransferModal isOpen={isTransferOpen} onClose={() => setIsTransferOpen(false)} />
      <SearchHistoryModal isOpen={isSearchHistoryOpen} onClose={() => setIsSearchHistoryOpen(false)} />
      <ListModal isOpen={isListModalOpen} onClose={() => setIsListModalOpen(false)} />
      <CallerProfileModal isOpen={isCallerProfileOpen} onClose={() => setIsCallerProfileOpen(false)} />
      <ReminderModal isOpen={isReminderOpen} onClose={() => setIsReminderOpen(false)} />
      <ViewHistoryModal isOpen={isViewHistoryOpen} onClose={() => setIsViewHistoryOpen(false)} />
      <AgentDashboardModal isOpen={isAgentDashboardOpen} onClose={() => setIsAgentDashboardOpen(false)} />
    </div>
  );
};

export default App;