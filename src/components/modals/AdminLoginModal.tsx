import { FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, X, ShieldAlert } from 'lucide-react';

interface AdminLoginModalProps {
  showLoginModal: boolean;
  setShowLoginModal: (show: boolean) => void;
  loginId: string;
  setLoginId: (id: string) => void;
  loginPw: string;
  setLoginPw: (pw: string) => void;
  loginError: string;
  setLoginError: (err: string) => void;
  handleAdminLogin: (e: FormEvent) => void;
}

export const AdminLoginModal = ({
  showLoginModal,
  setShowLoginModal,
  loginId,
  setLoginId,
  loginPw,
  setLoginPw,
  loginError,
  setLoginError,
  handleAdminLogin
}: AdminLoginModalProps) => {
  return (
    <AnimatePresence>
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setShowLoginModal(false);
              setLoginError('');
              setLoginId('');
              setLoginPw('');
            }}
            className="absolute inset-0 bg-brand-charcoal/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-brand-surface border border-brand-border rounded-lg max-w-md w-full p-8 shadow-2xl relative z-10"
          >
            <button
              onClick={() => {
                setShowLoginModal(false);
                setLoginError('');
                setLoginId('');
                setLoginPw('');
              }}
              className="absolute top-4 right-4 text-brand-text-muted hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center mx-auto mb-4">
              <Lock className="w-5 h-5" />
            </div>

            <h3 className="text-xl font-bold mb-1 text-center font-serif text-white">관리자 로그인</h3>
            <p className="text-xs text-brand-text-muted text-center mb-6 font-light">
              대경인테리어 프리미엄 관리 인트라넷 시스템
            </p>

            {loginError && (
              <div className="p-3 mb-4 bg-red-950/40 border border-red-500/30 text-red-400 text-xs rounded flex items-center gap-2 font-light">
                <ShieldAlert className="w-4 h-4 shrink-0 text-red-400" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-4 text-left">
              <div>
                <label className="text-[10px] font-bold text-brand-gold uppercase tracking-wider block mb-1.5">아이디 (ID)</label>
                <input
                  type="text"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder="관리자 아이디를 입력해 주세요."
                  className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-xs text-white placeholder-brand-text-muted/35 focus:outline-none focus:border-brand-gold/60 font-light"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-brand-gold uppercase tracking-wider block mb-1.5">비밀번호 (PASSWORD)</label>
                <input
                  type="password"
                  value={loginPw}
                  onChange={(e) => setLoginPw(e.target.value)}
                  placeholder="비밀번호를 입력해 주세요."
                  className="w-full bg-brand-charcoal border border-brand-border rounded px-4 py-3 text-xs text-white placeholder-brand-text-muted/35 focus:outline-none focus:border-brand-gold/60 font-light"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3.5 bg-brand-gold hover:bg-brand-gold-light text-black font-bold text-xs tracking-wider uppercase rounded transition-all cursor-pointer shadow-lg shadow-brand-gold/10"
              >
                로그인
              </button>
            </form>

            <div className="mt-4 text-center">
              <p className="text-[10px] text-brand-text-muted/50 font-mono">
                DEFAULT ID: daekyung / PW: 1111
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
