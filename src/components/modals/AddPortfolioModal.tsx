import { FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X } from 'lucide-react';

interface AddPortfolioModalProps {
  showAddPortfolioModal: boolean;
  setShowAddPortfolioModal: (show: boolean) => void;
  newProjTitle: string;
  setNewProjTitle: (val: string) => void;
  newProjCategory: 'residential' | 'commercial';
  setNewProjCategory: (val: 'residential' | 'commercial') => void;
  newProjSubtitle: string;
  setNewProjSubtitle: (val: string) => void;
  newProjArea: string;
  setNewProjArea: (val: string) => void;
  newProjLocation: string;
  setNewProjLocation: (val: string) => void;
  newProjYear: string;
  setNewProjYear: (val: string) => void;
  newProjFeatures: string;
  setNewProjFeatures: (val: string) => void;
  newProjDescription: string;
  setNewProjDescription: (val: string) => void;
  newProjSelectedPreset: number;
  newProjCustomUrl: string;
  PRESET_PORTFOLIO_IMAGES: Array<{ id: string; url: string; label: string }>;
  handlePresetSelect: (idx: number, url: string) => void;
  handleCustomUrlChange: (url: string) => void;
  portfolioFormError: string;
  handleAddPortfolioSubmit: (e: FormEvent) => void;
}

