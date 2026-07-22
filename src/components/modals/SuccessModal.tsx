import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, Mail } from 'lucide-react';

interface SuccessModalProps {
  showSuccessModal: boolean;
  setShowSuccessModal: (show: boolean) => void;
  lastMailtoUrl: string;
  setShowHistory: (show: boolean) => void;
}

export const SuccessModal = ({
  showSuccessModal,
  setShowSuccessModal,
  lastMailtoUrl,
  setShowHistory
}: SuccessModalProps) => {
  return (
    <AnimatePresence>
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSuccessModal(false)}
            className="absolute inset-0 bg-brand-charcoal/70 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-brand-surface border border-brand-border rounded-lg max-w-md w-full p-8 text-center shadow-2xl relative z-10"
          >
            <div className="w-16 h-16 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold mb-3 tracking-tight">상담 신청 및 이메일 전송 완료</h3>
            <p className="text-xs text-brand-text-muted leading-relaxed mb-6 font-light">
              대경인테리어를 선택해주셔서 진심으로 감사합니다.<br/>
              상담 신청서 내용이 공식 접수처(<strong className="text-brand-gold font-mono">haksaon@nate.com</strong>)로 안전하게 전송되도록 기본 이메일 프로그램 창을 실행하였습니다.<br/>
              <span className="text-[11px] block mt-2 text-brand-text-muted/80 leading-normal">
                * 이메일 창이 자동으로 활성화되지 않은 경우, 아래 <span className="text-brand-gold font-semibold">"이메일 수동 전송하기"</span> 버튼을 눌러 발송을 진행해 주세요.
              </span>
            </p>

            <div className="space-y-3">
              {lastMailtoUrl && (
                <a
                  href={lastMailtoUrl}
                  className="w-full py-3 bg-brand-gold hover:bg-brand-gold-light text-black font-bold text-xs tracking-wider uppercase rounded transition-colors flex items-center justify-center gap-1.5 shadow shadow-brand-gold/20"
                >
                  <Mail className="w-3.5 h-3.5" />
                  이메일 수동 전송하기
                </a>
              )}
              <button
                onClick={() => {
                  setShowSuccessModal(false);
                  setShowHistory(true);
                }}
                className="w-full py-3 bg-brand-charcoal border border-brand-border text-brand-text-muted hover:text-white font-medium text-xs rounded transition-colors cursor-pointer uppercase tracking-wider"
              >
                실시간 상담현황 보기
              </button>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-2 text-brand-text-muted/60 hover:text-white/80 text-[11px] transition-colors cursor-pointer font-light"
              >
                닫기
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
