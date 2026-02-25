
export type TabType = 
  | 'command-center' 
  | 'connections' 
  | 'pipelines' 
  | 'automation' 
  | 'ai-engine' 
  | 'infrastructure' 
  | 'logs' 
  | 'analytics' 
  | 'developers' 
  | 'settings';

export interface Connection {
  id: string;
  name: string;
  type: 'CRM' | 'Accounting' | 'Spreadsheet' | 'E-commerce' | 'Custom API';
  status: 'Connected' | 'Failed' | 'Syncing';
  lastSync: string;
  icon: string;
}

export interface Pipeline {
  id: string;
  name: string;
  source: string;
  destination: string;
  status: 'Active' | 'Paused' | 'Error';
  recordsProcessed: number;
  errorCount: number;
  health: number;
  mode: 'Real-time' | 'Scheduled';
}

export interface Rule {
  id: string;
  name: string;
  trigger: string;
  condition: string;
  action: string;
  active: boolean;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'Info' | 'Warning' | 'Critical';
  message: string;
  confidence: number;
  autoFixed: boolean;
}

export interface AppState {
  activeTab: TabType;
  connections: Connection[];
  pipelines: Pipeline[];
  rules: Rule[];
  logs: LogEntry[];
  metrics: {
    gpuUsage: number;
    throughput: number;
    latency: number;
    uptime: string;
    aiConfidence: number;
  };
}
