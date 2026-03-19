import React, { useState } from 'react';
import { Topic } from '../types';
import { 
  ArrowLeft, 
  ExternalLink, 
  BookOpen, 
  Type, 
  Target, 
  Mic2, 
  Map as MapIcon, 
  Image as ImageIcon,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Check,
  X,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TopicDetailProps {
  topic: Topic;
  onBack: () => void;
}

export default function TopicDetail({ topic, onBack }: TopicDetailProps) {
  const [activeTab, setActiveTab] = useState('explanation');
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentCard, setCurrentCard] = useState(0);

  const tabs = [
    { id: 'explanation', label: 'Explanation', icon: BookOpen },
    { id: 'vocabulary', label: 'Vocabulary', icon: Type },
    { id: 'flashcards', label: 'Flashcards', icon: Target },
    { id: 'quiz', label: 'Quiz', icon: Target },
    { id: 'mindmap', label: 'Mind Map', icon: MapIcon },
    { id: 'infographic', label: 'Infographic', icon: ImageIcon },
    { id: 'podcast', label: 'Podcast', icon: Mic2 },
  ];

  return (
    <div className="max-w-5xl mx-auto px-8 py-8">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors mb-6 group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        Back to all topics
      </button>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700 mb-3 inline-block">
            {topic.category}
          </span>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">{topic.title}</h1>
          <p className="text-slate-500">From: Class slides • {topic.date}</p>
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
            Open in Notion <ExternalLink size={14} />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
            Open in NotebookLM <ExternalLink size={14} />
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl mb-8 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === tab.id 
                ? 'bg-white text-indigo-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'explanation' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Topic Overview</h3>
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {topic.explanation}
                  </p>
                  
                  <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-r-2xl mb-8">
                    <h4 className="text-indigo-900 font-bold mb-2 flex items-center gap-2">
                      <Check size={18} /> Key Rule
                    </h4>
                    <p className="text-indigo-800 italic">
                      "{topic.keyRule}"
                    </p>
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 mb-4">Examples in Context</h4>
                  <div className="space-y-4">
                    {topic.examples.map((ex, i) => (
                      <div key={i} className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <span className="text-indigo-600 font-bold text-lg">"{ex.en}"</span>
                        <span className="hidden md:block text-slate-300">→</span>
                        <span className="text-slate-600 italic">"{ex.es}"</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'vocabulary' && (
            <div className="bg-white rounded-3xl shadow-md border border-slate-100 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-900">New Vocabulary</h3>
                <button className="text-indigo-600 text-sm font-semibold hover:underline">
                  Export to flashcards →
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                      <th className="px-6 py-4 font-semibold">Word</th>
                      <th className="px-6 py-4 font-semibold">Translation</th>
                      <th className="px-6 py-4 font-semibold">Example Sentence</th>
                      <th className="px-6 py-4 font-semibold">Part of Speech</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {topic.vocabulary.map((item, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 font-bold text-slate-900">{item.word}</td>
                        <td className="px-6 py-4 text-slate-600">{item.translation}</td>
                        <td className="px-6 py-4 text-slate-500 italic text-sm">"{item.example}"</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${
                            item.partOfSpeech === 'verb' ? 'bg-emerald-100 text-emerald-700' :
                            item.partOfSpeech === 'noun' ? 'bg-indigo-100 text-indigo-700' :
                            item.partOfSpeech === 'adjective' ? 'bg-amber-100 text-amber-700' :
                            item.partOfSpeech === 'adverb' ? 'bg-rose-100 text-rose-700' :
                            'bg-slate-100 text-slate-700'
                          }`}>
                            {item.partOfSpeech}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'flashcards' && (
            <div className="flex flex-col items-center py-12">
              <div className="relative w-full max-w-md h-80 perspective-1000">
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-full h-full relative preserve-3d cursor-pointer"
                  onClick={() => setIsFlipped(!isFlipped)}
                >
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden bg-white rounded-3xl shadow-xl border-2 border-indigo-100 flex flex-col items-center justify-center p-8 text-center">
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">English</span>
                    <h2 className="text-4xl font-bold text-slate-900">{topic.vocabulary[currentCard].word}</h2>
                    <p className="mt-8 text-slate-400 text-sm">Click to flip</p>
                  </div>
                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden bg-indigo-600 rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-center text-white rotate-y-180">
                    <span className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-4">Translation</span>
                    <h2 className="text-3xl font-bold mb-4">{topic.vocabulary[currentCard].translation}</h2>
                    <p className="text-indigo-100 italic text-sm">"{topic.vocabulary[currentCard].example}"</p>
                    
                    <div className="mt-8 flex gap-4">
                      <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl text-xs font-bold transition-colors flex items-center gap-2">
                        <X size={14} /> Review again
                      </button>
                      <button className="px-4 py-2 bg-white text-indigo-600 rounded-xl text-xs font-bold transition-colors flex items-center gap-2">
                        <Check size={14} /> Got it
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="mt-12 flex items-center gap-8">
                <button 
                  disabled={currentCard === 0}
                  onClick={() => { setCurrentCard(c => c - 1); setIsFlipped(false); }}
                  className="p-3 rounded-full bg-white shadow-md text-slate-600 hover:text-indigo-600 disabled:opacity-30 transition-all"
                >
                  <ArrowLeft size={24} />
                </button>
                <span className="text-slate-500 font-medium">Card {currentCard + 1} of {topic.vocabulary.length}</span>
                <button 
                   disabled={currentCard === topic.vocabulary.length - 1}
                   onClick={() => { setCurrentCard(c => c + 1); setIsFlipped(false); }}
                   className="p-3 rounded-full bg-white shadow-md text-slate-600 hover:text-indigo-600 disabled:opacity-30 transition-all"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="max-w-2xl mx-auto py-8">
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Question 2 of 5</span>
                  <span className="text-sm font-bold text-indigo-600">40% Complete</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="w-[40%] h-full bg-indigo-600 rounded-full"></div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100 mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-8">
                  Which of the following sentences uses the Present Perfect correctly?
                </h3>
                
                <div className="space-y-4">
                  {[
                    "I have seen that movie yesterday.",
                    "She has lived in Paris for three years.",
                    "They have finished the project last week.",
                    "We have went to the park."
                  ].map((option, i) => (
                    <button 
                      key={i}
                      className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-medium ${
                        i === 1 
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900' 
                          : i === 0 
                            ? 'border-rose-500 bg-rose-50 text-rose-900'
                            : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                          i === 1 ? 'bg-emerald-500 text-white' : i === 0 ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {String.fromCharCode(65 + i)}
                        </span>
                        {option}
                        {i === 1 && <Check size={20} className="ml-auto text-emerald-500" />}
                        {i === 0 && <X size={20} className="ml-auto text-rose-500" />}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-8 p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-emerald-800 text-sm">
                  <p><strong>Correct!</strong> The Present Perfect is used with "for" or "since" to show an action that started in the past and continues to the present. You cannot use specific time markers like "yesterday" or "last week".</p>
                </div>
              </div>

              <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
                Next Question <ChevronRight size={20} />
              </button>
            </div>
          )}

          {activeTab === 'mindmap' && (
            <div className="bg-white rounded-3xl p-12 shadow-md border border-slate-100 flex flex-col items-center">
              <div className="relative w-full max-w-3xl aspect-video bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
                {/* Simulated Mind Map */}
                <div className="absolute inset-0 p-8">
                  <div className="w-full h-full relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg z-10">
                      {topic.title}
                    </div>
                    
                    {/* Branches */}
                    <div className="absolute top-1/4 left-1/4 px-4 py-2 bg-white border border-indigo-200 rounded-lg text-sm font-medium shadow-sm">Unspecified Time</div>
                    <div className="absolute top-1/4 right-1/4 px-4 py-2 bg-white border border-indigo-200 rounded-lg text-sm font-medium shadow-sm">Past to Present</div>
                    <div className="absolute bottom-1/4 left-1/4 px-4 py-2 bg-white border border-indigo-200 rounded-lg text-sm font-medium shadow-sm">Have/Has + PP</div>
                    <div className="absolute bottom-1/4 right-1/4 px-4 py-2 bg-white border border-indigo-200 rounded-lg text-sm font-medium shadow-sm">No Time Markers</div>

                    {/* SVG Lines (Simulated) */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                      <line x1="50%" y1="50%" x2="25%" y2="25%" stroke="#6366F1" strokeWidth="2" strokeDasharray="4" />
                      <line x1="50%" y1="50%" x2="75%" y2="25%" stroke="#6366F1" strokeWidth="2" strokeDasharray="4" />
                      <line x1="50%" y1="50%" x2="25%" y2="75%" stroke="#6366F1" strokeWidth="2" strokeDasharray="4" />
                      <line x1="50%" y1="50%" x2="75%" y2="75%" stroke="#6366F1" strokeWidth="2" strokeDasharray="4" />
                    </svg>
                  </div>
                </div>
                <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px] flex items-center justify-center">
                   <button className="px-6 py-3 bg-white text-slate-900 rounded-xl font-bold shadow-xl border border-slate-200 flex items-center gap-2 hover:bg-slate-50 transition-all">
                    <MapIcon size={20} className="text-indigo-600" /> Generate Full Mind Map
                  </button>
                </div>
              </div>
              <p className="mt-6 text-slate-500 text-sm">Visual representation of concepts and their connections.</p>
            </div>
          )}

          {activeTab === 'infographic' && (
            <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-slate-900">Topic Infographic</h3>
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-sm font-bold text-slate-700 transition-all">
                  <Download size={16} /> Download as PNG
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100">
                    <h4 className="text-indigo-900 font-bold mb-3 flex items-center gap-2">
                      <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white text-[10px]">1</div>
                      Structure
                    </h4>
                    <div className="flex items-center gap-3 font-mono text-lg">
                      <span className="text-slate-400">Subject</span>
                      <span className="text-indigo-600 font-bold">+</span>
                      <span className="text-indigo-600 font-bold">Have/Has</span>
                      <span className="text-indigo-600 font-bold">+</span>
                      <span className="text-indigo-600 font-bold">Past Participle</span>
                    </div>
                  </div>

                  <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <h4 className="text-emerald-900 font-bold mb-3 flex items-center gap-2">
                      <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-white text-[10px]">2</div>
                      Usage
                    </h4>
                    <ul className="space-y-2 text-sm text-emerald-800">
                      <li className="flex items-center gap-2">• Experience (I have been to Japan)</li>
                      <li className="flex items-center gap-2">• Change over time (He has grown)</li>
                      <li className="flex items-center gap-2">• Unfinished action (I have lived here)</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                  <h4 className="text-indigo-400 font-bold mb-6 uppercase tracking-widest text-xs">Timeline Comparison</h4>
                  
                  <div className="relative h-40 flex flex-col justify-center">
                    <div className="absolute left-0 right-0 h-0.5 bg-slate-700 top-1/2 -translate-y-1/2"></div>
                    <div className="absolute left-0 w-3 h-3 bg-slate-500 rounded-full top-1/2 -translate-y-1/2 -translate-x-1/2"></div>
                    <div className="absolute right-0 w-3 h-3 bg-indigo-500 rounded-full top-1/2 -translate-y-1/2 translate-x-1/2"></div>
                    
                    <div className="absolute left-1/4 flex flex-col items-center">
                      <div className="w-4 h-4 bg-rose-500 rounded-full mb-2"></div>
                      <span className="text-[10px] font-bold text-rose-400">SIMPLE PAST</span>
                      <span className="text-[8px] text-slate-500">Specific point</span>
                    </div>

                    <div className="absolute right-1/4 flex flex-col items-center">
                      <div className="w-12 h-4 bg-indigo-500/40 rounded-full mb-2 border border-indigo-500"></div>
                      <span className="text-[10px] font-bold text-indigo-400">PRESENT PERFECT</span>
                      <span className="text-[8px] text-slate-500">Unspecified / Duration</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'podcast' && (
            <div className="bg-white rounded-3xl p-12 shadow-md border border-slate-100 flex flex-col items-center">
              <div className="w-full max-w-lg">
                <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 mb-8">
                  <div className="flex gap-6 items-center mb-8">
                    <div className="w-24 h-24 bg-indigo-600 rounded-2xl shadow-lg flex items-center justify-center text-white">
                      <Mic2 size={48} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-1">{topic.title}</h3>
                      <p className="text-slate-500 text-sm">English Hub Podcast • Ep. 24</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="relative h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-indigo-600 rounded-full"></div>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <span>04:12</span>
                      <span>12:45</span>
                    </div>

                    <div className="flex items-center justify-center gap-8">
                      <button className="text-slate-400 hover:text-slate-900 transition-colors">
                        <RotateCcw size={24} />
                      </button>
                      <button className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-indigo-700 transition-all">
                        <Play size={32} className="ml-1" />
                      </button>
                      <button className="text-slate-400 hover:text-slate-900 transition-colors">
                        <RotateCw size={24} />
                      </button>
                    </div>

                    <div className="flex justify-center gap-4">
                      {['0.75x', '1x', '1.25x', '1.5x'].map(speed => (
                        <button key={speed} className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                          speed === '1x' ? 'bg-indigo-100 text-indigo-600' : 'text-slate-400 hover:text-slate-600'
                        }`}>
                          {speed}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button className="w-full py-4 bg-white border border-slate-200 rounded-2xl text-slate-700 font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                    Show Transcript <ChevronRight size={18} className="rotate-90" />
                  </button>
                  <button className="w-full py-4 bg-indigo-50 text-indigo-600 rounded-2xl font-bold hover:bg-indigo-100 transition-all flex items-center justify-center gap-2">
                    <Mic2 size={18} /> Generate new episode with NotebookLM
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
