import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, GraduationCap, CheckCircle2 } from 'lucide-react';
import { CONTENT } from '../data/content';

export default function StudyPlan() {
  const [activeTab, setActiveTab] = useState<'cyber' | 'ai'>('cyber');

  return (
    <section id="plan" className="py-24 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-black mb-4">{CONTENT.studyPlan.title}</h2>
            <p className="text-xl text-gray-500 font-medium">{CONTENT.studyPlan.note}</p>
          </div>
          
          <div className="flex p-1 bg-white/5 border border-white/10 rounded-2xl w-full md:w-auto">
            <button
              onClick={() => setActiveTab('cyber')}
              className={`flex-1 md:flex-none px-8 py-3 rounded-xl font-bold transition-all ${
                activeTab === 'cyber' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              الأمن السيبراني
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`flex-1 md:flex-none px-8 py-3 rounded-xl font-bold transition-all ${
                activeTab === 'ai' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              الذكاء الاصطناعي
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {(activeTab === 'cyber' ? CONTENT.studyPlan.cyber : CONTENT.studyPlan.ai).map((subject, idx) => (
              <motion.div
                key={subject}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.03 }}
                className="group p-6 card-sleek hover:border-blue-500/30 hover:bg-white/[0.03]"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors flex-shrink-0">
                    {subject.includes('مشروع التخرج') ? <GraduationCap size={18} /> : <BookOpen size={18} />}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-200 leading-tight mb-2">{subject}</h4>
                    <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold uppercase tracking-widest">
                      <CheckCircle2 size={10} />
                      مادة أساسية
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
