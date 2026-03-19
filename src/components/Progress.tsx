import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Flame, BookOpen, Type, Target, Clock, Plus, Check } from 'lucide-react';
import { motion } from 'motion/react';

const weeklyData = [
  { day: 'Mon', classes: 2 },
  { day: 'Tue', classes: 5 },
  { day: 'Wed', classes: 3 },
  { day: 'Thu', classes: 4 },
  { day: 'Fri', classes: 1 },
  { day: 'Sat', classes: 6 },
  { day: 'Sun', classes: 2 },
];

const categoryData = [
  { name: 'Grammar', value: 40, color: '#6366F1' },
  { name: 'Speaking', value: 35, color: '#10B981' },
  { name: 'Vocabulary', value: 25, color: '#F59E0B' },
];

export default function Progress() {
  return (
    <div className="px-8 py-8">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Learning Progress</h1>
        <p className="text-slate-500 font-medium">Track your growth and study habits.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Topics', value: '24', icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'New Words', value: '156', icon: Type, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Exercises Done', value: '84', icon: Target, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Study Streak', value: '5 Days', icon: Flame, color: 'text-rose-600', bg: 'bg-rose-50' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100"
          >
            <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon size={20} />
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-md border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-8">Weekly Activity</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94A3B8', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#F8FAFC' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar 
                  dataKey="classes" 
                  fill="#6366F1" 
                  radius={[6, 6, 0, 0]} 
                  barSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-8">Topic Distribution</h3>
          <div className="h-64 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <p className="text-2xl font-bold text-slate-900">24</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</p>
            </div>
          </div>
          <div className="mt-4 space-y-3">
            {categoryData.map((cat, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
                  <span className="text-sm text-slate-600 font-medium">{cat.name}</span>
                </div>
                <span className="text-sm font-bold text-slate-900">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900">Recently Learned Words</h3>
            <button className="text-indigo-600 text-sm font-bold hover:underline">View all</button>
          </div>
          <div className="space-y-4">
            {[
              { word: 'Accomplish', translation: 'Lograr', date: 'Today' },
              { word: 'Hitherto', translation: 'Hasta ahora', date: 'Yesterday' },
              { word: 'Witty', translation: 'Ingenioso', date: 'Mar 17' },
              { word: 'Reliable', translation: 'Confiable', date: 'Mar 16' },
              { word: 'Inquire', translation: 'Consultar', date: 'Mar 15' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-all group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-white group-hover:text-indigo-600 transition-all">
                    <Type size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.word}</h4>
                    <p className="text-xs text-slate-500">{item.translation}</p>
                  </div>
                </div>
                <span className="text-xs text-slate-400 font-medium">{item.date}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                <Flame size={28} className="text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold">Study Streak</h3>
            </div>
            
            <p className="text-indigo-100 mb-8 leading-relaxed">
              You've studied for <strong>5 days in a row</strong>! Keep it up to reach your weekly goal of 7 days.
            </p>

            <div className="flex justify-between items-center gap-2 mb-8">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 ${
                    i < 5 ? 'bg-white text-indigo-600 border-white' : 'bg-transparent border-indigo-400 text-indigo-300'
                  }`}>
                    {i < 5 ? <Check size={20} /> : <span className="text-xs font-bold">{day}</span>}
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-bold shadow-lg hover:bg-indigo-50 transition-all">
              Set a new goal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
