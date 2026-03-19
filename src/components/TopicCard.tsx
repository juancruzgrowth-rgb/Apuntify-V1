import React from 'react';
import { Topic } from '../types';
import { Calendar, Type, Target, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface TopicCardProps {
  topic: Topic;
  onClick: () => void;
}

const categoryColors = {
  Grammar: 'bg-indigo-100 text-indigo-700',
  Speaking: 'bg-emerald-100 text-emerald-700',
  Vocabulary: 'bg-amber-100 text-amber-700',
  Pronunciation: 'bg-rose-100 text-rose-700',
};

export default function TopicCard({ topic, onClick }: TopicCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer border border-slate-100 flex flex-col h-full group"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[topic.category]}`}>
          {topic.category}
        </span>
        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
          <Calendar size={14} />
          {topic.date}
        </div>
      </div>

      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
        {topic.title}
      </h3>
      
      <p className="text-slate-500 text-sm line-clamp-2 mb-6 flex-grow">
        {topic.description}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5 text-slate-600 text-xs font-medium">
            <Type size={14} className="text-slate-400" />
            {topic.newWords} words
          </div>
          <div className="flex items-center gap-1.5 text-slate-600 text-xs font-medium">
            <Target size={14} className="text-slate-400" />
            {topic.exercises} exercises
          </div>
        </div>
        
        <button className="text-indigo-600 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
          View <ArrowRight size={14} />
        </button>
      </div>
    </motion.div>
  );
}
