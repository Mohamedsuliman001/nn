import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, RefreshCcw, PartyPopper } from 'lucide-react';
import { CONTENT } from '../data/content';

export default function Quiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState({ cyber: 0, ai: 0 });
  const [result, setResult] = useState<string | null>(null);

  const handleAnswer = (optionIdx: number) => {
    const question = CONTENT.quiz.questions[currentStep];
    const newScores = { ...scores };

    if (question.weight === 'cyber') {
      if (optionIdx === 0) newScores.cyber += 1;
    } else if (question.weight === 'ai') {
      if (optionIdx === 0) newScores.ai += 1;
    } else if (question.weight === 'both') {
      if (optionIdx === 0) newScores.cyber += 1;
      else newScores.ai += 1;
    }

    setScores(newScores);

    if (currentStep < CONTENT.quiz.questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      const finalResult = newScores.cyber >= newScores.ai 
        ? CONTENT.quiz.results.cyber 
        : CONTENT.quiz.results.ai;
      setResult(finalResult);
    }
  };

  const restart = () => {
    setCurrentStep(0);
    setScores({ cyber: 0, ai: 0 });
    setResult(null);
  };

  return (
    <section className="py-24 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex p-4 bg-blue-500/10 text-blue-400 rounded-2xl mb-8 border border-blue-500/20">
            <HelpCircle size={32} />
          </div>
          <h2 className="text-4xl font-black mb-12">{CONTENT.quiz.title}</h2>

          <div className="bg-white/[0.02] border border-white/10 p-10 md:p-14 rounded-[3rem] shadow-2xl relative overflow-hidden backdrop-blur-xl">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8"
                >
                  <PartyPopper size={64} className="mx-auto text-blue-400 animate-bounce" />
                  <h3 className="text-3xl font-black text-blue-400 leading-tight">
                    {result}
                  </h3>
                  <p className="text-gray-400">
                    بناءً على إجاباتك، هذا هو التخصص الذي قد تجد شغفك فيه أكثر.
                  </p>
                  <button 
                    onClick={restart}
                    className="flex items-center gap-2 mx-auto px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20"
                  >
                    <RefreshCcw size={18} />
                    إعادة الاختبار
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={`q-${currentStep}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-10"
                >
                  <div className="text-gray-500 font-bold uppercase tracking-widest text-xs">
                    السؤال {currentStep + 1} من {CONTENT.quiz.questions.length}
                  </div>
                  <h3 className="text-2xl font-black leading-relaxed">
                    {CONTENT.quiz.questions[currentStep].q}
                  </h3>
                  <div className="flex flex-col gap-4">
                    {CONTENT.quiz.questions[currentStep].options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(idx)}
                        className="w-full p-5 rounded-2xl border border-white/10 font-bold text-gray-300 hover:border-blue-500/50 hover:bg-white/5 hover:text-white transition-all text-right flex justify-between items-center group"
                      >
                        {option}
                        <div className="w-6 h-6 rounded-full border-2 border-white/20 group-hover:border-blue-500 group-hover:bg-blue-500 transition-all"></div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
