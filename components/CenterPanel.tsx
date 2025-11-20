import React, { useState, ChangeEvent } from 'react';
import { FormData, TimelineEvent, TimelineEventType } from '../types';
import { SparklesIcon, PhoneIcon, PencilAltIcon, SmsIcon, TagIcon, ClipboardCheckIcon, PlusIcon, EyeIcon, TrashIcon } from './icons/Icons';

interface CenterPanelProps {
    formData: FormData;
    onFieldUpdate: (field: keyof FormData, value: string | boolean) => void;
    onPrepareInitiation: () => void;
    timelineData: TimelineEvent[];
}

const TABS = ['Identity', 'Details', 'Documents Received on Whatsapp', 'Summary'];

const getTimelineIcon = (type: TimelineEventType) => {
    switch (type) {
        case 'CALL_START': return <PhoneIcon className="h-5 w-5 text-white" />;
        case 'NOTE': return <PencilAltIcon className="h-5 w-5 text-white" />;
        case 'SMS': return <SmsIcon className="h-5 w-5 text-white" />;
        case 'STATUS_CHANGE': return <TagIcon className="h-5 w-5 text-white" />;
        case 'TASK': return <ClipboardCheckIcon className="h-5 w-5 text-white" />;
        default: return null;
    }
};

const getTimelineColor = (type: TimelineEventType) => {
    switch (type) {
        case 'CALL_START': return "bg-green-500";
        case 'NOTE': return "bg-yellow-500";
        case 'SMS': return "bg-blue-500";
        case 'STATUS_CHANGE': return "bg-purple-500";
        case 'TASK': return "bg-indigo-500";
        default: return "bg-gray-400";
    }
}

const mockDocuments = [
  { name: 'Rental Agreement', url: 'https://placehold.co/400x300/e2e8f0/64748b?text=Agreement' },
  { name: 'Eviction Notice', url: 'https://placehold.co/400x300/e2e8f0/64748b?text=Notice' },
  { name: 'Utility Bill', url: 'https://placehold.co/400x300/e2e8f0/64748b?text=Bill' },
  { name: 'FIR Copy', url: 'https://placehold.co/400x300/e2e8f0/64748b?text=FIR' },
];

