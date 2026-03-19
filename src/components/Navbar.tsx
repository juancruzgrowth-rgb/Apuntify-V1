import React from 'react';
import { Search, Bell, ChevronRight } from 'lucide-react';

interface NavbarProps {
  activePage: string;
  topicTitle?: string;
}

export default function Navbar({ activePage, topicTitle }: NavbarProps) {
  return (
    <header className="sticky top-0 bg-slate-50/80 backdrop-blur-md z-40 px-8 py-4 flex items-center justify-between border-b border-slate-200/50">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <span>My Hub</span>
        <ChevronRight size={14} />
        <span className="capitalize">{activePage.replace('-', ' ')}</span>
        {topicTitle && (
          <>
            <ChevronRight size={14} />
            <span className="text-slate-900 font-medium">{topicTitle}</span>
          </>
        )}
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search topics, words..." 
            className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all w-64"
          />
        </div>

        <button className="relative p-2 text-slate-500 hover:bg-white hover:text-slate-900 rounded-full transition-all">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-50"></span>
        </button>
      </div>
    </header>
  );
}
