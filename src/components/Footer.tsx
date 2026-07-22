import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-charcoal/80 backdrop-blur-sm border-t border-brand-border py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-sm bg-brand-gold flex items-center justify-center font-bold text-black text-xs font-serif">
                DK
              </div>
              <span className="font-serif font-bold text-lg tracking-tight">
                DAEKYUNG <span className="text-brand-gold font-serif">INTERIOR</span>
              </span>
            </Link>
            <p className="text-xs text-brand-text-muted leading-relaxed max-w-sm font-light">
              대경인테리어는 고객의 일상이 펼쳐지는 최상의 공간을 연구하고 창조합니다. 15년 이상의 숙련된 기술력을 바탕으로 정직하고 투명한 하이엔드 공간 경험을 약속드립니다.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-brand-gold uppercase tracking-wider">NAVIGATION</h4>
            <ul className="space-y-2 text-xs text-brand-text-muted">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home (홈)
                </Link>
              </li>
              <li>
                <Link to="/why-us" className="hover:text-white transition-colors">
                  Why Us (철학)
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  Signature Projects (포트폴리오)
                </Link>
              </li>
              <li>
                <Link to="/calculator" className="hover:text-white transition-colors">
                  Smart Estimator (실시간 견적기)
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-white transition-colors">
                  Construction Process (시공 프로세스)
                </Link>
              </li>
              <li>
                <Link to="/stats" className="hover:text-white transition-colors">
                  Brand Metrics (신뢰 지표)
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us (상담 신청)
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-brand-gold uppercase tracking-wider">COMPANY INFO</h4>
            <div className="text-xs text-brand-text-muted space-y-1.5 font-light leading-relaxed">
              <p>상호명: 대경인테리어 디자인 그룹</p>
              <p>대표자: 김대경 | 사업자등록번호: 123-45-67890</p>
              <p>주소: 서울특별시 강남구 학동로 123-45 대경빌딩 4층</p>
              <p>개인정보보호책임자: 김대경 (haksaon@nate.com)</p>
            </div>
          </div>

        </div>

        <div className="border-t border-brand-border/60 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-brand-text-muted">
          <p>© {new Date().getFullYear()} DAEKYUNG INTERIOR DESIGN. ALL RIGHTS RESERVED.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 hover:text-brand-gold transition-colors cursor-pointer font-semibold uppercase tracking-wider"
          >
            Back to Top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
