import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { CONTENT } from '../data/content';

export default function AboutDepartments() {
  return (
    <section className="py-24 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">
            تعرف على الأقسام
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {CONTENT.departments.map((dept, idx) => (
            <motion.div
              key={dept.id}
              id={dept.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="h-full p-8 md:p-12 card-sleek hover:border-blue-500/50 hover:bg-white/[0.02] relative overflow-hidden">
                {/* Background Accent */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${dept.color} opacity-5 blur-3xl -mr-16 -mt-16 group-hover:opacity-10 transition-opacity`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${dept.color} flex items-center justify-center text-white mb-8 shadow-lg shadow-blue-500/20`}>
                    {dept.id === 'cyber' ? <LucideIcons.Shield size={32} /> : <LucideIcons.Brain size={32} />}
                  </div>
                  
                  <h3 className="text-3xl font-black mb-6">{dept.title}</h3>
                  <p className="text-lg text-gray-400 leading-relaxed mb-10">
                    {dept.description}
                  </p>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {dept.icons.map((iconName) => {
                      const Icon = (LucideIcons as any)[iconName];
                      return (
                        <div key={iconName} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:border-blue-500/20 transition-colors">
                          <Icon className={dept.id === 'cyber' ? 'text-emerald-400' : 'text-violet-400'} size={24} />
                          <span className="text-[10px] uppercase tracking-widest font-bold text-gray-500">
                            {iconName}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
