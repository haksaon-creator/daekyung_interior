import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, ArrowRight } from 'lucide-react';
import { Project } from '../../types';

interface ProjectDetailModalProps {
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
  applyProjectStyleToForm: (project: Project) => void;
}

export const ProjectDetailModal = ({
  selectedProject,
  setSelectedProject,
  applyProjectStyleToForm
}: ProjectDetailModalProps) => {
  return (
    <AnimatePresence>
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="absolute inset-0 bg-brand-charcoal/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="relative w-full max-w-4xl bg-brand-surface border border-brand-border rounded-xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="relative h-64 sm:h-80 w-full shrink-0">
              <img
                src={selectedProject.imageUrl}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-surface via-brand-surface/40 to-transparent" />

              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 border border-white/10 text-white hover:text-brand-gold transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block mb-1">
                  {selectedProject.category === 'residential' ? 'Residential Design' : 'Commercial Design'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-serif">
                  {selectedProject.title}
                </h3>
                <p className="text-xs text-brand-text-muted mt-1 font-light">
                  {selectedProject.subtitle}
                </p>
              </div>
            </div>

            {/* Modal Content Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-grow text-left">
              
              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-lg bg-brand-charcoal border border-brand-border/60">
                <div>
                  <span className="text-[10px] text-brand-text-muted block uppercase tracking-wider mb-1">공간 형태</span>
                  <span className="text-xs font-bold text-white">
                    {selectedProject.category === 'residential' ? '주거 인테리어' : '상업 인테리어'}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-brand-text-muted block uppercase tracking-wider mb-1">시공 면적</span>
                  <span className="text-xs font-bold text-white">{selectedProject.area}</span>
                </div>
                <div>
                  <span className="text-[10px] text-brand-text-muted block uppercase tracking-wider mb-1">시공 위치</span>
                  <span className="text-xs font-bold text-white">{selectedProject.location}</span>
                </div>
                <div>
                  <span className="text-[10px] text-brand-text-muted block uppercase tracking-wider mb-1">완공 연도</span>
                  <span className="text-xs font-bold text-white">{selectedProject.year}년</span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-bold text-brand-gold uppercase tracking-wider">PROJECT OVERVIEW</h4>
                <p className="text-sm text-brand-text-muted leading-relaxed font-light whitespace-pre-wrap">
                  {selectedProject.description}
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-bold text-brand-gold uppercase tracking-wider">KEY FEATURES & MATERIALS</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {selectedProject.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-brand-text-muted">
                      <CheckCircle className="w-4 h-4 text-brand-gold mt-0.5 shrink-0" />
                      <span className="leading-normal">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call to action at modal bottom */}
              <div className="pt-6 border-t border-brand-border/60 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="text-center sm:text-left">
                  <h5 className="text-xs font-bold">이 프로젝트 스타일에 영감을 받으셨나요?</h5>
                  <p className="text-[11px] text-brand-text-muted mt-1 font-light">가벼운 정보가 기록된 맞춤 견적 신청 양식을 즉각 적용합니다.</p>
                </div>
                <button
                  onClick={() => applyProjectStyleToForm(selectedProject)}
                  className="w-full sm:w-auto px-6 py-3.5 bg-brand-gold hover:bg-brand-gold-light text-black font-bold text-xs tracking-wider uppercase rounded-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  이 스타일 콘셉트로 맞춤 상담 접수
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