export const CenterPanel: React.FC<CenterPanelProps> = ({ formData, onFieldUpdate, onPrepareInitiation, timelineData }) => {
    const [activeTab, setActiveTab] = useState(TABS[1]); // Default to Details tab

    const formatCnic = (value: string) => {
        const cleaned = value.replace(/\D/g, '');
        let match = cleaned.match(/^(\d{5})(\d{7})(\d{1})$/);
        if (match) {
            return `${match[1]}-${match[2]}-${match[3]}`;
        }
        match = cleaned.match(/^(\d{5})(\d{0,7})$/);
        if (match) {
            return `${match[1]}-${match[2]}`;
        }
        return cleaned;
    };

    const handleCnicChange = (e: ChangeEvent<HTMLInputElement>) => {
        const formatted = formatCnic(e.target.value);
        if (formatted.length <= 15) {
            onFieldUpdate('cnic', formatted);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm flex flex-col h-full border border-gray-200">
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-4 px-4" aria-label="Tabs">
                    {TABS.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`${
                                activeTab === tab
                                    ? 'border-[#1E63F0] text-[#1E63F0]'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            } whitespace-nowrap py-3 px-1 border-b-2 font-semibold text-sm transition-colors`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>
            <div className="flex-1 overflow-y-auto">
                {activeTab === 'Identity' && (
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                        <InputField label="CLI" id="cli" value={formData.cli} onChange={(e) => onFieldUpdate('cli', e.target.value)} placeholder="03XXXXXXXXX" />
                        <InputField label="Full Name" id="name" value={formData.name} onChange={(e) => onFieldUpdate('name', e.target.value)} placeholder="e.g., Aleena" />

                        <SelectField label="Gender" id="gender" value={formData.gender} onChange={(e) => onFieldUpdate('gender', e.target.value)} options={['Female', 'Male', 'Other']} />
                        <InputField label="Age" id="age" value={formData.age} onChange={(e) => onFieldUpdate('age', e.target.value)} placeholder="e.g., 24" type="number" />
                        
                        <SelectField label="Province" id="province" value={formData.province} onChange={(e) => onFieldUpdate('province', e.target.value)} options={['Sindh', 'Punjab', 'Balochistan', 'Khyber Pakhtunkhwa', 'Gilgit-Baltistan', 'Azad Kashmir']} />
                        <InputField label="District" id="district" value={formData.district} onChange={(e) => onFieldUpdate('district', e.target.value)} placeholder="e.g., Karachi" />

                        <SelectField label="Country" id="country" value={formData.country} onChange={(e) => onFieldUpdate('country', e.target.value)} options={['Pakistan']} />
                        <InputField label="City" id="city" value={formData.city} onChange={(e) => onFieldUpdate('city', e.target.value)} placeholder="e.g., Karachi" />
                        
                        <InputField label="CNIC" id="cnic" value={formData.cnic} onChange={handleCnicChange} placeholder="#####-#######-#" helperText="CNIC will be masked in records." />
                        <InputField label="Father/Husband Name" id="fatherHusbandName" value={formData.fatherHusbandName} onChange={(e) => onFieldUpdate('fatherHusbandName', e.target.value)} placeholder="e.g., Rashid" />
                        
                        <div className="md:col-span-2">
                            <TextAreaField label="Address" id="address" value={formData.address} onChange={(e) => onFieldUpdate('address', e.target.value)} placeholder="Caller's full address" rows={2} />
                        </div>

                        <InputField label="Callback 1" id="callback1" value={formData.callback1} onChange={(e) => onFieldUpdate('callback1', e.target.value)} placeholder="Optional callback number" />
                        <InputField label="Callback 2" id="callback2" value={formData.callback2} onChange={(e) => onFieldUpdate('callback2', e.target.value)} placeholder="Another optional callback number" />
                        
                        <SelectField label="Relation (Contact)" id="relation" value={formData.relation} onChange={(e) => onFieldUpdate('relation', e.target.value)} options={['Self', 'Sister', 'Brother', 'Father', 'Mother', 'Spouse', 'Other']} />
                        <InputField label="Religion" id="religion" value={formData.religion} onChange={(e) => onFieldUpdate('religion', e.target.value)} placeholder="e.g., Muslim" />
                        
                        <SelectField label="Marital Status" id="maritalStatus" value={formData.maritalStatus} onChange={(e) => onFieldUpdate('maritalStatus', e.target.value)} options={['Single', 'Married', 'Divorced', 'Widowed']} />
                        <SelectField label="Heard From" id="heardFrom" value={formData.heardFrom} onChange={(e) => onFieldUpdate('heardFrom', e.target.value)} options={['GoS', 'Social Media', 'Friend/Family', 'Other']} />

                        <div className="md:col-span-2">
                            <TextAreaField label="Remarks" id="remarks" value={formData.remarks} onChange={(e) => onFieldUpdate('remarks', e.target.value)} placeholder="Any additional remarks..." rows={2} />
                        </div>
                    </div>
                )}
                {activeTab === 'Details' && (
                    <div className="p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Query Details</h3>
                        <div className="space-y-5">
                             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-end">
                                <InputField label="Query ID" id="queryId" value={formData.queryId} onChange={() => {}} readOnly containerClassName="lg:col-span-1"/>
                                <InputField label="Status" id="status" value={formData.status} onChange={() => {}} readOnly containerClassName="lg:col-span-1"/>
                                <InputField label="Launched By" id="launchedBy" value={formData.launchedBy} onChange={() => {}} readOnly containerClassName="lg:col-span-1"/>
                                <InputField label="Accepted By" id="acceptedBy" value={formData.acceptedBy} onChange={(e) => onFieldUpdate('acceptedBy', e.target.value)} containerClassName="lg:col-span-1"/>
                                <InputField label="Launched On" id="launchedOn" value={formData.launchedOn} onChange={(e) => onFieldUpdate('launchedOn', e.target.value)} type="date" containerClassName="lg:col-span-1"/>
                                <InputField label="Accepted On" id="acceptedOn" value={formData.acceptedOn} onChange={(e) => onFieldUpdate('acceptedOn', e.target.value)} type="date" containerClassName="lg:col-span-1"/>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                                <SelectField label="Main Category" id="mainCategory" value={formData.mainCategory} onChange={(e) => onFieldUpdate('mainCategory', e.target.value)} options={['Civil Law', 'Criminal Law']} placeholder="--Select--" />
                                <SelectField label="Category (Subcategory)" id="category" value={formData.category} onChange={(e) => onFieldUpdate('category', e.target.value)} options={['Family Law']} placeholder="-- No Subcategories --" />
                                <SelectField label="Sub Category (Child)" id="subCategory" value={formData.subCategory} onChange={(e) => onFieldUpdate('subCategory', e.target.value)} options={['Divorce']} placeholder="--Select Sub-Child--" />
                                <SelectField label="FAQ" id="faq" value={formData.faq} onChange={(e) => onFieldUpdate('faq', e.target.value)} options={[]} placeholder="--Select--" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-center">
                                <div className="flex items-center gap-2 pt-6">
                                    <input type="checkbox" id="referredTo" checked={!!formData.referredTo} onChange={(e) => onFieldUpdate('referredTo', e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-yellow-500 focus:ring-yellow-500" />
                                    <label htmlFor="referredTo" className="font-medium text-gray-700">Referred To</label>
                                    <SelectField id="referredToAgent" value={formData.referredToAgent} onChange={(e) => onFieldUpdate('referredToAgent', e.target.value)} options={['Agent 1']} placeholder="--Select Agent To Transfer Query--" srOnlyLabel />
                                </div>
                                <InputField label="Short Query" id="shortQuery" value={formData.shortQuery} onChange={(e) => onFieldUpdate('shortQuery', e.target.value)} />
                                <div className="md:col-span-2 flex items-end gap-4">
                                    <SelectField label="Priority" id="priority" value={formData.priority} onChange={(e) => onFieldUpdate('priority', e.target.value)} options={['Normal', 'High']} containerClassName="flex-1" />
                                </div>
                            </div>
                             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
                                <SelectField label="Source" id="source" value={formData.source} onChange={(e) => onFieldUpdate('source', e.target.value)} options={['Phone']} placeholder="--Select--" containerClassName="bg-yellow-100 border-yellow-400 rounded-md" />
                                <InputField label="Further Help" id="furtherHelp" value={formData.furtherHelp} onChange={(e) => onFieldUpdate('furtherHelp', e.target.value)} />
                                <div className="md:col-start-4">
                                     <SelectField label="Sindh Gov Department" id="sindhGovDepartment" value={formData.sindhGovDepartment} onChange={(e) => onFieldUpdate('sindhGovDepartment', e.target.value)} options={['Dept 1']} placeholder="--Select--" containerClassName="bg-yellow-100 border-yellow-400 rounded-md" />
                                </div>
                            </div>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <TextAreaField label="Query" id="query" value={formData.query} onChange={(e) => onFieldUpdate('query', e.target.value)} rows={4} />
                                <TextAreaField label="Solution" id="solution" value={formData.solution} onChange={(e) => onFieldUpdate('solution', e.target.value)} rows={4} />
                            </div>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                                <TextAreaField label="SMS Text" id="smsText" value={formData.smsText} onChange={(e) => onFieldUpdate('smsText', e.target.value)} rows={2} />
                                <SelectField label="Old Tags" id="oldTags" value={formData.oldTags} onChange={(e) => onFieldUpdate('oldTags', e.target.value)} options={[]} placeholder="--Select Old Tags--" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 items-end">
                                <SelectField label="For MFL" id="forMfl" value={formData.forMfl} onChange={(e) => onFieldUpdate('forMfl', e.target.value)} options={[]} placeholder="--Select MFL--" />
                                <div className="md:col-span-2">
                                    <label htmlFor="forWrlmp" className="block text-sm font-medium text-gray-700">For WRLMP</label>
                                    <div className="flex">
                                        <select id="forWrlmpSelect" value={formData.forWrlmp} onChange={(e) => onFieldUpdate('forWrlmp', e.target.value)} className="mt-1 block w-1/2 rounded-l-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm h-11 px-3">
                                            <option>--Select WRLMP--</option>
                                        </select>
                                        <input type="text" id="forWrlmpInput" className="mt-1 block w-1/2 rounded-r-md border-l-0 border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm h-11 px-3" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-gray-200 my-6"></div>

                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">AI-Generated Timeline Summary</h3>
                             <div className="flow-root">
                                <ul role="list" className="-mb-8">
                                    {timelineData.map((event, eventIdx) => (
                                    <li key={eventIdx}>
                                        <div className="relative pb-8">
                                        {eventIdx !== timelineData.length - 1 ? (
                                            <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                                        ) : null}
                                        <div className="relative flex space-x-3">
                                            <div>
                                                <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${getTimelineColor(event.type)}`}>
                                                    {getTimelineIcon(event.type)}
                                                </span>
                                            </div>
                                            <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                                            <div>
                                                <p className="text-sm text-gray-500">
                                                    {event.content}{' '}
                                                    <span className="font-medium text-gray-900">{event.user}</span>
                                                </p>
                                            </div>
                                            <div className="text-right text-sm whitespace-nowrap text-gray-500">
                                                <time dateTime={event.timestamp}>{event.timestamp}</time>
                                            </div>
                                            </div>
                                        </div>
                                        </div>
                                    </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
                {activeTab === 'Documents Received on Whatsapp' && (
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-semibold text-gray-800">Documents Received via WhatsApp</h3>
                            <button className="flex items-center gap-2 bg-blue-50 text-blue-700 font-semibold py-2 px-4 rounded-md hover:bg-blue-100 transition-colors">
                                <PlusIcon className="h-5 w-5" />
                                Add Document
                            </button>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {mockDocuments.map((doc, index) => (
                                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden group relative cursor-pointer shadow-sm hover:shadow-md transition-shadow">
                                    <div className="bg-gray-200 h-32 flex items-center justify-center">
                                        <img src={doc.url} alt={doc.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="p-3 bg-white">
                                        <p className="text-sm font-medium text-gray-700 truncate">{doc.name}</p>
                                    </div>
                                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all flex items-center justify-center gap-2">
                                        <button className="p-2 rounded-full bg-white/80 backdrop-blur-sm text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white" title="View Document">
                                            <EyeIcon className="h-5 w-5" />
                                        </button>
                                        <button className="p-2 rounded-full bg-white/80 backdrop-blur-sm text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white" title="Delete Document">
                                            <TrashIcon className="h-5 w-5 text-red-600" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {activeTab === 'Summary' && (
                    <div className="p-6 text-center flex flex-col items-center justify-center h-full">
                        <div className="bg-blue-50 p-4 rounded-full mb-4">
                            <SparklesIcon className="h-8 w-8 text-[#1E63F0]"/>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">AI-Assisted Case Narrative</h3>
                        <p className="mt-1 text-gray-500 max-w-md">
                            Generate a structured summary from the live transcript to quickly prepare the case for initiation.
                        </p>
                        <button 
                            onClick={onPrepareInitiation}
                            className="mt-6 inline-flex items-center gap-2 bg-[#1E63F0] text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-[#1852c9] transition-all shadow-sm">
                            <SparklesIcon className="h-5 w-5" />
                            Prepare Initiation
                        </button>
                    </div>
                )}
            </div>
             <div className="bg-gray-100 border-t border-gray-200 px-6 py-3 flex justify-end items-center space-x-2">
                <ActionButton text="Uncheck All" variant="secondary" />
                <ActionButton text="Send SMS" variant="secondary-blue" />
                <ActionButton text="New Query" variant="secondary-blue" />
                <ActionButton text="View Notes" variant="secondary-blue" />
                <ActionButton text={`Proceed [${formData.status}]`} variant="primary-blue" />
                <ActionButton text="Save" variant="primary-green" />
            </div>
        </div>
    );
};

const ActionButton: React.FC<{ text: string, variant: 'secondary' | 'secondary-blue' | 'primary-blue' | 'primary-green'}> = ({ text, variant }) => {
    const baseClasses = "px-3 py-2 rounded-md font-semibold text-sm transition-colors";
    const variants = {
        'secondary': "bg-gray-200 text-gray-800 hover:bg-gray-300",
        'secondary-blue': "bg-blue-100 text-blue-700 hover:bg-blue-200 border border-blue-300",
        'primary-blue': "bg-blue-600 text-white hover:bg-blue-700",
        'primary-green': "bg-green-600 text-white hover:bg-green-700",
    }
    return <button className={`${baseClasses} ${variants[variant]}`}>{text}</button>;
}


const InputField: React.FC<{label?: string, id: string, value: string, onChange: (e: ChangeEvent<HTMLInputElement>) => void, placeholder?: string, helperText?: string, type?: string, readOnly?: boolean, containerClassName?: string}> = ({label, id, value, onChange, placeholder, helperText, type = 'text', readOnly = false, containerClassName = ""}) => (
    <div className={containerClassName}>
        {label && <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>}
        <input 
            type={type} 
            id={id} 
            value={value} 
            onChange={onChange}
            placeholder={placeholder}
            readOnly={readOnly}
            className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm h-10 px-3 ${readOnly ? 'bg-gray-100' : ''}`}
        />
        {helperText && <p className="mt-2 text-xs text-gray-500">{helperText}</p>}
    </div>
);

const TextAreaField: React.FC<{label: string, id: string, value: string, onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void, placeholder?: string, rows?: number}> = ({label, id, value, onChange, placeholder, rows}) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
        <textarea 
            id={id} 
            value={value} 
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm p-3"
        />
    </div>
);

const SelectField: React.FC<{
    label?: string, 
    id: string, 
    value: string, 
    onChange: (e: ChangeEvent<HTMLSelectElement>) => void, 
    options: string[],
    placeholder?: string,
    containerClassName?: string,
    srOnlyLabel?: boolean,
}> = ({label, id, value, onChange, options, placeholder, containerClassName="", srOnlyLabel = false}) => (
    <div className={containerClassName}>
        <label htmlFor={id} className={`block text-sm font-medium text-gray-700 ${srOnlyLabel ? 'sr-only' : ''}`}>{label || id}</label>
        <select 
            id={id}
            name={id}
            value={value} 
            onChange={onChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm h-10 px-3"
        >
            {placeholder && <option value="">{placeholder}</option>}
            {options.map(option => (
                <option key={option} value={option}>{option}</option>
            ))}
        </select>
    </div>
);