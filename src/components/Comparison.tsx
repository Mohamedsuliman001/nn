import { motion } from 'motion/react';
import { CONTENT } from '../data/content';

export default function Comparison() {
  return (
    <section className="py-24 bg-dark-bg text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6">{CONTENT.comparison.title}</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="overflow-x-auto">
          <motion.table 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full text-right border-collapse rounded-3xl overflow-hidden shadow-2xl border border-white/5"
          >
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                {CONTENT.comparison.headers.map((header) => (
                  <th key={header} className="p-6 md:p-8 text-xl font-black text-white">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CONTENT.comparison.rows.map((row, idx) => (
                <tr 
                  key={row.label} 
                  className={`border-b border-white/5 hover:bg-white/[0.04] transition-colors ${
                    idx % 2 === 0 ? 'bg-white/[0.01]' : ''
                  }`}
                >
                  <td className="p-6 md:p-8 font-black text-blue-400">{row.label}</td>
                  <td className="p-6 md:p-8 text-gray-300 leading-relaxed border-r border-white/5">{row.cyber}</td>
                  <td className="p-6 md:p-8 text-gray-300 leading-relaxed">{row.ai}</td>
                </tr>
              ))}
            </tbody>
          </motion.table>
        </div>
      </div>
    </section>
  );
}
