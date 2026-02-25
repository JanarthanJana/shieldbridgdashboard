import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AppState, TabType, Connection, Pipeline, Rule, LogEntry } from './types';

interface AppContextType extends AppState {
  setActiveTab: (tab: TabType) => void;
  addConnection: (conn: Omit<Connection, 'id' | 'status' | 'lastSync'>) => void;
  togglePipeline: (id: string) => void;
  toggleRule: (id: string) => void;
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>({
    activeTab: 'command-center',
    connections: [
      { id: '1', name: 'Salesforce CRM', type: 'CRM', status: 'Connected', lastSync: '2 mins ago', icon: 'salesforce' },
      { id: '2', name: 'QuickBooks', type: 'Accounting', status: 'Connected', lastSync: '5 mins ago', icon: 'quickbooks' },
      { id: '3', name: 'Shopify Store', type: 'E-commerce', status: 'Failed', lastSync: '1 hour ago', icon: 'shopify' },
    ],
    pipelines: [
      { id: 'p1', name: 'Customer Sync', source: 'Salesforce', destination: 'QuickBooks', status: 'Active', recordsProcessed: 12450, errorCount: 12, health: 98, mode: 'Real-time' },
      { id: 'p2', name: 'Inventory Update', source: 'Shopify', destination: 'Salesforce', status: 'Paused', recordsProcessed: 8900, errorCount: 0, health: 100, mode: 'Scheduled' },
    ],
    rules: [
      { id: 'r1', name: 'High Value Alert', trigger: 'New Record', condition: 'Amount > 10000', action: 'Notify Slack', active: true },
      { id: 'r2', name: 'Auto-Archive', trigger: 'Record Deleted', condition: 'Type == "Lead"', action: 'Log to S3', active: false },
    ],
    logs: [
      { id: 'l1', timestamp: new Date().toISOString(), level: 'Info', message: 'System heartbeat normal', confidence: 99.9, autoFixed: false },
      { id: 'l2', timestamp: new Date().toISOString(), level: 'Warning', message: 'Latency spike detected in US-East', confidence: 85.5, autoFixed: true },
    ],
    metrics: {
      gpuUsage: 45,
      throughput: 1250,
      latency: 24,
      uptime: '14d 6h 32m',
      aiConfidence: 94,
    }
  });

  // Simulate real-time metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => ({
        ...prev,
        metrics: {
          ...prev.metrics,
          gpuUsage: Math.min(100, Math.max(0, prev.metrics.gpuUsage + (Math.random() * 10 - 5))),
          throughput: Math.floor(1200 + Math.random() * 200),
          latency: Math.floor(20 + Math.random() * 10),
          aiConfidence: Math.min(100, Math.max(90, prev.metrics.aiConfidence + (Math.random() * 2 - 1))),
        }
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const setActiveTab = (tab: TabType) => setState(prev => ({ ...prev, activeTab: tab }));

  const addConnection = (conn: Omit<Connection, 'id' | 'status' | 'lastSync'>) => {
    const newConn: Connection = {
      ...conn,
      id: Math.random().toString(36).substr(2, 9),
      status: 'Connected',
      lastSync: 'Just now'
    };
    setState(prev => ({ ...prev, connections: [...prev.connections, newConn] }));
  };

  const togglePipeline = (id: string) => {
    setState(prev => ({
      ...prev,
      pipelines: prev.pipelines.map(p => p.id === id ? { ...p, status: p.status === 'Active' ? 'Paused' : 'Active' } : p)
    }));
  };

  const toggleRule = (id: string) => {
    setState(prev => ({
      ...prev,
      rules: prev.rules.map(r => r.id === id ? { ...r, active: !r.active } : r)
    }));
  };

  const addLog = (log: Omit<LogEntry, 'id' | 'timestamp'>) => {
    const newLog: LogEntry = {
      ...log,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString()
    };
    setState(prev => ({ ...prev, logs: [newLog, ...prev.logs].slice(0, 50) }));
  };

  return (
    <AppContext.Provider value={{ ...state, setActiveTab, addConnection, togglePipeline, toggleRule, addLog }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
