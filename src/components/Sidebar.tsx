import React from 'react';
import { 
  BookOpen, 
  GraduationCap, 
  LayoutDashboard, 
  MessageSquare, 
  Type, 
  Languages, 
  Target, 
  BarChart3,
  User
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'All Topics', icon: LayoutDashboard },
  { id: 'grammar', label: 'Grammar', icon: BookOpen },
  { id: 'speaking', label: 'Speaking', icon: MessageSquare },
  { id: 'vocabulary', label: 'Vocabulary', icon: Type },
  { id: 'pronunciation', label: 'Pronunciation', icon: Languages },
  { id: 'exercises', label: 'Exercises', icon: Target },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
];

export default function Sidebar({ activePage, setActivePage }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 flex flex-col z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
          <GraduationCap size={24} />
        </div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">English Hub</h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
              activePage === item.id 
                ? "bg-indigo-50 text-indigo-600 font-medium" 
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <item.icon size={20} className={cn(
              "transition-colors",
              activePage === item.id ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"
            )} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
            <img 
              src="https://picsum.photos/seed/user/100/100" 
              alt="User Avatar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">Juan Cizaurralde</p>
            <p className="text-xs text-slate-500 truncate">Advanced Learner</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
