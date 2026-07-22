import { motion } from 'motion/react';
import { Home, Building, Calculator, ArrowRight, Info, CheckCircle2 } from 'lucide-react';
import { ESTIMATE_RULES } from '../data';
import { useNavigate } from 'react-router-dom';

interface CalculatorPageProps {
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
}

export const CalculatorPage = ({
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
  applyEstimateToForm
}: CalculatorPageProps) => {
  const navigate = useNavigate();

  const handleApplyAndNavigate = () => {
    applyEstimateToForm();
    navigate('/contact');
  };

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
            <Calculator className="w-3.5 h-3.5" />
            DYNAMIC SMART ESTIMATOR
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold font-serif text-white tracking-tight mb-4"
          >
            실시간 <span className="text-brand-gold">스마트 견적기</span>
          </motion.h1>
          <p className="text-brand-text-muted text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            방문 실측 전에 대략적인 예산 기준을 투명하게 계산해보세요. 공간 형태, 평형 크기, 그리고 마감 마스터 콘셉트와 자재 등급을 반영하여 실시간으로 도출합니다.
          </p>
        </div>
      </section>

      {/* Main Estimator Section */}
      <section className="py-20 bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Explanatory side */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block">CALCULATION LOGIC</span>
              <h2 className="text-3xl font-bold font-serif text-white leading-snug">
                정직하고 신뢰할 수 있는<br />
                <span className="text-brand-gold">투명 견적 산출 시스템</span>
              </h2>
              <p className="text-brand-text-muted text-sm leading-relaxed font-light">
                대경인테리어는 공사 도중 불분명한 이유로 추가금을 부과하는 관행을 근절합니다. 표준 평당 시공비 기준에 선택된 세부 디자인 콘셉트와 자재 등급을 투명하게 합산합니다.
              </p>

              <div className="space-y-4 pt-6 border-t border-brand-border/60">
                <div className="flex gap-3 items-start">
                  <div className="w-6 h-6 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</div>
                  <div>
                    <h4 className="text-sm font-bold text-white">기본 시공 단가 적용</h4>
                    <p className="text-xs text-brand-text-muted leading-relaxed font-light mt-0.5">
                      주거 공간은 평당 기본 180만원, 상업 공간은 평당 기본 150만원을 합리적인 기본 단가 기준으로 설정합니다.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="w-6 h-6 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</div>
                  <div>
                    <h4 className="text-sm font-bold text-white">디자인 콘셉트 가산율</h4>
                    <p className="text-xs text-brand-text-muted leading-relaxed font-light mt-0.5">
                      모던 하이엔드, 웜 우디, 빈티지 월넛, 의료 시설 안심 규격 등 희망하시는 인테리어 스타일에 맞춰 가중율이 적용됩니다.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="w-6 h-6 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">3</div>
                  <div>
                    <h4 className="text-sm font-bold text-white">마감 자재 등급 세분화</h4>
                    <p className="text-xs text-brand-text-muted leading-relaxed font-light mt-0.5">
                      실속형 친환경 자재부터 수입 훈증 목재, 이태리 포세린 타일, 프리미엄 원목마루까지 자재 품질별 정찰 단가를 반영합니다.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 bg-brand-surface border border-brand-border rounded-lg text-xs text-brand-text-muted space-y-2">
                <div className="flex items-center gap-1.5 text-brand-gold font-bold">
                  <Info className="w-4 h-4" />
                  실측 시 추가 조정 요소
                </div>
                <p className="leading-relaxed font-light">
                  * 실제 현장 방문 실측 시 확장 공사 여부, 시스템 에어컨 및 빌트인 가구 추가, 철거 난이도 및 층수에 따른 엘리베이터 보양 조건 등에 따라 미세 조율이 진행됩니다.
                </p>
              </div>
            </div>

            {/* Interactive Calculator Widget */}
            <div className="lg:col-span-7 bg-brand-surface border border-brand-border rounded-xl p-8 shadow-2xl relative">
              <div className="space-y-6">
                
                {/* 1. Space Type toggle */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted block mb-3">1. 공간 유형 선택</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setEstSpaceType('residential')}
                      className={`py-3.5 px-4 rounded border flex items-center justify-center gap-2.5 text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer ${
                        estSpaceType === 'residential'
                          ? 'bg-brand-gold/10 border-brand-gold text-brand-gold'
                          : 'border-brand-border bg-brand-charcoal text-brand-text-muted hover:text-white'
                      }`}
                    >
                      <Home className="w-4 h-4" />
                      주거 공간 (아파트/빌라)
                    </button>
                    <button
                      onClick={() => setEstSpaceType('commercial')}
                      className={`py-3.5 px-4 rounded border flex items-center justify-center gap-2.5 text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer ${
                        estSpaceType === 'commercial'
                          ? 'bg-brand-gold/10 border-brand-gold text-brand-gold'
                          : 'border-brand-border bg-brand-charcoal text-brand-text-muted hover:text-white'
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
                    <span className="text-sm font-bold text-brand-gold bg-brand-gold/10 px-3 py-1 rounded">
                      {estSize}평 <span className="text-[10px] text-brand-text-muted/80 ml-1">({Math.round(estSize * 3.3057)}㎡)</span>
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="150"
                    value={estSize}
                    onChange={(e) => setEstSize(Number(e.target.value))}
                    className="w-full accent-brand-gold bg-brand-charcoal h-2 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-brand-text-muted mt-2">
                    <span>10평</span>
                    <span>50평</span>
                    <span>100평</span>
                    <span>150평</span>
                  </div>
                </div>

                {/* 3. Dropdowns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted block mb-2">3. 디자인 분위기 콘셉트</label>
                    <select
                      value={estStyle}
                      onChange={(e) => setEstStyle(e.target.value)}
                      className="w-full bg-brand-charcoal border border-brand-border rounded px-3 py-3 text-sm text-white focus:outline-none focus:border-brand-gold cursor-pointer"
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
                      className="w-full bg-brand-charcoal border border-brand-border rounded px-3 py-3 text-sm text-white focus:outline-none focus:border-brand-gold cursor-pointer"
                    >
                      {ESTIMATE_RULES[estSpaceType].materials.map(m => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Calculation Result */}
                <div className="bg-brand-charcoal border border-brand-gold/30 rounded-xl p-6 text-center space-y-2 mt-8">
                  <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block">
                    ESTIMATED BUDGET RANGE
                  </span>
                  <div className="text-2xl sm:text-4xl font-bold text-brand-gold tracking-tight font-serif">
                    {formatPrice(calculatedRange.min)} ~ {formatPrice(calculatedRange.max)}
                  </div>
                  <p className="text-[11px] text-brand-text-muted/80 font-light max-w-md mx-auto pt-1">
                    산정된 금액은 부가세 별도 기본 가견적이며, 하단의 버튼을 누르면 이 조건 그대로 상담 신청 페이지로 연결됩니다.
                  </p>
                </div>

                <button
                  onClick={handleApplyAndNavigate}
                  className="w-full py-4 bg-brand-gold hover:bg-brand-gold-light text-black font-bold text-xs tracking-wider uppercase rounded shadow-lg shadow-brand-gold/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  이 가견적 데이터로 1:1 상담 예약하기
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