export const AddPortfolioModal = ({
  showAddPortfolioModal,
  setShowAddPortfolioModal,
  newProjTitle,
  setNewProjTitle,
  newProjCategory,
  setNewProjCategory,
  newProjSubtitle,
  setNewProjSubtitle,
  newProjArea,
  setNewProjArea,
  newProjLocation,
  setNewProjLocation,
  newProjYear,
  setNewProjYear,
  newProjFeatures,
  setNewProjFeatures,
  newProjDescription,
  setNewProjDescription,
  newProjSelectedPreset,
  newProjCustomUrl,
  PRESET_PORTFOLIO_IMAGES,
  handlePresetSelect,
  handleCustomUrlChange,
  portfolioFormError,
  handleAddPortfolioSubmit
}: AddPortfolioModalProps) => {
  return (
    <AnimatePresence>
      {showAddPortfolioModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddPortfolioModal(false)}
            className="absolute inset-0 bg-brand-charcoal/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="relative w-full max-w-2xl bg-brand-surface border border-brand-border rounded-xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-brand-border/60 shrink-0 flex justify-between items-center bg-brand-charcoal">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2 font-serif">
                  <Plus className="w-5 h-5 text-brand-gold" />
                  신규 포트폴리오 프로젝트 등록
                </h3>
                <p className="text-xs text-brand-text-muted mt-1 font-light">나의 실제 인테리어 시공 사례를 추가하여 포트폴리오를 구성해 보세요.</p>
              </div>
              <button
                onClick={() => setShowAddPortfolioModal(false)}
                className="p-2 rounded-full bg-brand-charcoal/80 border border-white/10 text-brand-text-muted hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form Body with scrollable container */}
            <form onSubmit={handleAddPortfolioSubmit} className="flex-grow overflow-y-auto p-6 sm:p-8 space-y-6">
              {portfolioFormError && (
                <div className="p-3.5 bg-red-950/40 border border-red-500/30 text-red-400 text-xs rounded flex items-center gap-2 font-light">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0" />
                  {portfolioFormError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
                {/* Title */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-brand-gold block">프로젝트 명 <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    placeholder="예: 반포 자이 34py 헤리티지 주택"
                    value={newProjTitle}
                    onChange={(e) => setNewProjTitle(e.target.value)}
                    className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-xs text-white placeholder-brand-text-muted/40 focus:outline-none focus:border-brand-gold/60 font-light"
                    required
                  />
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-brand-gold block">공간 분류 <span className="text-red-400">*</span></label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setNewProjCategory('residential')}
                      className={`py-3 text-xs font-semibold rounded border transition-all cursor-pointer ${
                        newProjCategory === 'residential'
                          ? 'bg-brand-gold/10 border-brand-gold text-brand-gold'
                          : 'bg-brand-charcoal border-brand-border text-brand-text-muted hover:text-white'
                      }`}
                    >
                      주거 공간
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewProjCategory('commercial')}
                      className={`py-3 text-xs font-semibold rounded border transition-all cursor-pointer ${
                        newProjCategory === 'commercial'
                          ? 'bg-brand-gold/10 border-brand-gold text-brand-gold'
                          : 'bg-brand-charcoal border-brand-border text-brand-text-muted hover:text-white'
                      }`}
                    >
                      상업 공간
                    </button>
                  </div>
                </div>

                {/* Subtitle / Concept */}
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-semibold text-brand-gold block">공간 디자인 콘셉트 <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    placeholder="예: 천연 대리석과 무늬목 마감, 미니멀리즘 우드 인테리어"
                    value={newProjSubtitle}
                    onChange={(e) => setNewProjSubtitle(e.target.value)}
                    className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-xs text-white placeholder-brand-text-muted/40 focus:outline-none focus:border-brand-gold/60 font-light"
                    required
                  />
                </div>

                {/* Area Size */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-brand-gold block">시공 면적 <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    placeholder="예: 34평 (112㎡)"
                    value={newProjArea}
                    onChange={(e) => setNewProjArea(e.target.value)}
                    className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-xs text-white placeholder-brand-text-muted/40 focus:outline-none focus:border-brand-gold/60 font-light"
                    required
                  />
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-brand-gold block">시공 위치 <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    placeholder="예: 서울 서초구"
                    value={newProjLocation}
                    onChange={(e) => setNewProjLocation(e.target.value)}
                    className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-xs text-white placeholder-brand-text-muted/40 focus:outline-none focus:border-brand-gold/60 font-light"
                    required
                  />
                </div>

                {/* Completion Year */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-brand-gold block">완공 연도</label>
                  <input
                    type="text"
                    placeholder="예: 2026"
                    value={newProjYear}
                    onChange={(e) => setNewProjYear(e.target.value)}
                    className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold/60 font-light"
                  />
                </div>

                {/* Key Features / Materials */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-brand-gold block">주요 시공 자재 및 특징 <span className="text-brand-text-muted/60 font-normal">(쉼표구분)</span></label>
                  <input
                    type="text"
                    placeholder="예: 조명 디렉팅, 프리미엄 오크 원목 마루, 친환경 도장"
                    value={newProjFeatures}
                    onChange={(e) => setNewProjFeatures(e.target.value)}
                    className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-xs text-white placeholder-brand-text-muted/40 focus:outline-none focus:border-brand-gold/60 font-light"
                  />
                </div>

                {/* Description */}
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-semibold text-brand-gold block">프로젝트 설명 (선택사항)</label>
                  <textarea
                    rows={3}
                    placeholder="해당 프로젝트 공간에 담긴 핵심 디자인 의도나 시공 비하인드 등을 자유롭게 기술해 주세요."
                    value={newProjDescription}
                    onChange={(e) => setNewProjDescription(e.target.value)}
                    className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-xs text-white placeholder-brand-text-muted/40 focus:outline-none focus:border-brand-gold/60 font-light resize-none leading-relaxed"
                  />
                </div>

                {/* Image Selection Block */}
                <div className="space-y-3 sm:col-span-2 border-t border-brand-border/40 pt-4">
                  <label className="text-xs font-semibold text-brand-gold block">프로젝트 대표 이미지 설정</label>
                  
                  {/* Preset Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5">
                    {PRESET_PORTFOLIO_IMAGES.map((preset, pIdx) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handlePresetSelect(pIdx, preset.url)}
                        className={`relative aspect-[4/3] rounded overflow-hidden border-2 transition-all cursor-pointer group ${
                          newProjSelectedPreset === pIdx
                            ? 'border-brand-gold shadow-md shadow-brand-gold/20'
                            : 'border-brand-border hover:border-white/20'
                        }`}
                      >
                        <img
                          src={preset.url}
                          alt={preset.label}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className={`absolute inset-0 flex items-center justify-center bg-black/60 transition-opacity ${
                          newProjSelectedPreset === pIdx ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'
                        }`}>
                          <span className="text-[9px] font-bold text-brand-gold">
                            {newProjSelectedPreset === pIdx ? '선택됨' : '선택'}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Custom Image URL Option */}
                  <div className="mt-3.5 space-y-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handlePresetSelect(-1, newProjCustomUrl)}
                        className={`w-4 h-4 rounded-full border flex items-center justify-center cursor-pointer ${
                          newProjSelectedPreset === -1
                            ? 'border-brand-gold text-brand-gold bg-brand-gold/10'
                            : 'border-brand-border text-transparent'
                        }`}
                      >
                        <div className="w-2 h-2 rounded-full bg-brand-gold" />
                      </button>
                      <span className="text-[11px] font-semibold text-brand-text-muted hover:text-white cursor-pointer" onClick={() => handlePresetSelect(-1, newProjCustomUrl)}>
                        외부 이미지 링크 직접 입력하기
                      </span>
                    </div>
                    
                    {newProjSelectedPreset === -1 && (
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/... 또는 기타 외부 이미지 주소를 붙여넣어 주세요."
                        value={newProjCustomUrl}
                        onChange={(e) => handleCustomUrlChange(e.target.value)}
                        className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-xs text-white placeholder-brand-text-muted/40 focus:outline-none focus:border-brand-gold/60 font-light"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Footer buttons */}
              <div className="pt-6 border-t border-brand-border/60 flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setShowAddPortfolioModal(false)}
                  className="py-3 px-5 border border-brand-border text-brand-text-muted hover:text-white text-xs font-semibold rounded transition-colors cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="py-3 px-7 bg-brand-gold hover:bg-brand-gold-light text-black text-xs font-bold uppercase tracking-wider rounded transition-all cursor-pointer shadow-lg shadow-brand-gold/15"
                >
                  포트폴리오 생성 및 등록
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
