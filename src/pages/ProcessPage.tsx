import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Layers, CheckCircle, ArrowRight } from 'lucide-react';
import { CONSTRUCTION_STEPS } from '../data';
import { ProcessIcon } from '../components/utils/ProcessIcon';

interface ProcessPageProps {
  activeProcessStep: number;
  setActiveProcessStep: (step: number) => void;
}

export const ProcessPage = ({
  activeProcessStep,
  setActiveProcessStep
}: ProcessPageProps) => {
  return (
    <div className="pt-24 pb-16">
      {/* Page Header Banner */}
      <section className="relative py-20 bg-brand-surface border-b border-brand-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4"
          >
            <Layers className="w-3.5 h-3.5" />
            6-STEP CONSTRUCTION PROCESS
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold font-serif text-white tracking-tight mb-4"
          >
            대경인테리어 <span className="text-brand-gold">시공 프로세스</span>
          </motion.h1>
          <p className="text-brand-text-muted text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            첫 만남의 상담부터 정밀 3D 랜더링, 투명 정찰 계약, 안전 기초 공사, 무이음 목공 마감, 그리고 철저한 완공 인도 및 무상 하자보수 관리까지 6단계 명품 시공 과정을 확인하세요.
          </p>
        </div>
      </section>

      {/* Main Process Interactive Stepper */}
      <section className="py-20 bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Left Stepper Selector */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                {CONSTRUCTION_STEPS.map((step, idx) => {
                  const isActive = activeProcessStep === idx;
                  return (
                    <motion.button
                      key={step.step}
                      onClick={() => setActiveProcessStep(idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 cursor-pointer relative overflow-hidden group ${
                        isActive
                          ? 'bg-brand-surface border-brand-gold/80 shadow-lg shadow-brand-gold/5'
                          : 'bg-brand-surface/40 border-brand-border/60 hover:border-brand-gold/30 hover:bg-brand-surface/70'
                      }`}
                      whileHover={{ x: 4 }}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicatorLinePage"
                          className="absolute left-0 top-0 bottom-0 w-1 bg-brand-gold"
                        />
                      )}

                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-mono font-bold text-sm shrink-0 transition-all ${
                        isActive
                          ? 'bg-brand-gold text-black'
                          : 'bg-brand-charcoal text-brand-text-muted/80 group-hover:text-brand-gold'
                      }`}>
                        {step.step}
                      </div>

                      <div className="flex-grow">
                        <div className="flex items-center gap-2">
                          <h4 className={`font-bold text-sm tracking-tight transition-colors ${
                            isActive ? 'text-brand-gold' : 'text-white/90 group-hover:text-white'
                          }`}>
                            {step.title}
                          </h4>
                          <span className="text-[9px] px-2 py-0.5 rounded-full bg-brand-charcoal/80 border border-brand-border text-brand-text-muted">
                            {step.badge}
                          </span>
                        </div>
                        <p className="text-[10px] text-brand-text-muted mt-1 uppercase tracking-widest font-mono">
                          {step.subtitle}
                        </p>
                      </div>

                      <div className={`shrink-0 transition-colors ${
                        isActive ? 'text-brand-gold' : 'text-brand-text-muted/40 group-hover:text-brand-text-muted'
                      }`}>
                        <ProcessIcon name={step.iconName} />
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="p-6 bg-brand-surface border border-brand-border rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
                <div className="text-left">
                  <h5 className="text-xs font-bold text-brand-gold uppercase tracking-wider">PROCESS DIRECT INQUIRY</h5>
                  <p className="text-xs text-white/95 mt-1 font-semibold">이 단계에 맞춰 프리미엄 상담을 예약해 보세요.</p>
                  <p className="text-[10px] text-brand-text-muted mt-0.5">상담, 설계, 실측 무료 특전 제공 중</p>
                </div>
                <Link
                  to="/contact"
                  className="px-4 py-2.5 bg-brand-gold hover:bg-brand-gold-light text-black text-xs font-bold rounded flex items-center gap-1.5 shrink-0 transition-all shadow shadow-brand-gold/10 uppercase tracking-wider"
                >
                  상담 신청하기
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Step Showcase Card */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProcessStep}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="bg-brand-surface border border-brand-border rounded-xl overflow-hidden shadow-2xl h-full flex flex-col justify-between"
                >
                  <div className="relative h-[240px] sm:h-[300px] w-full shrink-0 overflow-hidden">
                    <img
                      src={CONSTRUCTION_STEPS[activeProcessStep].image}
                      alt={CONSTRUCTION_STEPS[activeProcessStep].title}
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-surface via-brand-surface/40 to-black/40" />
                    <div className="absolute top-4 left-4 bg-brand-gold text-black font-mono font-bold text-xs px-3 py-1.5 rounded shadow">
                      STEP {CONSTRUCTION_STEPS[activeProcessStep].step}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 flex-grow space-y-6 text-left">
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block mb-1">
                        {CONSTRUCTION_STEPS[activeProcessStep].subtitle}
                      </span>
                      <h3 className="text-2xl font-bold tracking-tight text-white font-serif">
                        {CONSTRUCTION_STEPS[activeProcessStep].title}
                      </h3>
                      <p className="text-brand-text-muted text-sm mt-3 leading-relaxed font-light">
                        {CONSTRUCTION_STEPS[activeProcessStep].description}
                      </p>
                    </div>

                    <div className="space-y-3.5 pt-5 border-t border-brand-border/60">
                      <h4 className="text-xs font-semibold text-brand-gold uppercase tracking-wider flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5" />
                        주요 핵심 공정 및 체크리스트
                      </h4>
                      <ul className="space-y-3">
                        {CONSTRUCTION_STEPS[activeProcessStep].checkpoints.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-3 text-xs text-white/90 font-light leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-brand-charcoal/50 border-t border-brand-border/50 flex justify-between items-center text-[10px] text-brand-text-muted font-mono shrink-0">
                    <span>STEP GUARANTEE: DAEKYUNG CERTIFIED</span>
                    <div className="flex items-center gap-1">
                      {CONSTRUCTION_STEPS.map((_, dotIdx) => (
                        <div
                          key={dotIdx}
                          className={`w-1.5 h-1.5 rounded-full transition-all ${
                            activeProcessStep === dotIdx ? 'bg-brand-gold scale-125' : 'bg-brand-border/60'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
