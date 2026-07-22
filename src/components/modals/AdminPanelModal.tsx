import { MouseEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, X, FileText, Image as ImageIcon, Key, CheckCircle, Trash2, Plus } from 'lucide-react';
import { Project, ConsultationRequest } from '../../types';

interface AdminPanelModalProps {
  showAdminModal: boolean;
  setShowAdminModal: (show: boolean) => void;
  adminActiveTab: 'consultations' | 'portfolios' | 'password';
  setAdminActiveTab: (tab: 'consultations' | 'portfolios' | 'password') => void;
  consultations: ConsultationRequest[];
  customProjects: Project[];
  setShowAddPortfolioModal: (show: boolean) => void;
  handleDeletePortfolio: (e: MouseEvent, id: string) => void;
  handleDeleteConsultation: (id: string) => void;
  handleUpdateConsultationStatus: (id: string, status: ConsultationRequest['status']) => void;
  
  // Password change state
  currentPw: string;
  setCurrentPw: (pw: string) => void;
  newPw: string;
  setNewPw: (pw: string) => void;
  confirmNewPw: string;
  setConfirmNewPw: (pw: string) => void;
  pwChangeError: string;
  setPwChangeError: (err: string) => void;
  pwChangeSuccess: string;
  setPwChangeSuccess: (msg: string) => void;
  handlePasswordChange: (e: FormEvent) => void;
}

