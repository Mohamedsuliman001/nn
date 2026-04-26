import { motion } from 'motion/react';
import { Image as ImageIcon, Video, Headset, FileCode } from 'lucide-react';
import { CONTENT } from '../data/content';

export default function MultimediaShowcase() {
  return (
    <section id="multimedia" className="py-24 bg-dark-bg overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black mb-6">{CONTENT.multimedia.title}</h2>
          <p className="max-w-2xl mx-auto text-gray-400">
            نستعرض هنا استخدام مختلف أنواع الوسائط المتعددة (النصوص، الصور، الفيديو، الصوت) في بيئة تعليمية متكاملة.
          </p>
        </div>

        {/* 1. Images Section */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-10 pb-4 border-b border-white/5">
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-2xl"><ImageIcon size={28} /></div>
            <h3 className="text-2xl font-black">أولاً: معرض الصور (Images)</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CONTENT.multimedia.images.map((img, idx) => (
              <motion.div
                key={img.format}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="aspect-square rounded-3xl overflow-hidden bg-slate-800 mb-6 shadow-2xl border-4 border-white/5 group-hover:border-blue-500/30 transition-all duration-500">
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold">{img.title}</h4>
                  <span className="px-2 py-0.5 bg-white/5 text-[10px] font-black rounded-lg text-gray-500 border border-white/10">
                    {img.format}
                  </span>
                </div>
                <p className="text-sm text-gray-400">{img.desc}</p>
                <div className="mt-3 flex items-center gap-2 text-[10px] font-bold text-blue-400 uppercase tracking-widest">
                  <FileCode size={12} />
                  Format: {img.format}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. Video Section */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-10 pb-4 border-b border-white/5">
            <div className="p-3 bg-violet-500/10 text-violet-400 rounded-2xl"><Video size={28} /></div>
            <h3 className="text-2xl font-black">ثانياً: الفيديو (Videos)</h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {CONTENT.multimedia.videos.map((vid, idx) => (
              <motion.div
                key={vid.format}
                initial={{ opacity: 0, x: idx % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white/5 p-8 rounded-[3rem] border border-white/5"
              >
                <div className="flex justify-between items-center mb-6">
                   <h4 className="font-bold text-xl">{vid.title}</h4>
                   <span className="px-3 py-1 bg-violet-600 text-white font-black rounded-full text-xs shadow-lg shadow-violet-600/20">
                     {vid.format}
                   </span>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-2xl bg-black border-4 border-white/5 mb-6 aspect-video">
                  <video 
                    controls 
                    poster={vid.poster}
                    className="w-full h-full object-cover"
                  >
                    <source src={vid.src} type={`video/${vid.format.toLowerCase()}`} />
                    عذراً، متصفحك لا يدعم مشغل الفيديو.
                  </video>
                </div>
                <p className="text-gray-400 text-center font-medium">{vid.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. Audio Section */}
        <div>
          <div className="flex items-center gap-4 mb-10 pb-4 border-b border-white/5">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-2xl"><Headset size={28} /></div>
            <h3 className="text-2xl font-black">ثالثاً: الملفات الصوتية (Audio)</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {CONTENT.multimedia.audio.map((aud, idx) => (
              <motion.div
                key={aud.format}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/5 shadow-xl hover:border-emerald-500/20 transition-all"
              >
                <div className="flex justify-between items-start mb-6">
                  <h4 className="font-bold">{aud.title}</h4>
                  <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-black rounded-lg">
                    {aud.format}
                  </span>
                </div>
                <div className="bg-black/40 p-4 rounded-xl mb-6">
                  <audio controls className="w-full h-10 filter invert contrast-200">
                    <source src={aud.src} type={`audio/${aud.format.toLowerCase()}`} />
                  </audio>
                </div>
                <p className="text-sm text-gray-500 font-medium text-center">{aud.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
