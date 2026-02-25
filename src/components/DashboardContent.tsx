import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../AppContext';
import CommandCenter from './tabs/CommandCenter';
import Connections from './tabs/Connections';
import Pipelines from './tabs/Pipelines';
import Automation from './tabs/Automation';
import AIEngine from './tabs/AIEngine';
import Infrastructure from './tabs/Infrastructure';
import Logs from './tabs/Logs';
import Analytics from './tabs/Analytics';
import Developers from './tabs/Developers';
import Settings from './tabs/Settings';

const tabComponents: Record<string, React.ReactNode> = {
  'command-center': <CommandCenter />,
  'connections': <Connections />,
  'pipelines': <Pipelines />,
  'automation': <Automation />,
  'ai-engine': <AIEngine />,
  'infrastructure': <Infrastructure />,
  'logs': <Logs />,
  'analytics': <Analytics />,
  'developers': <Developers />,
  'settings': <Settings />,
};

export const DashboardContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <main className="flex-1 h-screen overflow-y-auto custom-scrollbar p-8 relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="max-w-7xl mx-auto"
        >
          {tabComponents[activeTab]}
        </motion.div>
      </AnimatePresence>
    </main>
  );
};
