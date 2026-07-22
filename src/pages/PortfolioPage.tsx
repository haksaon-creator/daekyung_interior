import { MouseEvent } from 'react';
import { motion } from 'motion/react';
import { PortfolioSection } from '../components/sections/PortfolioSection';
import { Project } from '../types';

interface PortfolioPageProps {
  filteredProjects: Project[];
  activeFilter: 'all' | 'residential' | 'commercial';
  setActiveFilter: (filter: 'all' | 'residential' | 'commercial') => void;
  setSelectedProject: (project: Project) => void;
  isAdmin: boolean;
  setShowAddPortfolioModal: (show: boolean) => void;
  setShowLoginModal: (show: boolean) => void;
  setLoginError: (err: string) => void;
  handleDeletePortfolio: (e: MouseEvent, id: string) => void;
}

export const PortfolioPage = (props: PortfolioPageProps) => {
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
            SIGNATURE WORKS & PORTFOLIO
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold font-serif text-white tracking-tight mb-4"
          >
            대경인테리어 <span className="text-brand-gold">시공 포트폴리오</span>
          </motion.h1>
          <p className="text-brand-text-muted text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            고객님의 라이프스타일과 공간의 본질을 정교하게 결합한 주거 및 상업 공간 시공 프로젝트 갤러리를 감상해보세요.
          </p>
        </div>
      </section>

      {/* Main Portfolio Section */}
      <PortfolioSection {...props} />
    </div>
  );
};