export const AdminPanelModal = ({
  showAdminModal,
  setShowAdminModal,
  adminActiveTab,
  setAdminActiveTab,
  consultations,
  customProjects,
  setShowAddPortfolioModal,
  handleDeletePortfolio,
  handleDeleteConsultation,
  handleUpdateConsultationStatus,
  currentPw,
  setCurrentPw,
  newPw,
  setNewPw,
  confirmNewPw,
  setConfirmNewPw,
  pwChangeError,
  setPwChangeError,
  pwChangeSuccess,
  setPwChangeSuccess,
  handlePasswordChange
}: AdminPanelModalProps) => {
  const resetPwState = () => {
    setPwChangeError('');
    setPwChangeSuccess('');
    setCurrentPw('');
    setNewPw('');
    setConfirmNewPw('');
  };

  return (
    <AnimatePresence>
      {showAdminModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setShowAdminModal(false);
              resetPwState();
            }}
            className="absolute inset-0 bg-brand-charcoal/85 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="relative w-full max-w-5xl bg-brand-surface border border-brand-border rounded-xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-brand-border/60 shrink-0 flex justify-between items-center bg-brand-charcoal">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-gold text-black flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 animate-pulse" />
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-bold text-white font-serif flex items-center gap-2">
                    대경인테리어 관리자 인트라넷
                    <span className="text-[10px] px-2 py-0.5 rounded bg-brand-gold/10 text-brand-gold font-sans font-semibold uppercase tracking-wider">
                      ADMIN ACTIVE
                    </span>
                  </h3>
                  <p className="text-xs text-brand-text-muted mt-1 font-light">
                    포트폴리오 관리, 비밀번호 보안 갱신 및 실시간 예약 상담 관리를 제어합니다.
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowAdminModal(false);
                  resetPwState();
                }}
                className="p-2.5 rounded-full bg-brand-charcoal/80 border border-white/10 text-brand-text-muted hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Tab navigation */}
            <div className="px-6 py-2 bg-brand-charcoal/40 border-b border-brand-border/40 flex gap-1 shrink-0 overflow-x-auto">
              <button
                type="button"
                onClick={() => setAdminActiveTab('consultations')}
                className={`px-4 py-2.5 text-xs font-semibold tracking-wider rounded transition-all cursor-pointer flex items-center gap-1.5 ${
                  adminActiveTab === 'consultations'
                    ? 'bg-brand-gold/10 text-brand-gold border-b-2 border-brand-gold font-bold'
                    : 'text-brand-text-muted hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                고객 상담 문의 ({consultations.length})
              </button>
              <button
                type="button"
                onClick={() => setAdminActiveTab('portfolios')}
                className={`px-4 py-2.5 text-xs font-semibold tracking-wider rounded transition-all cursor-pointer flex items-center gap-1.5 ${
                  adminActiveTab === 'portfolios'
                    ? 'bg-brand-gold/10 text-brand-gold border-b-2 border-brand-gold font-bold'
                    : 'text-brand-text-muted hover:text-white'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                커스텀 포트폴리오 ({customProjects.length})
              </button>
              <button
                type="button"
                onClick={() => setAdminActiveTab('password')}
                className={`px-4 py-2.5 text-xs font-semibold tracking-wider rounded transition-all cursor-pointer flex items-center gap-1.5 ${
                  adminActiveTab === 'password'
                    ? 'bg-brand-gold/10 text-brand-gold border-b-2 border-brand-gold font-bold'
                    : 'text-brand-text-muted hover:text-white'
                }`}
              >
                <Key className="w-3.5 h-3.5" />
                어드민 비밀번호 변경
              </button>
            </div>

            {/* Body */}
            <div className="flex-grow overflow-y-auto p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {adminActiveTab === 'consultations' && (
                  <motion.div
                    key="consultations-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-bold text-brand-gold uppercase tracking-wider flex items-center gap-1.5">
                        <CheckCircle className="w-4 h-4" />
                        실시간 접수 고객 리스트
                      </h4>
                      <span className="text-[11px] text-brand-text-muted font-light">
                        * 고객의 소중한 의견과 동의 내역을 관리합니다.
                      </span>
                    </div>

                    {consultations.length === 0 ? (
                      <div className="text-center py-16 border border-dashed border-brand-border rounded bg-brand-charcoal/30">
                        <FileText className="w-12 h-12 text-brand-text-muted/30 mx-auto mb-4" />
                        <p className="text-sm text-brand-text-muted">접수된 실시간 고객 상담 예약이 존재하지 않습니다.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {consultations.map((item) => (
                          <div
                            key={item.id}
                            className="bg-brand-charcoal/70 border border-brand-border/80 rounded-lg p-5 hover:border-brand-gold/30 transition-all flex flex-col md:flex-row justify-between gap-4 text-left"
                          >
                            <div className="space-y-3 flex-grow">
                              <div className="flex items-center gap-2.5 flex-wrap">
                                <span className="text-[9px] font-bold tracking-widest text-brand-gold uppercase bg-brand-gold/10 px-2 py-0.5 rounded">
                                  {item.spaceType === 'residential' ? 'Residential' : 'Commercial'}
                                </span>
                                <h5 className="font-bold text-base text-white">
                                  {item.clientName}
                                </h5>
                                <span className="text-[11px] font-mono text-brand-text-muted">
                                  {item.createdAt}
                                </span>
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 gap-x-4 text-xs text-brand-text-muted">
                                <p>
                                  <strong>연락처:</strong> <span className="text-white font-semibold font-mono">{item.contact}</span>
                                </p>
                                <p>
                                  <strong>시공 평수:</strong> <span className="text-white font-semibold">{item.areaSize}평</span> ({Math.round(item.areaSize * 3.3057)}㎡)
                                </p>
                                <p className="sm:col-span-1 col-span-2">
                                  <strong>예측 견적:</strong> <span className="text-brand-gold font-semibold">{item.budgetRange}</span>
                                </p>
                              </div>

                              <p className="text-xs text-brand-text-muted leading-relaxed font-light bg-brand-surface/70 p-3.5 rounded border border-brand-border/40 whitespace-pre-wrap">
                                {item.message}
                              </p>
                            </div>

                            {/* Right Actions Block */}
                            <div className="flex flex-col md:flex-col justify-between items-end gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 md:border-l border-brand-border/40 md:pl-5">
                              <div className="w-full text-left md:text-right space-y-1.5">
                                <label className="text-[10px] font-bold text-brand-gold uppercase block">상태 업데이트</label>
                                <div className="flex gap-1.5 flex-wrap md:justify-end">
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateConsultationStatus(item.id, 'unconfirmed')}
                                    className={`px-2 py-1 text-[10px] font-semibold rounded cursor-pointer transition-all ${
                                      item.status === 'unconfirmed' || (item.status as string) === 'pending'
                                        ? 'bg-red-500 text-white font-bold'
                                        : 'bg-brand-surface border border-brand-border text-brand-text-muted hover:text-white'
                                    }`}
                                  >
                                    미확인
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateConsultationStatus(item.id, 'estimating')}
                                    className={`px-2 py-1 text-[10px] font-semibold rounded cursor-pointer transition-all ${
                                      item.status === 'estimating' || (item.status as string) === 'scheduled'
                                        ? 'bg-amber-500 text-black font-bold'
                                        : 'bg-brand-surface border border-brand-border text-brand-text-muted hover:text-white'
                                    }`}
                                  >
                                    견적진행중
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateConsultationStatus(item.id, 'contracted')}
                                    className={`px-2 py-1 text-[10px] font-semibold rounded cursor-pointer transition-all ${
                                      item.status === 'contracted'
                                        ? 'bg-blue-500 text-white font-bold'
                                        : 'bg-brand-surface border border-brand-border text-brand-text-muted hover:text-white'
                                    }`}
                                  >
                                    계약완료
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateConsultationStatus(item.id, 'completed')}
                                    className={`px-2 py-1 text-[10px] font-semibold rounded cursor-pointer transition-all ${
                                      item.status === 'completed'
                                        ? 'bg-green-500 text-white font-bold'
                                        : 'bg-brand-surface border border-brand-border text-brand-text-muted hover:text-white'
                                    }`}
                                  >
                                    시공완료
                                  </button>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleDeleteConsultation(item.id)}
                                className="px-3 py-1.5 rounded border border-red-500/30 hover:border-red-500 text-red-400 hover:text-red-300 hover:bg-red-950/20 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-all duration-300 mt-auto"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                영구삭제
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {adminActiveTab === 'portfolios' && (
                  <motion.div
                    key="portfolios-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-bold text-brand-gold uppercase tracking-wider flex items-center gap-1.5">
                        <ImageIcon className="w-4 h-4" />
                        등록된 커스텀 포트폴리오 관리
                      </h4>
                      <button
                        type="button"
                        onClick={() => {
                          setShowAdminModal(false);
                          setShowAddPortfolioModal(true);
                        }}
                        className="px-3.5 py-1.5 bg-brand-gold hover:bg-brand-gold-light text-black text-xs font-bold rounded flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        새 포트폴리오 추가하기
                      </button>
                    </div>

                    {customProjects.length === 0 ? (
                      <div className="text-center py-16 border border-dashed border-brand-border rounded bg-brand-charcoal/30">
                        <ImageIcon className="w-12 h-12 text-brand-text-muted/30 mx-auto mb-4" />
                        <p className="text-sm text-brand-text-muted">어드민 권한으로 추가한 수동 포트폴리오가 없습니다.</p>
                        <p className="text-xs text-brand-text-muted/60 mt-1 font-light">우측 상단 '새 포트폴리오 추가하기' 또는 메인 화면에서 등록하세요.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {customProjects.map((proj) => (
                          <div
                            key={proj.id}
                            className="bg-brand-charcoal/70 border border-brand-border/80 rounded-lg p-4 flex items-center gap-4 text-left"
                          >
                            <img
                              src={proj.imageUrl}
                              alt={proj.title}
                              className="w-16 h-16 rounded object-cover shrink-0 border border-brand-border"
                            />
                            <div className="flex-grow min-w-0">
                              <span className="text-[9px] text-brand-gold uppercase font-semibold font-mono">
                                {proj.category === 'residential' ? 'Residential' : 'Commercial'}
                              </span>
                              <h5 className="font-bold text-sm text-white truncate">{proj.title}</h5>
                              <p className="text-xs text-brand-text-muted truncate mt-0.5">{proj.location} | {proj.area}</p>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => handleDeletePortfolio(e, proj.id)}
                              className="p-2.5 rounded-full border border-red-500/30 hover:border-red-500 text-red-400 hover:text-red-300 hover:bg-red-950/20 transition-all cursor-pointer shrink-0"
                              title="삭제"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {adminActiveTab === 'password' && (
                  <motion.div
                    key="password-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="max-w-md mx-auto"
                  >
                    <h4 className="text-sm font-bold text-brand-gold uppercase tracking-wider flex items-center justify-center gap-1.5 mb-6 text-center">
                      <Key className="w-4 h-4" />
                      어드민 로그인 비밀번호 갱신
                    </h4>

                    {pwChangeError && (
                      <div className="p-3.5 mb-4 bg-red-950/40 border border-red-500/30 text-red-400 text-xs rounded flex items-center gap-2 font-light text-left">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0" />
                        {pwChangeError}
                      </div>
                    )}

                    {pwChangeSuccess && (
                      <div className="p-3.5 mb-4 bg-green-950/40 border border-green-500/30 text-green-400 text-xs rounded flex items-center gap-2 font-light text-left">
                        <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
                        {pwChangeSuccess}
                      </div>
                    )}

                    <form onSubmit={handlePasswordChange} className="space-y-4 text-left">
                      <div>
                        <label className="text-xs font-semibold text-brand-gold block mb-1">현재 비밀번호 (Current Password)</label>
                        <input
                          type="password"
                          value={currentPw}
                          onChange={(e) => setCurrentPw(e.target.value)}
                          placeholder="기존 비밀번호(최초 1111)를 입력하세요."
                          className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-xs text-white placeholder-brand-text-muted/35 focus:outline-none focus:border-brand-gold/60 font-light"
                          required
                        />
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-brand-gold block mb-1">새 비밀번호 (New Password)</label>
                        <input
                          type="password"
                          value={newPw}
                          onChange={(e) => setNewPw(e.target.value)}
                          placeholder="새로 사용할 비밀번호를 입력하세요."
                          className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-xs text-white placeholder-brand-text-muted/35 focus:outline-none focus:border-brand-gold/60 font-light"
                          required
                        />
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-brand-gold block mb-1">새 비밀번호 확인 (Confirm Password)</label>
                        <input
                          type="password"
                          value={confirmNewPw}
                          onChange={(e) => setConfirmNewPw(e.target.value)}
                          placeholder="새 비밀번호를 한 번 더 입력하세요."
                          className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-xs text-white placeholder-brand-text-muted/35 focus:outline-none focus:border-brand-gold/60 font-light"
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full mt-4 py-3.5 bg-brand-gold hover:bg-brand-gold-light text-black font-bold text-xs tracking-wider uppercase rounded transition-all cursor-pointer shadow-lg shadow-brand-gold/15"
                      >
                        비밀번호 저장 및 업데이트
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-brand-border/60 bg-brand-charcoal flex justify-end shrink-0">
              <button
                type="button"
                onClick={() => {
                  setShowAdminModal(false);
                  resetPwState();
                }}
                className="py-2.5 px-6 border border-brand-border text-brand-text-muted hover:text-white text-xs font-semibold rounded transition-colors cursor-pointer"
              >
                어드민 닫기
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
