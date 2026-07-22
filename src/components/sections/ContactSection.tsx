import { RefObject, ChangeEvent, FormEvent, Dispatch, SetStateAction } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Mail, FileText, CheckCircle, Trash2 } from 'lucide-react';
import { ConsultationRequest } from '../../types';

interface ContactSectionProps {
  contactRef: RefObject<HTMLDivElement | null>;
  clientName: string;
  setClientName: (val: string) => void;
  contact: string;
  handleContactChange: (e: ChangeEvent<HTMLInputElement>) => void;
  spaceType: 'residential' | 'commercial';
  setSpaceType: (type: 'residential' | 'commercial') => void;
  areaSize: number | '';
  setAreaSize: (val: number | '') => void;
  message: string;
  setMessage: (val: string) => void;
  agreeTerms: boolean;
  setAgreeTerms: (val: boolean) => void;
  formErrors: { [key: string]: string };
  setFormErrors: Dispatch<SetStateAction<{ [key: string]: string }>>;
  isSubmitting: boolean;
  handleFormSubmit: (e: FormEvent) => void;
  showHistory: boolean;
  setShowHistory: (show: boolean) => void;
  consultations: ConsultationRequest[];
  isAdmin: boolean;
  handleCancelRequest: (id: string) => void;
  setShowPrivacyModal: (show: boolean) => void;
}

