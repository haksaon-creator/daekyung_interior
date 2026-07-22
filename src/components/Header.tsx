import { motion, AnimatePresence } from 'motion/react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, Settings, LogOut, Lock, Sparkles } from 'lucide-react';

interface HeaderProps {
  isScrolled: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  isAdmin: boolean;
  setShowLoginModal: (show: boolean) => void;
  setShowAdminModal: (show: boolean) => void;
  handleAdminLogout: () => void;
}

export const Header = ({
  isScrolled,
  mobileMenuOpen,
  setMobileMenuOpen,
  isAdmin,
  setShowLoginModal,
  setShowAdminModal,
  handleAdminLogout
}: HeaderProps) => {
  const navigate = useNavigate();

  const navItems = [
    { name: 'Why Us', path: '/why-us' },
    { name: 'Signature Projects', path: '/portfolio' },
    { name: '실시간 견적기', path: '/calculator' },
    { name: '시공 프로세스', path: '/process' },
    { name: '신뢰 지표', path: '/stats' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled
          ? 'bg-brand-charcoal/85 backdrop-blur-md py-4 border-brand-border'
          : 'bg-brand-charcoal/60 backdrop-blur-sm py-5 border-brand-border/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Brand Logo Link */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group text-left cursor-pointer"
        >
          <div className="w-8 h-8 rounded-sm bg-brand-gold flex items-center justify-center font-bold text-black text-xs tracking-widest group-hover:scale-105 transition-transform font-serif shadow shadow-brand-gold/20">
            DK
          </div>
          <div>
            <span className="font-serif font-bold text-lg tracking-tight group-hover:text-brand-gold transition-colors block leading-none">
              DAEKYUNG <span className="text-brand-gold font-serif">INTERIOR</span>
            </span>
            <span className="text-[8px] text-brand-text-muted tracking-[0.2em] uppercase mt-1.5 block font-sans">
              PREMIUM SPACE DESIGN
            </span>
          </div>
        </Link>

        {/* Desktop Navigation links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-all duration-300 tracking-tight py-1 relative cursor-pointer ${
                  isActive
                    ? 'text-brand-gold font-semibold'
                    : 'text-brand-text-muted hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="headerNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* Admin Action Button */}
          {isAdmin ? (
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setShowAdminModal(true)}
                className="px-3 py-1.5 rounded-sm border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-black font-semibold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center gap-1.5"
              >
                <Settings className="w-3.5 h-3.5" />
                어드민 관리
              </button>
              <button
                onClick={handleAdminLogout}
                className="px-2.5 py-1.5 rounded-sm text-red-400 hover:text-red-300 hover:bg-red-950/20 font-semibold text-xs transition-all cursor-pointer flex items-center gap-1"
                title="로그아웃"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLoginModal(true)}
              className="text-xs font-medium hover:text-brand-gold text-brand-text-muted/80 transition-colors tracking-tight cursor-pointer flex items-center gap-1 px-2 py-1 rounded bg-brand-surface/60 border border-brand-border/40"
            >
              <Lock className="w-3 h-3 text-brand-gold/70" />
              관리자
            </button>
          )}

          {/* Primary CTA button */}
          <Link
            to="/contact"
            className="px-5 py-2 rounded-sm bg-brand-gold hover:bg-brand-gold-light text-black font-bold text-xs tracking-wider uppercase transition-all duration-300 transform active:scale-95 cursor-pointer shadow shadow-brand-gold/15 flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            프로젝트 문의
          </Link>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-brand-text-muted hover:text-brand-gold transition-colors focus:outline-none"
          aria-label="Toggle menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-surface/95 backdrop-blur-xl border-b border-brand-border py-6 px-6 flex flex-col gap-3 lg:hidden shadow-2xl"
          >
            <NavLink
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `text-left py-2.5 font-medium border-b border-brand-border/40 ${
                  isActive ? 'text-brand-gold font-bold' : 'text-brand-text-muted'
                }`
              }
            >
              홈 (Home)
            </NavLink>

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-left py-2.5 font-medium border-b border-brand-border/40 ${
                    isActive ? 'text-brand-gold font-bold' : 'text-brand-text-muted'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            {isAdmin ? (
              <>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setShowAdminModal(true);
                  }}
                  className="text-left py-2.5 font-medium border-b border-brand-border/40 text-brand-gold flex items-center gap-2 cursor-pointer"
                >
                  <Settings className="w-4 h-4" />
                  어드민 관리자 패널
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleAdminLogout();
                  }}
                  className="text-left py-2.5 font-medium border-b border-brand-border/40 text-red-400 flex items-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  관리자 로그아웃
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowLoginModal(true);
                }}
                className="text-left py-2.5 font-medium border-b border-brand-border/40 text-brand-text-muted flex items-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4 text-brand-gold/70" />
                관리자 로그인
              </button>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('/contact');
              }}
              className="w-full py-3.5 mt-2 rounded bg-brand-gold text-black font-bold text-xs tracking-wider uppercase text-center shadow"
            >
              프로젝트 문의하기
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
