/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppProvider } from './AppContext';
import { Sidebar } from './components/Sidebar';
import { DashboardContent } from './components/DashboardContent';

export default function App() {
  return (
    <AppProvider>
      <div className="flex h-screen w-full overflow-hidden bg-brand-navy">
        <Sidebar />
        <DashboardContent />
      </div>
    </AppProvider>
  );
}