export const ContactSection = ({
  contactRef,
  clientName,
  setClientName,
  contact,
  handleContactChange,
  spaceType,
  setSpaceType,
  areaSize,
  setAreaSize,
  message,
  setMessage,
  agreeTerms,
  setAgreeTerms,
  formErrors,
  setFormErrors,
  isSubmitting,
  handleFormSubmit,
  showHistory,
  setShowHistory,
  consultations,
  isAdmin,
  handleCancelRequest,
  setShowPrivacyModal
}: ContactSectionProps) => {
  return (
    <section ref={contactRef} id="contact" className="bg-brand-charcoal/30 backdrop-blur-sm py-24 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact info side */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-3 block">GET IN TOUCH</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Start Your <span className="text-brand-gold">Project</span>
              </h2>
              <div className="w-12 h-[1px] bg-brand-gold/60 mt-6" />
            </div>

            <p className="text-brand-text-muted text-sm leading-relaxed font-light">
              대경인테리어는 고객님의 고귀한 삶이 머물고 가치를 창출하는 특별한 정소를 구축하기 위해 온 역량을 집중합니다. 견적 문의를 남겨주시면 당사 전문 디자이너가 영업일 기준 24시간 내 유선 안내 드리겠습니다.
            </p>

            <div className="space-y-5 pt-4">
              <div className="flex items-center gap-4 text-sm text-brand-text-muted">
                <div className="w-10 h-10 rounded bg-brand-surface border border-brand-border flex items-center justify-center text-brand-gold">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-brand-text-muted block font-semibold tracking-wider">REPRESENTATIVE CALL</span>
                  <span className="text-white font-semibold">1688-0000</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-brand-text-muted">
                <div className="w-10 h-10 rounded bg-brand-surface border border-brand-border flex items-center justify-center text-brand-gold">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-brand-text-muted block font-semibold tracking-wider">OFFICE LOCATION</span>
                  <span className="text-white font-medium">서울특별시 강남구 학동로 123-45</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-brand-text-muted">
                <div className="w-10 h-10 rounded bg-brand-surface border border-brand-border flex items-center justify-center text-brand-gold">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-brand-text-muted block font-semibold tracking-wider">EMAIL DIRECT</span>
                  <span className="text-white font-medium">daekyeong@interior-premium.com</span>
                </div>
              </div>
            </div>

            {/* Consultation History Toggle */}
            <div className="pt-6 border-t border-brand-border/60">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="text-xs font-semibold text-brand-gold hover:text-brand-gold-light flex items-center gap-2 transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                {showHistory ? '상담 신청 폼으로 복귀' : '실시간 상담현황 보기'}
              </button>
            </div>
          </div>

          {/* Form side or History side based on State */}
          <div className="lg:col-span-8 bg-brand-surface/60 backdrop-blur-sm border border-brand-border rounded-xl p-8 lg:p-10 shadow-2xl relative">
            
            <AnimatePresence mode="wait">
              {!showHistory ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-xl font-bold mb-6 tracking-tight flex items-center gap-2">
                    <span className="w-2 h-2 bg-brand-gold rounded-full" />
                    신속 간편 상담 신청서
                  </h3>

                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Name Input */}
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted block mb-2">성함 또는 기업명 *</label>
                        <input
                          type="text"
                          value={clientName}
                          onChange={(e) => {
                            setClientName(e.target.value);
                            if (formErrors.clientName) setFormErrors(prev => ({ ...prev, clientName: '' }));
                          }}
                          placeholder="예: 홍길동"
                          className={`w-full bg-brand-charcoal border rounded px-4 py-3.5 text-sm text-white focus:outline-none focus:border-brand-gold ${
                            formErrors.clientName ? 'border-red-500/80 focus:border-red-500' : 'border-brand-border'
                          }`}
                        />
                        {formErrors.clientName && (
                          <p className="text-red-400 text-xs mt-1.5">{formErrors.clientName}</p>
                        )}
                      </div>

                      {/* Contact Input */}
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted block mb-2">연락처 *</label>
                        <input
                          type="tel"
                          value={contact}
                          onChange={handleContactChange}
                          placeholder="예: 010-1234-5678"
                          className={`w-full bg-brand-charcoal border rounded px-4 py-3.5 text-sm text-white focus:outline-none focus:border-brand-gold ${
                            formErrors.contact ? 'border-red-500/80 focus:border-red-500' : 'border-brand-border'
                          }`}
                        />
                        {formErrors.contact && (
                          <p className="text-red-400 text-xs mt-1.5">{formErrors.contact}</p>
                        )}
                      </div>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Space Type Radio */}
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted block mb-2">공간 종류</label>
                        <div className="flex gap-4">
                          <button
                            type="button"
                            onClick={() => setSpaceType('residential')}
                            className={`flex-1 py-3.5 px-4 rounded border text-xs font-bold transition-all duration-300 cursor-pointer ${
                              spaceType === 'residential'
                                ? 'bg-brand-gold/10 border-brand-gold text-brand-gold'
                                : 'border-brand-border bg-brand-charcoal text-brand-text-muted'
                            }`}
                          >
                            주거 공간
                          </button>
                          <button
                            type="button"
                            onClick={() => setSpaceType('commercial')}
                            className={`flex-1 py-3.5 px-4 rounded border text-xs font-bold transition-all duration-300 cursor-pointer ${
                              spaceType === 'commercial'
                                ? 'bg-brand-gold/10 border-brand-gold text-brand-gold'
                                : 'border-brand-border bg-brand-charcoal text-brand-text-muted'
                            }`}
                          >
                            상업 공간
                          </button>
                        </div>
                      </div>

                      {/* Area Size Input */}
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted block mb-2">시공 예상 평수 *</label>
                        <div className="relative">
                          <input
                            type="number"
                            value={areaSize}
                            onChange={(e) => {
                              const val = e.target.value === '' ? '' : Number(e.target.value);
                              setAreaSize(val);
                              if (formErrors.areaSize) setFormErrors(prev => ({ ...prev, areaSize: '' }));
                            }}
                            placeholder="예: 34"
                            className={`w-full bg-brand-charcoal border rounded pl-4 pr-10 py-3.5 text-sm text-white focus:outline-none focus:border-brand-gold ${
                              formErrors.areaSize ? 'border-red-500/80 focus:border-red-500' : 'border-brand-border'
                            }`}
                          />
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-brand-text-muted">
                            평
                          </div>
                        </div>
                        {formErrors.areaSize && (
                          <p className="text-red-400 text-xs mt-1.5">{formErrors.areaSize}</p>
                        )}
                      </div>

                    </div>

                    {/* Detailed Requirements Message text */}
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted block mb-2">문의 상세 내용 (선택)</label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="원하시는 분위기 콘셉트, 공간의 노후 상황, 선호하시는 타일/우드 자재 및 준수 예산 등을 적어주시면 더 신속하고 알맞은 디자이너 매칭이 가능합니다."
                        className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-sm text-white h-36 resize-none focus:outline-none focus:border-brand-gold leading-relaxed"
                      />
                    </div>

                    {/* Privacy Statement Checkbox */}
                    <div className="relative">
                      <label className="flex items-start gap-3 text-xs text-brand-text-muted select-none cursor-pointer">
                        <input
                          type="checkbox"
                          checked={agreeTerms}
                          onChange={(e) => {
                            setAgreeTerms(e.target.checked);
                            if (formErrors.agreeTerms) setFormErrors(prev => ({ ...prev, agreeTerms: '' }));
                          }}
                          className="accent-brand-gold mt-0.5 rounded border-brand-border bg-brand-charcoal"
                        />
                        <span className="leading-tight">
                          개인정보 수집 및 동의에 동의합니다. (성함, 연락처, 시공 목적 정보의 목적 외 사용 금지 및 1년 내 자동 폐기 규정 수용)
                        </span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowPrivacyModal(true)}
                        className="text-brand-gold underline ml-6 mt-1 text-[11px] block font-semibold cursor-pointer"
                      >
                        자세히 보기 &raquo;
                      </button>
                      {formErrors.agreeTerms && (
                        <p className="text-red-400 text-xs mt-1.5">{formErrors.agreeTerms}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-4 bg-brand-gold text-black font-bold text-sm rounded tracking-wider uppercase transition-all duration-300 transform flex items-center justify-center gap-2 cursor-pointer ${
                        isSubmitting ? 'opacity-85 scale-[0.99] cursor-wait' : 'hover:bg-brand-gold-light active:scale-95'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          상담 신청서 암호화 전송 중...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          공식 무료 유선 상담 신청하기
                        </>
                      )}
                    </button>

                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="history"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold tracking-tight flex items-center gap-2">
                      <span className="w-2.5 h-2.5 bg-brand-gold rounded-full" />
                      실시간 상담현황 내역
                    </h3>
                    <button
                      onClick={() => setShowHistory(false)}
                      className="text-xs bg-brand-charcoal border border-brand-border px-3 py-1.5 rounded hover:border-brand-gold text-brand-text-muted hover:text-white transition-colors cursor-pointer"
                    >
                      상담 폼으로 복귀 &larr;
                    </button>
                  </div>

                  <p className="text-xs text-brand-text-muted leading-relaxed">
                    * 본 내역은 고객 브라우저의 안전한 로컬 저장소(localStorage)에 보안 적재되어 실시간 구동됩니다. 정식 계약 후 전용 인트라넷을 통해 시공 공정 캘린더가 활성화됩니다.
                  </p>

                  {consultations.length === 0 ? (
                    <div className="text-center py-12 border border-dashed border-brand-border rounded bg-brand-charcoal/50">
                      <FileText className="w-12 h-12 text-brand-text-muted/40 mx-auto mb-4" />
                      <p className="text-sm text-brand-text-muted">아직 신청된 상담 내역이 없습니다.</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[480px] overflow-y-auto pr-2">
                      {consultations.map((item) => (
                        <div
                          key={item.id}
                          className="bg-brand-charcoal border border-brand-border rounded p-5 relative group"
                        >
                          <div className="flex justify-between items-start gap-4 mb-3">
                            <div>
                              <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase bg-brand-gold/10 px-2 py-0.5 rounded">
                                {item.spaceType === 'residential' ? 'Residential' : 'Commercial'}
                              </span>
                              <h4 className="text-base font-bold text-white mt-2">
                                {item.clientName}
                              </h4>
                            </div>
                            <span className="text-xs text-brand-text-muted font-mono">{item.createdAt}</span>
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-xs text-brand-text-muted mb-3 pb-3 border-b border-brand-border/40">
                            <p>
                              <strong>예상 평수:</strong> {item.areaSize}평 ({Math.round(item.areaSize * 3.3057)}㎡)
                            </p>
                            <p>
                              <strong>가산 견적:</strong> {item.budgetRange}
                            </p>
                          </div>

                          <p className="text-xs text-brand-text-muted leading-relaxed font-light bg-brand-surface/40 p-3 rounded border border-brand-border/30 whitespace-pre-wrap">
                            {item.message}
                          </p>

                          <div className="mt-4 flex justify-between items-center">
                            {/* Status indicators */}
                            <div className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${
                                item.status === 'completed' ? 'bg-green-400' :
                                item.status === 'contracted' ? 'bg-blue-400' :
                                (item.status === 'estimating' || (item.status as string) === 'scheduled') ? 'bg-amber-400' : 
                                'bg-red-400 animate-pulse'
                              }`} />
                              <span className="text-[11px] font-semibold text-white/90">
                                {item.status === 'completed' && '시공완료'}
                                {item.status === 'contracted' && '계약완료'}
                                {(item.status === 'estimating' || (item.status as string) === 'scheduled') && '견적진행중'}
                                {(item.status === 'unconfirmed' || (item.status as string) === 'pending') && '미확인'}
                              </span>
                            </div>

                            {isAdmin && (
                              <button
                                onClick={() => handleCancelRequest(item.id)}
                                className="text-red-400 hover:text-red-300 p-2 text-xs font-semibold flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                철회하기
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
};
