import React from 'react';
import { NavItem } from '../../types.ts';
import { Bell, Search, User } from 'lucide-react';

interface HeaderProps {
  activeItem: NavItem;
}

export default function Header({ activeItem }: HeaderProps) {
  const getBreadcrumb = () => {
    switch (activeItem) {
      case NavItem.Overview: return 'Dashboard Overview';
      case NavItem.OperatorPerformance: return 'Operator Performance Module';
      case NavItem.GISMap: return 'Nepal GIS Map';
      case NavItem.Partners: return 'Development Partner Coordination';
      case NavItem.DataEntry: return 'Data Entry Form';
      default: return activeItem;
    }
  };

  return (
    <header className="h-20 bg-white border-b border-slate-200 fixed top-0 right-0 left-[260px] z-40 px-8 flex items-center justify-between">
      <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
        <span>RRPCD</span>
        <span>/</span>
        <span className="text-primary font-semibold">{getBreadcrumb()}</span>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search resources..." 
            className="pl-10 pr-4 py-2 bg-slate-100 rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-accent/20 w-64 transition-all"
          />
        </div>

        <div className="flex items-center gap-4 border-l border-slate-200 pl-6">
          <button className="relative p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full border-2 border-white"></span>
          </button>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-primary leading-tight">Admin User</p>
              <p className="text-[10px] text-slate-500">DWSSM Specialist</p>
            </div>
            <div className="w-9 h-9 bg-slate-200 rounded-lg flex items-center justify-center text-slate-500 border border-slate-300">
              <User className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
