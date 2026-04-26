import { motion } from 'motion/react';
import { Shield, Brain, ArrowDown } from 'lucide-react';
import { CONTENT } from '../data/content';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-dark-bg"
    >
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/10 rounded-full blur-[120px] -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-purple-500/10 rounded-full blur-[120px] -ml-20 -mb-20"></div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="inline-block py-1 px-3 rounded-lg bg-blue-500/10 text-blue-400 font-bold text-xs mb-6 border border-blue-500/20">
            كلية تقنية المعلومات
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
            <span className="block italic text-gray-500 text-2xl font-medium mb-2">مستقبل التعليم التقني</span>
            {CONTENT.hero.title}
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
            {CONTENT.hero.description}
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => scrollToSection('cyber')}
              className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition-all flex items-center gap-3 hover:-translate-y-1"
            >
              <Shield size={20} />
              {CONTENT.hero.ctaCyber}
            </button>
            <button 
              onClick={() => scrollToSection('ai')}
              className="px-8 py-4 bg-white/5 text-white border border-white/20 rounded-xl font-bold hover:bg-white/10 transition-all flex items-center gap-3 hover:-translate-y-1"
            >
              <Brain size={20} />
              {CONTENT.hero.ctaAI}
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200"
              alt="Tech Background"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
          </div>
          
          {/* Floating Element */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 glass-morphism p-6 rounded-3xl shadow-xl z-20 hidden md:block"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-cyber-green rounded-2xl flex items-center justify-center text-white">
                <Shield size={24} />
              </div>
              <div>
                <div className="text-xs text-slate-500">حماية البيانات</div>
                <div className="font-bold text-slate-800">أمن متقدم</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -bottom-10 -left-10 glass-morphism p-6 rounded-3xl shadow-xl z-20 hidden md:block"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-tech-purple rounded-2xl flex items-center justify-center text-white">
                <Brain size={24} />
              </div>
              <div>
                <div className="text-xs text-slate-500">تعلم الآلة</div>
                <div className="font-bold text-slate-800">ذكاء اصطناعي</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer" onClick={() => scrollToSection('cyber')}>
        <ArrowDown className="text-primary" />
      </div>
    </section>
  );
}
