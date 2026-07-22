import { RefObject, ChangeEvent, FormEvent, Dispatch, SetStateAction } from 'react';
import { motion } from 'motion/react';
import { Mail } from 'lucide-react';
import { ContactSection } from '../components/sections/ContactSection';
import { ConsultationRequest } from '../types';

interface ContactPageProps {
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

export const ContactPage = (props: ContactPageProps) => {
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
            <Mail className="w-3.5 h-3.5" />
            FREE CONSULTATION & INQUIRY
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold font-serif text-white tracking-tight mb-4"
          >
            프로젝트 <span className="text-brand-gold">상담 신청</span>
          </motion.h1>
          <p className="text-brand-text-muted text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            대경인테리어 전문 디자이너가 고객님의 인테리어 문의 내역을 확인 후 24시간 내 유선 안내드립니다. 무료 실측과 3D 가도면 특전을 받아보세요.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <ContactSection {...props} />
    </div>
  );
};
