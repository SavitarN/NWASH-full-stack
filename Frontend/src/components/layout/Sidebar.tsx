import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Map as MapIcon, 
  Handshake, 
  ClipboardEdit, 
  Settings,
  ChevronRight
} from 'lucide-react';
import { NavItem } from '../../types.ts';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activeItem: NavItem;
  onNavigate: (item: NavItem) => void;
}

const navItems = [
  { id: NavItem.Overview, icon: LayoutDashboard, label: 'Overview' },
  { id: NavItem.OperatorPerformance, icon: Users, label: 'Operator Performance' },
  { id: NavItem.GISMap, icon: MapIcon, label: 'GIS Map' },
  { id: NavItem.Partners, icon: Handshake, label: 'Development Partners' },
  { id: NavItem.DataEntry, icon: ClipboardEdit, label: 'Data Entry' },
  { id: NavItem.Settings, icon: Settings, label: 'Settings' },
];

export default function Sidebar({ activeItem, onNavigate }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-[260px] bg-primary-dark text-white flex flex-col z-50">
      <div className="p-8 flex items-center gap-3">
        <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center font-bold text-xl">
          R
        </div>
        <div>
          <h1 className="font-bold text-xl tracking-tight">RRPCD</h1>
          <p className="text-[10px] text-slate-400 font-medium">DWSSM GOV NEPAL</p>
        </div>
      </div>

      <nav className="flex-1 mt-4">
        <ul className="space-y-1 px-4">
          {navItems.map((item) => {
            const isActive = activeItem === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all group",
                    isActive 
                      ? "bg-accent/20 text-white border-l-4 border-accent" 
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <item.icon className={cn("w-5 h-5", isActive ? "text-accent" : "text-slate-400 group-hover:text-white")} />
                  <span>{item.label}</span>
                  {isActive && <motion.div layoutId="active-pill" className="ml-auto"><ChevronRight className="w-4 h-4 text-accent" /></motion.div>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-6 mt-auto border-t border-white/10">
        <div className="flex items-center gap-3 mb-4">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/2/23/Emblem_of_Nepal.svg" 
            alt="Nepal Emblem" 
            className="w-8 h-8 opacity-70 grayscale hover:grayscale-0 transition-all cursor-pointer"
          />
          <div className="text-[10px] text-slate-500 font-medium leading-tight">
            DEPARTMENT OF WATER SUPPLY & SEWERAGE MANAGEMENT
          </div>
        </div>
        <div className="text-[10px] text-slate-600">
          v1.4.2 Production
        </div>
      </div>
    </aside>
  );
}
