import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar.tsx';
import Header from './components/layout/Header.tsx';
import Overview from './pages/Overview.tsx';
import OperatorPerformance from './pages/OperatorPerformance.tsx';
import GISMap from './pages/GISMap.tsx';
import Partners from './pages/Partners.tsx';
import DataEntry from './pages/DataEntry.tsx';
import { NavItem } from './types.ts';
import { motion, AnimatePresence } from 'motion/react';
import { Settings as SettingsIcon, ShieldCheck, Database, Cloud } from 'lucide-react';

function Settings() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-primary mb-2">System Settings</h2>
        <p className="text-slate-500 font-medium">Configure dashboard preferences, API integrations, and access control.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { icon: ShieldCheck, title: 'Access Control', desc: 'Manage user permissions and department roles.' },
          { icon: Database, title: 'Data Source', desc: 'Configure PostgreSQL and GIS server connections.' },
          { icon: Cloud, title: 'Cloud Sync', desc: 'Manage automated backup and cloud reconciliation.' },
          { icon: SettingsIcon, title: 'UI Preferences', desc: 'Customize themes and reporting intervals.' }
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start gap-4 hover:border-accent/40 transition-colors cursor-pointer group">
            <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center group-hover:bg-accent/10 transition-colors">
              <item.icon className="w-6 h-6 text-slate-400 group-hover:text-accent" />
            </div>
            <div>
              <h4 className="font-bold text-primary mb-1">{item.title}</h4>
              <p className="text-xs text-slate-500 font-medium">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [activeItem, setActiveItem] = useState<NavItem>(NavItem.Overview);

  const renderContent = () => {
    switch (activeItem) {
      case NavItem.Overview: return <Overview />;
      case NavItem.OperatorPerformance: return <OperatorPerformance />;
      case NavItem.GISMap: return <GISMap />;
      case NavItem.Partners: return <Partners />;
      case NavItem.DataEntry: return <DataEntry />;
      case NavItem.Settings: return <Settings />;
      default: return <Overview />;
    }
  };

  return (
    <div className="min-h-screen bg-page-bg text-slate-900">
      <Sidebar activeItem={activeItem} onNavigate={setActiveItem} />
      <Header activeItem={activeItem} />
      
      <main className="ml-[260px] pt-20">
        <div className="p-8 max-w-[1600px] mx-auto min-h-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <footer className="p-8 flex justify-between items-center bg-white border-t border-slate-200">
          <div className="flex items-center gap-2">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/2/23/Emblem_of_Nepal.svg" 
              alt="Nepal Emblem" 
              className="w-5 h-5 opacity-50"
            />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              © 2026 DWSSM Government of Nepal
            </span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-[10px] font-bold text-slate-400 uppercase hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] font-bold text-slate-400 uppercase hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="text-[10px] font-bold text-slate-400 uppercase hover:text-accent transition-colors">System Health: Normal</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
