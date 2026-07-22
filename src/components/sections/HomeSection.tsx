import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { HERO_BACKGROUND } from '../../data';

export const HomeSection = () => {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
      {/* Editorial Background Image with luxurious linear and radial shadows */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BACKGROUND}
          alt="대경인테리어 프리미엄 공간 디자인"
          className="w-full h-full object-cover object-center scale-[1.02]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/40 to-brand-charcoal/70" />
        <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 30%, rgba(18,18,18,0.85) 100%)" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Top category label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center gap-2 mb-6"
        >
          <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
          <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase font-sans">
            Premium Space Design
          </span>
          <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-light mb-8 tracking-tight leading-[1.1] font-serif text-white"
        >
          공간의 가치를<br />
          새롭게 <em className="text-brand-gold italic font-bold">조명하다</em>
          <div className="text-lg sm:text-xl font-sans font-semibold text-brand-gold tracking-[0.25em] uppercase mt-6">
            대경인테리어
          </div>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-base sm:text-lg text-brand-text-muted mb-12 max-w-lg font-light leading-relaxed"
        >
          15년 경력의 전문 시공팀과 감각적인 디자이너가 만나 당신의 일상과 비즈니스에 품격을 더하는 최고의 인테리어 솔루션을 제공합니다.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md"
        >
          <Link
            to="/contact"
            className="w-full sm:w-auto px-8 py-4 bg-brand-gold hover:bg-brand-gold-light text-black font-bold rounded-sm tracking-wider shadow-lg hover:shadow-brand-gold/20 hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            컨설팅 상담 신청
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/portfolio"
            className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/5 text-white font-medium rounded-sm tracking-wider border border-white/20 hover:border-brand-gold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            프로젝트 포트폴리오
          </Link>
        </motion.div>
      </div>

      {/* Floating Mouse Animated Chevron */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-[9px] tracking-widest text-brand-text-muted uppercase">Explore Pages</span>
        <Link
          to="/why-us"
          className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-colors cursor-pointer"
        >
          <ChevronDown className="w-4 h-4 text-brand-gold" />
        </Link>
      </div>
    </section>
  );
};
