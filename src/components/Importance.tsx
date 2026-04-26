import { motion } from 'motion/react';
import { Info, Sparkles } from 'lucide-react';
import { CONTENT } from '../data/content';

export default function Importance() {
  return (
    <section className="py-24 bg-dark-bg relative overflow-hidden">
      <div className="absolute top-0 right-0 p-20 opacity-[0.03] text-blue-500 pointer-events-none">
        <Sparkles size={500} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto p-12 md:p-20 rounded-[4rem] bg-white/[0.02] backdrop-blur-3xl border border-white/10 shadow-2xl">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-500/20"><Info size={28} /></div>
            <h2 className="text-3xl md:text-4xl font-black">{CONTENT.why.title}</h2>
          </div>

          <div className="space-y-8">
            {CONTENT.why.items.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex items-start gap-6 group"
              >
                <div className="mt-1.5 flex-shrink-0 w-3 h-3 rounded-full bg-blue-500 group-hover:scale-150 transition-transform"></div>
                <p className="text-xl text-gray-300 leading-relaxed font-bold">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
