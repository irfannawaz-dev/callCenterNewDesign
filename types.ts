export enum Speaker {
  Agent = 'Agent',
  Caller = 'Caller',
}

export interface TranscriptEntry {
  speaker: Speaker;
  text: string;
  timestamp: string;
}

export type TimelineEventType = 'CALL_START' | 'NOTE' | 'SMS' | 'STATUS_CHANGE' | 'TASK';

export interface TimelineEvent {
  type: TimelineEventType;
  user: string;
  timestamp: string;
  content: string;
}

export interface SearchResult {
  id: number;
  name: string;
  fatherName: string;
  gender: string;
  age: number;
  province: string;
  district: string;
  city: string;
  phoneNo: string;
  address: string;
  heardFrom: string;
  cnic: string;
  cellNo: string;
}

export interface ListItem {
  qid: number;
  callersId: number;
  contactPerson: string;
  status: string;
  contactNumber: string;
  routedToDep: string;
  edited: number;
  mainCategory: string;
}

export interface CallerProfileStats {
  total: number;
  closed: number;
  initiated: number;
  completed: number;
  approved: string;
  corrected: string;
  refer: string;
  advised: string;
}

export interface FormData {
  // Identity Tab
  name: string;
  cnic: string;
  gender: string;
  cli: string;
  age: string;
  province: string;
  district: string;
  city: string;
  country: string;
  heardFrom: string;
  fatherHusbandName: string;
  address: string;
  callback1: string;
  callback2: string;
  relation: string;
  religion: string;
  maritalStatus: string;
  remarks: string;

  // Details Tab
  queryId: string;
  status: string;
  launchedBy: string;
  acceptedBy: string;
  launchedOn: string;
  acceptedOn: string;
  mainCategory: string;
  category: string; // Corresponds to Category (Subcategory)
  subCategory: string; // Corresponds to Sub Category (Child)
  faq: string;
  referredTo: boolean;
  referredToAgent: string;
  shortQuery: string;
  priority: string;
  source: string;
  furtherHelp: string;
  sindhGovDepartment: string;
  query: string; // Replaces 'issue'
  solution: string; // Replaces 'advice'
  smsText: string;
  oldTags: string;
  forMfl: string;
  forWrlmp: string;

  // Legacy/Unused fields from original type
  facts: string;
  closedBy: string;
  closedOn: string;
}
