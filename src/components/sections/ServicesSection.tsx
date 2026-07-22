import { motion, AnimatePresence } from 'motion/react';
import { Home, Building, Calculator, CheckCircle, ArrowRight } from 'lucide-react';
import { ESTIMATE_RULES, CONSTRUCTION_STEPS } from '../../data';
import { ProcessIcon } from '../utils/ProcessIcon';

interface ServicesSectionProps {
  // Estimator props
  estSpaceType: 'residential' | 'commercial';
  setEstSpaceType: (type: 'residential' | 'commercial') => void;
  estSize: number;
  setEstSize: (size: number) => void;
  estStyle: string;
  setEstStyle: (style: string) => void;
  estMaterial: string;
  setEstMaterial: (material: string) => void;
  calculatedRange: { min: number; max: number };
  formatPrice: (val: number) => string;
  applyEstimateToForm: () => void;
  
  // Process props
  activeProcessStep: number;
  setActiveProcessStep: (step: number) => void;
  scrollToSection: (id: string) => void;
}

export const ServicesSection = ({
  estSpaceType,
  setEstSpaceType,
  estSize,
  setEstSize,
  estStyle,
  setEstStyle,
  estMaterial,
  setEstMaterial,
  calculatedRange,
  formatPrice,
  applyEstimateToForm,
  activeProcessStep,
  setActiveProcessStep,
  scrollToSection
}: ServicesSectionProps) => {
  return (
    <>
      {/* Interactive Estimator / Interior Calculator */}
      <section id="calculator" className="bg-brand-surface/40 backdrop-blur-sm py-24 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Explanatory text side */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block">DYNAMIC PLANNING</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                스마트 <span className="text-brand-gold">견적 예측기</span>
              </h2>
              <p className="text-brand-text-muted text-sm leading-relaxed font-light">
                방문 실측 전에 대략적인 예산 기준을 미리 계산해보세요. 공간 형태, 평형 크기, 그리고 마감 마스터 콘셉트와 사용 자재 등급을 반영하여 정직하고 체계적인 예산 범위를 실시간으로 도출합니다.
              </p>
              <div className="space-y-4 pt-4 border-t border-brand-border/60">
                <div className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">1</div>
                  <p className="text-xs text-brand-text-muted leading-snug">
                    <strong className="text-white">평당 기본 시공비 산출:</strong> 주거(평당 180만원), 상업(평당 150만원)을 기본으로 합니다.
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">2</div>
                  <p className="text-xs text-brand-text-muted leading-snug">
                    <strong className="text-white">콘셉트 마감 가산:</strong> 세부 무드 연출 기법에 따라 0%에서 25% 가중율이 적용됩니다.
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">3</div>
                  <p className="text-xs text-brand-text-muted leading-snug">
                    <strong className="text-white">정직한 견적 적용:</strong> 산정된 가견적은 터치 한 번으로 공식 상담 양식에 자동 첨부할 수 있습니다.
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive widget side */}
            <div className="lg:col-span-7 bg-brand-charcoal/50 backdrop-blur-sm border border-brand-border rounded-xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-3xl rounded-full" />
              
              <div className="space-y-6">
                
                {/* 1. Space Type toggle */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted block mb-3">1. 공간 유형 선택</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setEstSpaceType('residential')}
                      className={`py-3 px-4 rounded border flex items-center justify-center gap-2.5 text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer ${
                        estSpaceType === 'residential'
                          ? 'bg-brand-gold/10 border-brand-gold text-brand-gold'
                          : 'border-brand-border bg-brand-surface text-brand-text-muted hover:text-white'
                      }`}
                    >
                      <Home className="w-4 h-4" />
                      주거 공간 (아파트/빌라)
                    </button>
                    <button
                      onClick={() => setEstSpaceType('commercial')}
                      className={`py-3 px-4 rounded border flex items-center justify-center gap-2.5 text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer ${
                        estSpaceType === 'commercial'
                          ? 'bg-brand-gold/10 border-brand-gold text-brand-gold'
                          : 'border-brand-border bg-brand-surface text-brand-text-muted hover:text-white'
                      }`}
                    >
                      <Building className="w-4 h-4" />
                      상업 공간 (카페/오피스)
                    </button>
                  </div>
                </div>

                {/* 2. Slider for pyung */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted">2. 예상 시공 면적</label>
                    <span className="text-sm font-bold text-brand-gold bg-brand-gold/10 px-2.5 py-1 rounded">
                      {estSize}평 <span className="text-[10px] text-brand-text-muted/80 ml-1">({Math.round(estSize * 3.3057)}㎡)</span>
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="150"
                    value={estSize}
                    onChange={(e) => setEstSize(Number(e.target.value))}
                    className="w-full accent-brand-gold bg-brand-surface h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-brand-text-muted mt-2">
                    <span>10평 (33㎡)</span>
                    <span>50평 (165㎡)</span>
                    <span>100평 (330㎡)</span>
                    <span>150평 (495㎡)</span>
                  </div>
                </div>

                {/* 3. Dropdowns or radio cards for styles & materials */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted block mb-2">3. 인테리어 분위기 콘셉트</label>
                    <select
                      value={estStyle}
                      onChange={(e) => setEstStyle(e.target.value)}
                      className="w-full bg-brand-surface border border-brand-border rounded px-3 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
                    >
                      {ESTIMATE_RULES[estSpaceType].styles.map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted block mb-2">4. 시공 자재 마감 등급</label>
                    <select
                      value={estMaterial}
                      onChange={(e) => setEstMaterial(e.target.value)}
                      className="w-full bg-brand-surface border border-brand-border rounded px-3 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
                    >
                      {ESTIMATE_RULES[estSpaceType].materials.map(m => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Result Block with rich styling */}
                <div className="bg-brand-surface border border-brand-border rounded-lg p-5 mt-6 text-center">
                  <span className="text-[10px] font-bold tracking-widest text-brand-text-muted uppercase block mb-1">
                    ESTIMATED RANGE
                  </span>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-brand-gold tracking-tight mb-2">
                    {formatPrice(calculatedRange.min)} ~ {formatPrice(calculatedRange.max)}
                  </div>
                  <p className="text-[10px] text-brand-text-muted/80 leading-normal max-w-sm mx-auto">
                    * 위 금액은 마감 사양에 따른 가견적으로 정밀 실측, 가구 빌트인 세부 기기 및 철거 공사 조건에 따라 소폭 조율될 수 있습니다. (부가세 별도)
                  </p>
                </div>

                <button
                  onClick={applyEstimateToForm}
                  className="w-full py-4 bg-brand-gold hover:bg-brand-gold-light text-black font-bold rounded text-xs tracking-wider uppercase transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calculator className="w-4 h-4" />
                  이 가견적서로 직접 상담 신청하기
                </button>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Premium Construction Process Section */}
      <section id="process" className="bg-brand-charcoal/30 backdrop-blur-sm py-24 border-t border-brand-border relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/5 blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-bold tracking-[0.25em] text-brand-gold uppercase block mb-3">
              PREMIUM PROCESS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-serif mb-4">
              신뢰를 짓는 <span className="text-brand-gold font-serif">시공 프로세스</span>
            </h2>
            <p className="text-brand-text-muted text-sm font-light leading-relaxed">
              첫 만남의 설렘부터 완벽한 인도와 철저한 사후 보증까지, 대경인테리어의 투명하고 체계적인 6단계 명품 시공 과정을 한눈에 확인해 보세요.
            </p>
          </div>

          {/* Stepper Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Left: Step Stepper Navigation (col-span-5) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4 text-left">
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
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    >
                      {/* Active indicator line */}
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicatorLine"
                          className="absolute left-0 top-0 bottom-0 w-1 bg-brand-gold"
                        />
                      )}

                      {/* Step Number with visual glow */}
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-mono font-bold text-sm shrink-0 transition-all ${
                        isActive
                          ? 'bg-brand-gold text-black'
                          : 'bg-brand-charcoal text-brand-text-muted/80 group-hover:text-brand-gold'
                      }`}>
                        {step.step}
                      </div>

                      {/* Step Title & Brief Subtitle */}
                      <div className="flex-grow">
                        <div className="flex items-center gap-2">
                          <h4 className={`font-bold text-sm tracking-tight transition-colors ${
                            isActive ? 'text-brand-gold' : 'text-white/90 group-hover:text-white'
                          }`}>
                            {step.title}
                          </h4>
                          <span className="text-[9px] px-2 py-0.5 rounded-full bg-brand-charcoal/80 border border-brand-border text-brand-text-muted text-center leading-none">
                            {step.badge}
                          </span>
                        </div>
                        <p className="text-[10px] text-brand-text-muted mt-1 uppercase tracking-widest font-mono">
                          {step.subtitle}
                        </p>
                      </div>

                      {/* Icon */}
                      <div className={`shrink-0 transition-colors ${
                        isActive ? 'text-brand-gold' : 'text-brand-text-muted/40 group-hover:text-brand-text-muted'
                      }`}>
                        <ProcessIcon name={step.iconName} />
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Instant action button in stepper to request consulting directly */}
              <div className="p-6 bg-brand-surface border border-brand-border rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 relative overflow-hidden">
                <div className="absolute right-0 bottom-0 w-24 h-24 bg-brand-gold/5 blur-2xl pointer-events-none" />
                <div className="text-left">
                  <h5 className="text-xs font-bold text-brand-gold uppercase tracking-wider">PROCESS DIRECT INQUIRY</h5>
                  <p className="text-xs text-white/95 mt-1 font-semibold">이 단계에 맞춰 프리미엄 상담을 예약해 보세요.</p>
                  <p className="text-[10px] text-brand-text-muted mt-0.5">상담, 설계, 실측 무료 특전 제공 중</p>
                </div>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-4 py-2.5 bg-brand-gold hover:bg-brand-gold-light text-black text-xs font-bold rounded flex items-center gap-1.5 shrink-0 transition-all shadow shadow-brand-gold/10 cursor-pointer uppercase tracking-wider"
                >
                  상담 신청하기
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right: Detailed Content Showcase (col-span-7) */}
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
                  {/* Step Image */}
                  <div className="relative h-[220px] sm:h-[280px] w-full shrink-0 overflow-hidden">
                    <img
                      src={CONSTRUCTION_STEPS[activeProcessStep].image}
                      alt={CONSTRUCTION_STEPS[activeProcessStep].title}
                      className="w-full h-full object-cover object-center transition-transform duration-1000 scale-100 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-surface via-brand-surface/40 to-black/40" />
                    <div className="absolute top-4 left-4 bg-brand-gold text-black font-mono font-bold text-xs px-3 py-1.5 rounded shadow">
                      STEP {CONSTRUCTION_STEPS[activeProcessStep].step}
                    </div>
                  </div>

                  {/* Step Description */}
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

                    {/* Step Checkpoints */}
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

                  {/* Interactive Status Indicator bar */}
                  <div className="px-6 py-4 bg-brand-charcoal/50 border-t border-brand-border/50 flex justify-between items-center text-[10px] text-brand-text-muted font-mono shrink-0">
                    <span>STATUS: ACTIVE DISCOVERY</span>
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

      {/* Trust Factors / Stats Section */}
      <section id="stats" className="bg-brand-charcoal/30 backdrop-blur-sm py-24 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-brand-surface/60 backdrop-blur-sm border border-brand-border rounded-xl p-10 lg:p-14 shadow-2xl relative overflow-hidden">
            
            {/* Background design accents */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-brand-gold/5 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-brand-gold/5 blur-3xl" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative z-10 divider-x divide-brand-border">
              
              <div className="space-y-4">
                <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block">COMPLETED WORKS</span>
                <div className="text-5xl sm:text-6xl font-normal text-brand-gold tracking-tight font-serif">500+</div>
                <h4 className="text-base font-semibold">완료된 프로젝트 건수</h4>
                <p className="text-xs text-brand-text-muted max-w-xs mx-auto leading-relaxed font-light">
                  지난 15년간 수도권 하이엔드 단지 주거 공간 및 프리미엄 카페, 오피스 인테리어 500건 이상을 안전 무사고 시공 완료했습니다.
                </p>
              </div>

              <div className="space-y-4 border-y md:border-y-0 md:border-x border-brand-border/60 py-8 md:py-0">
                <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block">CLIENT SATISFACTION</span>
                <div className="text-5xl sm:text-6xl font-normal text-brand-gold tracking-tight font-serif">98%</div>
                <h4 className="text-base font-semibold">하자 불만 제로 고객 만족도</h4>
                <p className="text-xs text-brand-text-muted max-w-xs mx-auto leading-relaxed font-light">
                  정찰제 시공을 근본으로 자재 속임 제로, 실시간 시공 일지 공유를 통해 평점 높은 만족도와 강력한 지인 추천율을 증명합니다.
                </p>
              </div>

              <div className="space-y-4">
                <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block">PROFESSIONAL YEARS</span>
                <div className="text-5xl sm:text-6xl font-normal text-brand-gold tracking-tight font-serif">15년</div>
                <h4 className="text-base font-semibold">전공 경력 인테리어 베테랑</h4>
                <p className="text-xs text-brand-text-muted max-w-xs mx-auto leading-relaxed font-light">
                  대표 디자이너를 필두로 현장 각 공정별 숙련 기술진과의 장기 파트너십 구축을 통해 완성도 높은 하자보수 책임을 자부합니다.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
};
