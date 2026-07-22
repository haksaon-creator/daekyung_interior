import { MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ruler, MapPin, Trash2, Plus, Lock } from 'lucide-react';
import { Project } from '../../types';

interface PortfolioSectionProps {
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

export const PortfolioSection = ({
  filteredProjects,
  activeFilter,
  setActiveFilter,
  setSelectedProject,
  isAdmin,
  setShowAddPortfolioModal,
  setShowLoginModal,
  setLoginError,
  handleDeletePortfolio
}: PortfolioSectionProps) => {
  return (
    <section id="portfolio" className="bg-brand-charcoal/40 backdrop-blur-sm py-24 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-3 block">PORTFOLIO</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Signature <span className="text-brand-gold">Projects</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center w-full md:w-auto">
            {/* Premium filter segmented tab control */}
            <div className="flex p-1 bg-brand-surface rounded-md border border-brand-border self-start">
              {(['all', 'residential', 'commercial'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase rounded-sm transition-all duration-300 cursor-pointer ${
                    activeFilter === tab
                      ? 'bg-brand-gold text-black'
                      : 'text-brand-text-muted hover:text-white'
                  }`}
                >
                  {tab === 'all' && '전체 공간'}
                  {tab === 'residential' && '주거 공간'}
                  {tab === 'commercial' && '상업 공간'}
                </button>
              ))}
            </div>

            {/* Add Custom Portfolio Button - Admin Only */}
            {isAdmin ? (
              <button
                onClick={() => setShowAddPortfolioModal(true)}
                className="px-5 py-2.5 bg-brand-gold hover:bg-brand-gold-light text-black text-xs font-bold uppercase tracking-wider rounded shadow-md hover:shadow-brand-gold/15 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                포트폴리오 등록하기 (어드민)
              </button>
            ) : (
              <button
                onClick={() => {
                  setShowLoginModal(true);
                  setLoginError('포트폴리오 등록 및 관리를 진행하려면 관리자 로그인이 필요합니다.');
                }}
                className="px-5 py-2.5 bg-brand-surface hover:bg-brand-charcoal border border-brand-border text-brand-text-muted hover:text-white text-xs font-bold uppercase tracking-wider rounded transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5 text-brand-gold" />
                포트폴리오 등록하기
              </button>
            )}
          </div>
        </div>

        {/* Staggered Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                onClick={() => setSelectedProject(proj)}
                className="group bg-brand-surface border border-brand-border rounded-lg overflow-hidden cursor-pointer shadow-xl flex flex-col h-[420px] relative transition-transform duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:border-brand-gold/40"
              >
                {/* Image container with sophisticated gradient overlay */}
                <div className="relative w-full h-full overflow-hidden">
                  <img
                    src={proj.imageUrl}
                    alt={proj.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />
                  
                  {/* Hover detail reveal button */}
                  <div className="absolute top-4 right-4 bg-brand-charcoal/80 backdrop-blur-md border border-white/10 text-brand-gold text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    자세히 보기 +
                  </div>

                  {/* Trash Delete button for user custom portfolio items */}
                  {proj.id.startsWith('custom-proj-') && isAdmin && (
                    <button
                      onClick={(e) => handleDeletePortfolio(e, proj.id)}
                      className="absolute top-4 left-4 z-20 p-2.5 rounded-full bg-black/80 hover:bg-red-950 border border-red-500/30 hover:border-red-500 text-red-400 hover:text-red-300 transition-all duration-300 shadow-lg cursor-pointer"
                      title="포트폴리오 삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Portfolio Card Details */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                  <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block mb-1">
                    {proj.category === 'residential' ? 'Residential' : 'Commercial'}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 group-hover:text-brand-gold transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-brand-text-muted font-light mb-3">
                    {proj.subtitle}
                  </p>

                  <div className="flex items-center gap-4 text-[11px] text-brand-text-muted/80 border-t border-brand-border/40 pt-3">
                    <span className="flex items-center gap-1">
                      <Ruler className="w-3 h-3 text-brand-gold" />
                      {proj.area}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-gold" />
                      {proj.location}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
