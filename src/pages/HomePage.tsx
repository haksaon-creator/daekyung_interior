import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Compass, Calculator, Layers, Award, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { HomeSection } from '../components/sections/HomeSection';
import { PROJECTS } from '../data';
import { Project } from '../types';

interface HomePageProps {
  setSelectedProject: (project: Project | null) => void;
}

export const HomePage = ({ setSelectedProject }: HomePageProps) => {
  const featuredProjects = PROJECTS.slice(0, 3);

  const pagesCards = [
    {
      title: 'Why Us (브랜드 철학)',
      path: '/why-us',
      icon: Compass,
      description: '15년 전공 경력 디자이너와 현장 베테랑 기술진의 타협 없는 마감 철학',
      badge: 'PHILOSOPHY'
    },
    {
      title: 'Signature Projects',
      path: '/portfolio',
      icon: ShieldCheck,
      description: '하이엔드 주거부터 프리미엄 상업 라운지까지 엄선된 시공 포트폴리오',
      badge: 'PORTFOLIO'
    },
    {
      title: '실시간 스마트 견적기',
      path: '/calculator',
      icon: Calculator,
      description: '공간 유형, 평수, 콘셉트, 마감 자재 등급별 투명한 예산 범위 자가 산출',
      badge: 'ESTIMATOR'
    },
    {
      title: '6단계 시공 프로세스',
      path: '/process',
      icon: Layers,
      description: '사전 상담, 3D 랜더링, 정찰제 계약부터 무상 하자보수 관리까지',
      badge: 'PROCESS'
    },
    {
      title: '신뢰 지표 & 품질 보증',
      path: '/stats',
      icon: Award,
      description: '500+ 완공 실적, 고객 만족도 98%, 하자 zero 정찰제 시공 약속',
      badge: 'METRICS'
    }
  ];

  return (
    <div>
      {/* Hero Banner */}
      <HomeSection />

      {/* Navigation Overview Section */}
      <section className="py-24 bg-brand-charcoal/40 border-t border-brand-border relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block mb-2">
              SEAMLESS NAVIGATION
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-serif text-white">
              대경인테리어 <span className="text-brand-gold font-serif">주요 메뉴 안내</span>
            </h2>
            <p className="text-brand-text-muted text-sm mt-3 font-light leading-relaxed">
              독립된 페이지를 탐색하시며 대경인테리어만의 차별화된 디자인과 투명한 시스템을 경험해 보세요.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pagesCards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <motion.div
                  key={card.path}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                >
                  <Link
                    to={card.path}
                    className="group bg-brand-surface border border-brand-border hover:border-brand-gold/60 rounded-xl p-7 block transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-brand-gold/5 h-full flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-6">
                        <div className="w-12 h-12 rounded-lg bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-black transition-colors">
                          <IconComp className="w-6 h-6" />
                        </div>
                        <span className="text-[9px] font-mono font-bold tracking-widest text-brand-gold bg-brand-gold/10 border border-brand-gold/20 px-2.5 py-1 rounded uppercase">
                          {card.badge}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white group-hover:text-brand-gold transition-colors font-serif mb-2">
                        {card.title}
                      </h3>
                      <p className="text-xs text-brand-text-muted leading-relaxed font-light">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-brand-border/40 flex items-center justify-between text-xs font-semibold text-brand-gold group-hover:translate-x-1 transition-transform">
                      <span>자세히 보기</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}

            {/* Quick Contact Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <Link
                to="/contact"
                className="group bg-gradient-to-br from-brand-gold/15 via-brand-surface to-brand-surface border border-brand-gold/40 hover:border-brand-gold rounded-xl p-7 block transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-brand-gold/10 h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-12 h-12 rounded-lg bg-brand-gold text-black flex items-center justify-center font-bold">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <span className="text-[9px] font-mono font-bold tracking-widest text-black bg-brand-gold px-2.5 py-1 rounded uppercase">
                      DIRECT CONSULT
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-brand-gold font-serif mb-2">
                    1:1 맞춤 무료 상담 신청
                  </h3>
                  <p className="text-xs text-brand-text-muted leading-relaxed font-light">
                    공간 현장 실측부터 도면 구성, 투명 가견적까지 무료 사전 컨설팅을 즉시 예약하세요.
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-brand-gold/20 flex items-center justify-between text-xs font-bold text-black bg-brand-gold py-2.5 px-4 rounded transition-all group-hover:bg-brand-gold-light">
                  <span>상담 신청서 작성하기</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects Highlights */}
      <section className="py-24 bg-brand-surface/30 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block mb-2">
                FEATURED WORKS
              </span>
              <h2 className="text-3xl font-bold font-serif text-white">
                대표 <span className="text-brand-gold">시공 포트폴리오</span>
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="px-5 py-2.5 bg-brand-charcoal border border-brand-border text-brand-gold hover:bg-brand-gold hover:text-black text-xs font-bold rounded tracking-wider uppercase transition-all flex items-center gap-2"
            >
              전체 포트폴리오 갤러리 보기
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className="group bg-brand-surface border border-brand-border rounded-xl overflow-hidden cursor-pointer hover:border-brand-gold/60 transition-all duration-300 shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={proj.imageUrl}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1 rounded text-[10px] font-bold text-brand-gold uppercase tracking-wider">
                    {proj.category === 'residential' ? '주거 공간' : '상업 공간'}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white group-hover:text-brand-gold transition-colors font-serif mb-1">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-brand-text-muted mb-4 font-light">
                    {proj.subtitle}
                  </p>
                  <div className="flex justify-between items-center text-[11px] text-brand-text-muted/80 pt-4 border-t border-brand-border/40 font-mono">
                    <span>{proj.area}</span>
                    <span>{proj.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Trust Summary Banner */}
      <section className="py-20 bg-brand-charcoal border-t border-brand-border relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-xs font-semibold uppercase tracking-wider mb-6">
            <CheckCircle2 className="w-4 h-4" />
            No Extra Charges Guaranteed
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white max-w-3xl mx-auto leading-tight mb-6">
            투명한 정찰제, 15년 기술력의<br />
            <span className="text-brand-gold">대경인테리어와 시작하세요</span>
          </h2>
          <p className="text-brand-text-muted text-sm max-w-xl mx-auto mb-10 font-light leading-relaxed">
            공사 도중 불필요한 추가금을 유도하지 않으며, 체계적인 시공 공정표에 따라 완벽한 하자 제로 마감을 선사합니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/calculator"
              className="w-full sm:w-auto px-8 py-4 bg-brand-gold hover:bg-brand-gold-light text-black font-bold text-xs tracking-wider uppercase rounded shadow-lg shadow-brand-gold/20 flex items-center justify-center gap-2"
            >
              <Calculator className="w-4 h-4" />
              실시간 예산 견적 계산해보기
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-brand-surface border border-brand-border hover:border-brand-gold text-white font-bold text-xs tracking-wider uppercase rounded flex items-center justify-center gap-2"
            >
              무료 방문 실측 신청하기
              <ArrowRight className="w-4 h-4 text-brand-gold" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
