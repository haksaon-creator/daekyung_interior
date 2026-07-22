import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, ShieldCheck, Award, HeartHandshake, CheckCircle } from 'lucide-react';
import { AboutSection } from '../components/sections/AboutSection';

export const WhyUsPage = () => {
  return (
    <div className="pt-24 pb-16">
      {/* Page Header Banner */}
      <section className="relative py-20 bg-brand-surface border-b border-brand-border overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4"
          >
            <Compass className="w-3.5 h-3.5" />
            BRAND PHILOSOPHY & VALUES
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold font-serif text-white tracking-tight mb-4"
          >
            대경인테리어 <span className="text-brand-gold">Why Us</span>
          </motion.h1>
          <p className="text-brand-text-muted text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            공간은 단순한 물리적 구조가 아닌, 당신의 일상과 삶의 이야기가 머무는 고유한 가치입니다. 대경인테리어의 타협 없는 디자인 철학과 베테랑 기술력을 확인해보세요.
          </p>
        </div>
      </section>

      {/* Main About Section */}
      <AboutSection />

      {/* Extended Craftsmanship & Guarantees */}
      <section className="py-20 bg-brand-charcoal border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block mb-2">
              OUR 4 CORE COMMITMENTS
            </span>
            <h2 className="text-3xl font-bold font-serif text-white">
              대경인테리어가 고객님께 드리는 <span className="text-brand-gold">4가지 핵심 약속</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-brand-surface border border-brand-border rounded-xl p-6 space-y-4">
              <div className="w-10 h-10 rounded bg-brand-gold/10 text-brand-gold flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-serif">100% 정찰제 견적</h3>
              <p className="text-xs text-brand-text-muted leading-relaxed font-light">
                공사 도중 자재 변명으로 부당한 추가금을 요구하지 않는 명확한 공정별 내역 공개 시스템을 운영합니다.
              </p>
            </div>

            <div className="bg-brand-surface border border-brand-border rounded-xl p-6 space-y-4">
              <div className="w-10 h-10 rounded bg-brand-gold/10 text-brand-gold flex items-center justify-center font-bold">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-serif">15년 베테랑 전담반</h3>
              <p className="text-xs text-brand-text-muted leading-relaxed font-light">
                외주 하청 없이 검증된 대경 전속 마스터 목수 및 타일/설비 기술진이 직접 현장 시공을 책임집니다.
              </p>
            </div>

            <div className="bg-brand-surface border border-brand-border rounded-xl p-6 space-y-4">
              <div className="w-10 h-10 rounded bg-brand-gold/10 text-brand-gold flex items-center justify-center font-bold">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-serif">일일 현장 리포팅</h3>
              <p className="text-xs text-brand-text-muted leading-relaxed font-light">
                바쁜 고객님을 위해 매일 진행되는 기초 공정부터 정밀 마감 사진을 실시간 메신저로 투명하게 전송합니다.
              </p>
            </div>

            <div className="bg-brand-surface border border-brand-border rounded-xl p-6 space-y-4">
              <div className="w-10 h-10 rounded bg-brand-gold/10 text-brand-gold flex items-center justify-center font-bold">
                <CheckCircle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-serif">품질 무상 보증서</h3>
              <p className="text-xs text-brand-text-muted leading-relaxed font-light">
                완공 인도 시 공식 품질 인증 및 무상 하자보수 보증서를 발급하여 입주 후에도 안심할 수 있습니다.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-gold hover:bg-brand-gold-light text-black font-bold text-xs tracking-wider uppercase rounded shadow-lg shadow-brand-gold/20"
            >
              대경인테리어 1:1 맞춤 컨설팅 신청
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
