import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import TopicDetail from './components/TopicDetail';
import Exercises from './components/Exercises';
import Progress from './components/Progress';
import Toast from './components/Toast';
import { Topic } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectTopic = (topic: Topic) => {
    setSelectedTopic(topic);
    setToastMessage(`✓ Opening ${topic.title}`);
    setShowToast(true);
  };

  const handleBack = () => {
    setSelectedTopic(null);
  };

  const renderPage = () => {
    if (selectedTopic) {
      return <TopicDetail topic={selectedTopic} onBack={handleBack} />;
    }

    switch (activePage) {
      case 'dashboard':
      case 'grammar':
      case 'speaking':
      case 'vocabulary':
      case 'pronunciation':
        return <Dashboard onSelectTopic={handleSelectTopic} />;
      case 'exercises':
        return <Exercises />;
      case 'progress':
        return <Progress />;
      default:
        return <Dashboard onSelectTopic={handleSelectTopic} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      
      <main className="pl-64 min-h-screen flex flex-col">
        <Navbar activePage={activePage} topicTitle={selectedTopic?.title} />
        
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl p-6 h-64 shadow-sm border border-slate-100 animate-pulse">
                    <div className="flex justify-between mb-4">
                      <div className="w-20 h-6 bg-slate-100 rounded-full"></div>
                      <div className="w-24 h-4 bg-slate-100 rounded-full"></div>
                    </div>
                    <div className="w-3/4 h-6 bg-slate-100 rounded-lg mb-4"></div>
                    <div className="w-full h-4 bg-slate-100 rounded-lg mb-2"></div>
                    <div className="w-2/3 h-4 bg-slate-100 rounded-lg mb-8"></div>
                    <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                      <div className="flex gap-4">
                        <div className="w-12 h-4 bg-slate-100 rounded-full"></div>
                        <div className="w-12 h-4 bg-slate-100 rounded-full"></div>
                      </div>
                      <div className="w-16 h-4 bg-slate-100 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={activePage + (selectedTopic?.id || '')}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {renderPage()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Toast 
        isVisible={showToast} 
        message={toastMessage} 
        onClose={() => setShowToast(false)} 
      />
    </div>
  );
}
