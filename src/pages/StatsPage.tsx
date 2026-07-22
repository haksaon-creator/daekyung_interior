import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Award, ShieldCheck, CheckCircle2, ArrowRight, ThumbsUp, Clock, Sparkles } from 'lucide-react';

export const StatsPage = () => {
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
            <Award className="w-3.5 h-3.5" />
            BRAND TRUST & PERFORMANCE METRICS
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold font-serif text-white tracking-tight mb-4"
          >
            대경인테리어 <span className="text-brand-gold">신뢰 지표</span>
          </motion.h1>
          <p className="text-brand-text-muted text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            숫자와 결과물로 수치화된 대경인테리어의 공정 신뢰도와 품질 만족도 지표입니다. 15년간 쌓아온 무사고 시공 실적을 직접 확인해보세요.
          </p>
        </div>
      </section>

      {/* Main Stats Counter Section */}
      <section className="py-20 bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-brand-surface border border-brand-border rounded-xl p-10 space-y-4 shadow-xl"
            >
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="text-5xl font-normal text-brand-gold tracking-tight font-serif">500+</div>
              <h3 className="text-lg font-bold text-white">완료된 공간 시공 건수</h3>
              <p className="text-xs text-brand-text-muted leading-relaxed font-light">
                수도권 주거 단지 아파트/주택 380건, 고급 카페, 라운지, 병원 및 오피스 상업 공간 120건 이상의 시공을 무사고 완공하였습니다.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-brand-surface border border-brand-border rounded-xl p-10 space-y-4 shadow-xl"
            >
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center mx-auto">
                <ThumbsUp className="w-6 h-6" />
              </div>
              <div className="text-5xl font-normal text-brand-gold tracking-tight font-serif">98%</div>
              <h3 className="text-lg font-bold text-white">고객 하자 만족 평점</h3>
              <p className="text-xs text-brand-text-muted leading-relaxed font-light">
                투명한 자재 내역서 교부, 정찰제 계약, 실시간 현장 일지 작성 시스템으로 불만 제로 만족도를 기록하고 있습니다.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-brand-surface border border-brand-border rounded-xl p-10 space-y-4 shadow-xl"
            >
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center mx-auto">
                <Clock className="w-6 h-6" />
              </div>
              <div className="text-5xl font-normal text-brand-gold tracking-tight font-serif">15년</div>
              <h3 className="text-lg font-bold text-white">전공 디자이너 경력</h3>
              <p className="text-xs text-brand-text-muted leading-relaxed font-light">
                공간 디자인 전공 디자이너와 10년 이상 호흡을 맞춘 전속 목공, 타일, 설비 마스터팀이 철저한 책임을 다합니다.
              </p>
            </motion.div>

          </div>

          {/* Guarantees Grid */}
          <div className="mt-16 bg-brand-surface border border-brand-border rounded-xl p-8 sm:p-12 space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">QUALITY & WARRANTY STANDARDS</span>
              <h3 className="text-2xl font-bold font-serif text-white">대경인테리어 3대 시공 품질 보장제</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              <div className="p-6 bg-brand-charcoal rounded-lg border border-brand-border/60 space-y-3">
                <ShieldCheck className="w-6 h-6 text-brand-gold" />
                <h4 className="font-bold text-white text-sm">1. 정품 자재 100% 명시제</h4>
                <p className="text-xs text-brand-text-muted leading-relaxed font-light">
                  사용되는 모든 목재, 필름, 포세린 타일 및 수전 기기의 브랜드 모델명을 계약서 내역에 정밀 표기합니다.
                </p>
              </div>

              <div className="p-6 bg-brand-charcoal rounded-lg border border-brand-border/60 space-y-3">
                <Sparkles className="w-6 h-6 text-brand-gold" />
                <h4 className="font-bold text-white text-sm">2. 50가지 오차 점검 리포트</h4>
                <p className="text-xs text-brand-text-muted leading-relaxed font-light">
                  완공 전 수평 레이저, 단열 열화상 측정 및 전기 수전 모니터링 50개 항목을 종합 점검 후 인도합니다.
                </p>
              </div>

              <div className="p-6 bg-brand-charcoal rounded-lg border border-brand-border/60 space-y-3">
                <Award className="w-6 h-6 text-brand-gold" />
                <h4 className="font-bold text-white text-sm">3. 무상 하자 보수 이행증 발급</h4>
                <p className="text-xs text-brand-text-muted leading-relaxed font-light">
                  입주 후 발생하는 마감 및 단열/배관 이상 시 즉시 출동 정비하는 이행 보증서를 정식 교부합니다.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-brand-text-muted text-center sm:text-left font-light">
                투명함과 기술력으로 증명하는 대경인테리어와 인테리어 상담을 시작하세요.
              </p>
              <Link
                to="/contact"
                className="px-6 py-3 bg-brand-gold hover:bg-brand-gold-light text-black font-bold text-xs tracking-wider uppercase rounded flex items-center gap-2"
              >
                무료 상담 예약하기
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
