import { CONTENT } from '../data/content';
import { Cpu, Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="pt-24 pb-12 bg-[#0A0F1C] text-white border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-blue-600 rounded-lg text-white shadow-lg shadow-blue-600/20">
                <Cpu size={24} />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">{CONTENT.footer.title}</h2>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed mb-8">
              {CONTENT.footer.note}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all"><Linkedin size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all"><Github size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-200 mb-8 flex items-center gap-2">
              <div className="w-1 h-4 bg-blue-500 rounded-full"></div>
              عن الكلية
            </h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-blue-400 transition-colors">{CONTENT.footer.subtitle}</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">عن القسم</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">الأبحاث العلمية</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">الخدمات الطلابية</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-200 mb-8 flex items-center gap-2">
              <div className="w-1 h-4 bg-blue-500 rounded-full"></div>
              تواصل معنا
            </h4>
            <div className="space-y-4 text-gray-500 text-sm leading-relaxed">
              <p>{CONTENT.footer.contact}</p>
              <p>جامعة العرب - الدور الرابع</p>
              <p>طرابلس، ليبيا</p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 text-center text-gray-600 text-[11px] font-medium tracking-wide">
          <p>© {new Date().getFullYear()} {CONTENT.footer.description}</p>
        </div>
      </div>
    </footer>
  );
}
