import { motion } from 'motion/react';
import { Briefcase, UserCheck } from 'lucide-react';
import { CONTENT } from '../data/content';

export default function Careers() {
  return (
    <section id="careers" className="py-24 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6">{CONTENT.careers.title}</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Cyber Careers */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-[3rem] bg-emerald-500/5 border border-emerald-500/10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-emerald-600 text-white rounded-2xl shadow-lg shadow-emerald-500/20">
                <Briefcase size={24} />
              </div>
              <h3 className="text-2xl font-black">وظائف الأمن السيبراني</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CONTENT.careers.cyber.map((job) => (
                <div key={job} className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-emerald-500/20 transition-colors">
                  <UserCheck className="text-emerald-400" size={18} />
                  <span className="font-bold text-gray-300 text-sm">{job}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* AI Careers */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-[3rem] bg-violet-500/5 border border-violet-500/10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-violet-600 text-white rounded-2xl shadow-lg shadow-violet-500/20">
                <Briefcase size={24} />
              </div>
              <h3 className="text-2xl font-black">وظائف الذكاء الاصطناعي</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CONTENT.careers.ai.map((job) => (
                <div key={job} className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-violet-500/20 transition-colors">
                  <UserCheck className="text-violet-400" size={18} />
                  <span className="font-bold text-gray-300 text-sm">{job}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
