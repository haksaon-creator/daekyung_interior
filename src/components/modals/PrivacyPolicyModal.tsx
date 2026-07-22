import { motion, AnimatePresence } from 'motion/react';
import { X, Info } from 'lucide-react';

interface PrivacyPolicyModalProps {
  showPrivacyModal: boolean;
  setShowPrivacyModal: (show: boolean) => void;
}

export const PrivacyPolicyModal = ({
  showPrivacyModal,
  setShowPrivacyModal
}: PrivacyPolicyModalProps) => {
  return (
    <AnimatePresence>
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPrivacyModal(false)}
            className="absolute inset-0 bg-brand-charcoal/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-brand-surface border border-brand-border rounded-lg max-w-lg w-full p-8 relative z-10"
          >
            <button
              onClick={() => setShowPrivacyModal(false)}
              className="absolute top-4 right-4 text-brand-text-muted hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold mb-4 tracking-tight flex items-center gap-2">
              <Info className="w-5 h-5 text-brand-gold" />
              개인정보 수집 및 동의서 규약
            </h3>

            <div className="bg-brand-charcoal rounded p-4 text-[11px] text-brand-text-muted/90 h-64 overflow-y-auto space-y-3 font-light leading-relaxed text-left">
              <p><strong>1. 개인정보 수집 항목</strong><br />본사는 무료 사전 컨설팅 제공 및 디자이너 매칭을 위해 아래 항목들을 수집합니다.<br />- 필수항목: 성함 또는 기업명, 연락처, 시공 예상 면적(평), 공간 구분 정보.</p>
              <p><strong>2. 개인정보 수집 및 이용 목적</strong><br />- 시공 컨설팅 전문가 자동 매칭, 맞춤형 가견적 범위 안내 통화 및 현장 실측 예약 확정 등 안내 목적으로만 소중하게 이용됩니다.</p>
              <p><strong>3. 개인정보 보존 및 파기 기간</strong><br />- 고객의 개인정보는 수집일 기준 1년 뒤 안전하게 파기됩니다. 정식 인테리어 마감 계약이 체결될 시에는 공정 보존 및 하자보수 규정 준수를 위해 유지보수 만료 시점까지 안전하게 이관 보존됩니다.</p>
              <p><strong>4. 동의 거부 권리 고지</strong><br />- 고객님께서는 본 수집 동의를 거부하실 수 있습니다. 다만 동의를 거부하실 경우, 전문가 매칭 및 무료 가견적 유선 안내 피드백 수신이 원천적으로 불가할 수 있습니다.</p>
            </div>

            <button
              onClick={() => setShowPrivacyModal(false)}
              className="w-full mt-6 py-3.5 bg-brand-gold hover:bg-brand-gold-light text-black font-bold text-xs tracking-wider uppercase rounded transition-colors cursor-pointer"
            >
              확인 및 닫기
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
