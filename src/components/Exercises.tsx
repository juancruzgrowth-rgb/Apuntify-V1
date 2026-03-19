import React from 'react';
import { Target, Zap, Trophy, Clock, ChevronRight, BookOpen, Type, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function Exercises() {
  const stats = [
    { label: 'Flashcards reviewed', value: '124', icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Quiz accuracy', value: '78%', icon: Target, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Study streak', value: '5 days', icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  const exercises = [
    { type: 'Flashcards', topic: 'Present Perfect vs Simple Past', difficulty: 'Medium', duration: '5 min', icon: BookOpen },
    { type: 'Quiz', topic: 'Conditional Sentences', difficulty: 'Hard', duration: '10 min', icon: Target },
    { type: 'Speaking Practice', topic: 'Describing Personalities', difficulty: 'Easy', duration: '8 min', icon: MessageSquare },
    { type: 'Vocabulary Match', topic: 'Business Email', difficulty: 'Medium', duration: '6 min', icon: Type },
  ];

  return (
    <div className="px-8 py-8">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Practice & Exercises</h1>
        <p className="text-slate-500 font-medium">Sharpen your skills with interactive challenges.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4"
          >
            <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mb-12">
        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Clock size={20} className="text-indigo-600" /> Continue where you left off
        </h2>
        <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden group cursor-pointer">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-indigo-500/30 transition-all"></div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-4 inline-block">
                LAST SESSION
              </span>
              <h3 className="text-2xl font-bold mb-2">Phrasal Verbs with "Get"</h3>
              <p className="text-slate-400 text-sm">Flashcards • 12/18 cards reviewed</p>
            </div>
            <button className="px-6 py-3 bg-white text-slate-900 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-50 transition-all">
              Resume Practice <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-6">Available Exercises</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exercises.map((ex, i) => (
            <motion.div
              key={i}
              whileHover={{ x: 4 }}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                  <ex.icon size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{ex.type}</h4>
                  <p className="text-xs text-slate-500">{ex.topic}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="hidden sm:flex flex-col items-end">
                  <span className={`text-[10px] font-bold uppercase tracking-tight ${
                    ex.difficulty === 'Easy' ? 'text-emerald-600' :
                    ex.difficulty === 'Medium' ? 'text-amber-600' : 'text-rose-600'
                  }`}>
                    {ex.difficulty}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">{ex.duration}</span>
                </div>
                <ChevronRight size={20} className="text-slate-300 group-hover:text-indigo-600 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
