import { useState, useEffect, useRef, ChangeEvent, FormEvent, MouseEvent } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Project, ConsultationRequest } from './types';
import { PROJECTS, ESTIMATE_RULES, PRESET_PORTFOLIO_IMAGES } from './data';

// Components
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

// Pages
import { HomePage } from './pages/HomePage';
import { WhyUsPage } from './pages/WhyUsPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { ProcessPage } from './pages/ProcessPage';
import { StatsPage } from './pages/StatsPage';
import { ContactPage } from './pages/ContactPage';

// Modals
import { AdminLoginModal } from './components/modals/AdminLoginModal';
import { AdminPanelModal } from './components/modals/AdminPanelModal';
import { AddPortfolioModal } from './components/modals/AddPortfolioModal';
import { ProjectDetailModal } from './components/modals/ProjectDetailModal';
import { PrivacyPolicyModal } from './components/modals/PrivacyPolicyModal';
import { SuccessModal } from './components/modals/SuccessModal';

export default function App() {
  // --- ADMIN & AUTH STATE ---
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('daekyung_admin') === 'true';
  });

  const [adminPassword, setAdminPassword] = useState<string>(() => {
    return localStorage.getItem('daekyung_admin_password') || '1111';
  });

  // Custom portfolio items added by admin
  const [customProjects, setCustomProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('daekyung_custom_projects');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved custom projects', e);
      }
    }
    return [];
  });

  // Client consultations history
  const [consultations, setConsultations] = useState<ConsultationRequest[]>(() => {
    const saved = localStorage.getItem('daekyung_consultations');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved consultations', e);
      }
    }
    return [];
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('daekyung_custom_projects', JSON.stringify(customProjects));
  }, [customProjects]);

  useEffect(() => {
    localStorage.setItem('daekyung_consultations', JSON.stringify(consultations));
  }, [consultations]);

  useEffect(() => {
    localStorage.setItem('daekyung_admin', isAdmin ? 'true' : 'false');
  }, [isAdmin]);

  useEffect(() => {
    localStorage.setItem('daekyung_admin_password', adminPassword);
  }, [adminPassword]);

  // Combined list of projects
  const allProjects = [...customProjects, ...PROJECTS];

  // UI Navigation states
  const [activeFilter, setActiveFilter] = useState<'all' | 'residential' | 'commercial'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeProcessStep, setActiveProcessStep] = useState<number>(0);

  // Modal display states
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [loginId, setLoginId] = useState<string>('');
  const [loginPw, setLoginPw] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');

  const [showAdminModal, setShowAdminModal] = useState<boolean>(false);
  const [adminActiveTab, setAdminActiveTab] = useState<'consultations' | 'portfolios' | 'password'>('consultations');

  // Admin Password Change Form
  const [currentPw, setCurrentPw] = useState<string>('');
  const [newPw, setNewPw] = useState<string>('');
  const [confirmNewPw, setConfirmNewPw] = useState<string>('');
  const [pwChangeError, setPwChangeError] = useState<string>('');
  const [pwChangeSuccess, setPwChangeSuccess] = useState<string>('');

  // Add Portfolio Form State
  const [showAddPortfolioModal, setShowAddPortfolioModal] = useState<boolean>(false);
  const [newProjTitle, setNewProjTitle] = useState<string>('');
  const [newProjCategory, setNewProjCategory] = useState<'residential' | 'commercial'>('residential');
  const [newProjSubtitle, setNewProjSubtitle] = useState<string>('');
  const [newProjArea, setNewProjArea] = useState<string>('');
  const [newProjLocation, setNewProjLocation] = useState<string>('');
  const [newProjYear, setNewProjYear] = useState<string>('2026');
  const [newProjFeatures, setNewProjFeatures] = useState<string>('');
  const [newProjDescription, setNewProjDescription] = useState<string>('');
  const [newProjSelectedPreset, setNewProjSelectedPreset] = useState<number>(0);
  const [newProjCustomUrl, setNewProjCustomUrl] = useState<string>('');
  const [portfolioFormError, setPortfolioFormError] = useState<string>('');

  // Estimator Form state
  const [estSpaceType, setEstSpaceType] = useState<'residential' | 'commercial'>('residential');
  const [estSize, setEstSize] = useState<number>(34);
  const [estStyle, setEstStyle] = useState<string>('minimal');
  const [estMaterial, setEstMaterial] = useState<string>('standard');

  // Contact Form state
  const [clientName, setClientName] = useState<string>('');
  const [contact, setContact] = useState<string>('');
  const [spaceType, setSpaceType] = useState<'residential' | 'commercial'>('residential');
  const [areaSize, setAreaSize] = useState<number | ''>(34);
  const [message, setMessage] = useState<string>('');
  const [agreeTerms, setAgreeTerms] = useState<boolean>(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState<boolean>(false);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [lastMailtoUrl, setLastMailtoUrl] = useState<string>('');

  const contactRef = useRef<HTMLDivElement>(null);

  // Header scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filtered portfolio
  const filteredProjects = allProjects.filter((proj) => {
    if (activeFilter === 'all') return true;
    return proj.category === activeFilter;
  });

  // Calculate Estimator Budget
  const calculateEstimate = () => {
    const rules = ESTIMATE_RULES[estSpaceType];
    const basePerPyung = rules.basePricePerPyung;

    const styleObj = rules.styles.find((s) => s.id === estStyle);
    const styleRate = styleObj ? styleObj.multiplier : 0;

    const matObj = rules.materials.find((m) => m.id === estMaterial);
    const matRate = matObj ? matObj.multiplier : 0;

    const subtotal = estSize * basePerPyung * (1 + styleRate + matRate);

    // Give min/max 5% range
    const min = Math.round((subtotal * 0.95) / 10000);
    const max = Math.round((subtotal * 1.05) / 10000);

    return { min, max };
  };

  const calculatedRange = calculateEstimate();

  const formatPrice = (valueInTenThousand: number) => {
    if (valueInTenThousand >= 10000) {
      const euk = Math.floor(valueInTenThousand / 10000);
      const remainder = valueInTenThousand % 10000;
      if (remainder === 0) return `${euk}억원`;
      return `${euk}억 ${remainder.toLocaleString()}만원`;
    }
    return `${valueInTenThousand.toLocaleString()}만원`;
  };

  // Transfer Estimator calculation into Contact Form
  const applyEstimateToForm = () => {
    setSpaceType(estSpaceType);
    setAreaSize(estSize);

    const styleObj = ESTIMATE_RULES[estSpaceType].styles.find((s) => s.id === estStyle);
    const matObj = ESTIMATE_RULES[estSpaceType].materials.find((m) => m.id === estMaterial);

    const presetMsg = `[스마트 견적기 자가 산출 데이터]\n- 공간 구분: ${
      estSpaceType === 'residential' ? '주거 공간' : '상업 공간'
    }\n- 시공 평수: ${estSize}평\n- 디자인 무드: ${styleObj?.name}\n- 마감 자재: ${
      matObj?.name
    }\n- 산정 예산 범위: 약 ${formatPrice(calculatedRange.min)} ~ ${formatPrice(calculatedRange.max)}\n\n세부 유선 상담 및 실측 방문 요청합니다.`;

    setMessage(presetMsg);
  };

  // Apply project style to form
  const applyProjectStyleToForm = (proj: Project) => {
    setSelectedProject(null);
    setSpaceType(proj.category);
    setMessage(
      `[시공 포트폴리오 스타일 문의]\n- 참조 프로젝트: ${proj.title} (${proj.area})\n- 주요 마감/콘셉트: ${proj.subtitle}\n\n위 포트폴리오와 유사한 분위기 및 맞춤 견적으로 유선 상담 요청합니다.`
    );
  };

  // Contact Phone Auto Formatting
  const handleContactChange = (e: ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/[^0-9]/g, '');
    if (raw.length > 11) raw = raw.slice(0, 11);

    let formatted = raw;
    if (raw.length > 3 && raw.length <= 7) {
      formatted = `${raw.slice(0, 3)}-${raw.slice(3)}`;
    } else if (raw.length > 7) {
      formatted = `${raw.slice(0, 3)}-${raw.slice(3, 7)}-${raw.slice(7)}`;
    }

    setContact(formatted);
    if (formErrors.contact) {
      setFormErrors((prev) => ({ ...prev, contact: '' }));
    }
  };

  // Handle Form Submission (Formspree + Mailto fallback)
  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const errors: { [key: string]: string } = {};
    if (!clientName.trim()) errors.clientName = '성함 또는 기업명을 입력해주세요.';
    if (!contact.trim() || contact.length < 10) errors.contact = '올바른 연락처(휴대폰 번호)를 입력해주세요.';
    if (!areaSize || Number(areaSize) <= 0) errors.areaSize = '예상 시공 평수를 1평 이상 입력해주세요.';
    if (!agreeTerms) errors.agreeTerms = '개인정보 수집 및 이용 동의가 필요합니다.';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    const newRequest: ConsultationRequest = {
      id: 'req-' + Date.now(),
      clientName: clientName.trim(),
      contact: contact.trim(),
      spaceType,
      areaSize: Number(areaSize),
      message: message.trim() || '추가 상세 설명 없음',
      createdAt: new Date().toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      }),
      budgetRange: `약 ${formatPrice(calculatedRange.min)} ~ ${formatPrice(calculatedRange.max)}`,
      status: 'unconfirmed'
    };

    const updated = [newRequest, ...consultations];
    setConsultations(updated);

    // Prepare Formspree & mailto
    const mailSubject = `[대경인테리어] 신규 견적 상담 신청서 (${clientName.trim()} 고객님)`;
    const mailBody = `안녕하세요. 대경인테리어 무료 상담 신청 내역입니다.\n\n1. 성함/기업명: ${clientName.trim()}\n2. 연락처: ${contact.trim()}\n3. 공간 구분: ${
      spaceType === 'residential' ? '주거 공간' : '상업 공간'
    }\n4. 시공 평수: ${areaSize}평 (${Math.round(Number(areaSize) * 3.3057)}㎡)\n5. 예상 견적 범위: 약 ${formatPrice(
      calculatedRange.min
    )} ~ ${formatPrice(calculatedRange.max)}\n6. 문의 상세 내용:\n${
      message.trim() || '없음'
    }\n\n- 신청 일시: ${newRequest.createdAt}`;

    try {
      await fetch('https://formspree.io/f/xykrjwjo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: clientName.trim(),
          contact: contact.trim(),
          spaceType: spaceType === 'residential' ? '주거 공간' : '상업 공간',
          areaSize: `${areaSize}평`,
          message: message.trim() || '없음',
          createdAt: newRequest.createdAt
        })
      });
    } catch (err) {
      console.warn('Formspree submission error, triggering mailto fallback:', err);
    }

    const mailtoUrl = `mailto:haksaon@nate.com?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;

    setLastMailtoUrl(mailtoUrl);
    window.location.href = mailtoUrl;

    setIsSubmitting(false);

    // Reset Form
    setClientName('');
    setContact('');
    setMessage('');
    setAgreeTerms(false);
    setFormErrors({});

    setShowSuccessModal(true);
  };

  // Cancel Request (Admin view / User local removal)
  const handleCancelRequest = (id: string) => {
    if (!isAdmin) {
      alert('상담 철회는 관리자 로그인 시에만 가능합니다.');
      return;
    }
    if (window.confirm('정말로 해당 상담 신청을 철회 및 삭제하시겠습니까?')) {
      const filtered = consultations.filter((item) => item.id !== id);
      setConsultations(filtered);
    }
  };

  // Admin Login
  const handleAdminLogin = (e: FormEvent) => {
    e.preventDefault();
    if (loginId.trim() === 'daekyung' && loginPw === adminPassword) {
      setIsAdmin(true);
      setShowLoginModal(false);
      setLoginError('');
      setLoginId('');
      setLoginPw('');
      setShowAdminModal(true);
    } else {
      setLoginError('아이디 또는 비밀번호가 일치하지 않습니다.');
    }
  };

  // Admin Logout
  const handleAdminLogout = () => {
    setIsAdmin(false);
    setShowAdminModal(false);
  };

  // Admin Change Password
  const handlePasswordChange = (e: FormEvent) => {
    e.preventDefault();
    setPwChangeError('');
    setPwChangeSuccess('');

    if (currentPw !== adminPassword) {
      setPwChangeError('현재 비밀번호가 일치하지 않습니다.');
      return;
    }
    if (newPw.length < 4) {
      setPwChangeError('새 비밀번호는 4자리 이상이어야 합니다.');
      return;
    }
    if (newPw !== confirmNewPw) {
      setPwChangeError('새 비밀번호와 확인용 비밀번호가 일치하지 않습니다.');
      return;
    }

    setAdminPassword(newPw);
    setPwChangeSuccess('관리자 비밀번호가 성공적으로 변경되었습니다!');
    setCurrentPw('');
    setNewPw('');
    setConfirmNewPw('');
  };

  // Preset Selection for Add Portfolio
  const handlePresetSelect = (idx: number, url: string) => {
    setNewProjSelectedPreset(idx);
    if (idx !== -1) {
      setNewProjCustomUrl(url);
    }
  };

  const handleCustomUrlChange = (url: string) => {
    setNewProjCustomUrl(url);
    setNewProjSelectedPreset(-1);
  };

  // Add Portfolio Submission
  const handleAddPortfolioSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPortfolioFormError('');

    if (!newProjTitle.trim()) {
      setPortfolioFormError('프로젝트 명을 입력해 주세요.');
      return;
    }
    if (!newProjSubtitle.trim()) {
      setPortfolioFormError('공간 디자인 콘셉트를 입력해 주세요.');
      return;
    }
    if (!newProjArea.trim()) {
      setPortfolioFormError('시공 면적을 입력해 주세요.');
      return;
    }
    if (!newProjLocation.trim()) {
      setPortfolioFormError('시공 위치를 입력해 주세요.');
      return;
    }

    let finalImageUrl = newProjCustomUrl.trim();
    if (newProjSelectedPreset >= 0 && newProjSelectedPreset < PRESET_PORTFOLIO_IMAGES.length) {
      finalImageUrl = PRESET_PORTFOLIO_IMAGES[newProjSelectedPreset].url;
    }

    if (!finalImageUrl) {
      setPortfolioFormError('프로젝트 대표 이미지를 선택하거나 URL을 입력해 주세요.');
      return;
    }

    const featureList = newProjFeatures.trim()
      ? newProjFeatures.split(',').map((f) => f.trim()).filter(Boolean)
      : ['프리미엄 인테리어 마감', '맞춤 공간 커스텀'];

    const newProject: Project = {
      id: `custom-proj-${Date.now()}`,
      title: newProjTitle.trim(),
      category: newProjCategory,
      imageUrl: finalImageUrl,
      subtitle: newProjSubtitle.trim(),
      area: newProjArea.trim(),
      location: newProjLocation.trim(),
      year: newProjYear.trim() || '2026',
      description:
        newProjDescription.trim() ||
        '대경인테리어 전문 시공팀이 입주 고객의 라이프스타일과 공간적 미학을 세심하게 결합하여 구축한 수동 등록 프로젝트 사례입니다.',
      features: featureList
    };

    setCustomProjects([newProject, ...customProjects]);

    // Reset Form
    setNewProjTitle('');
    setNewProjSubtitle('');
    setNewProjArea('');
    setNewProjLocation('');
    setNewProjFeatures('');
    setNewProjDescription('');
    setNewProjSelectedPreset(0);
    setNewProjCustomUrl(PRESET_PORTFOLIO_IMAGES[0].url);

    setShowAddPortfolioModal(false);
  };

  // Delete Custom Portfolio item
  const handleDeletePortfolio = (e: MouseEvent, id: string) => {
    e.stopPropagation();
    if (window.confirm('등록된 커스텀 포트폴리오 프로젝트를 삭제하시겠습니까?')) {
      const filtered = customProjects.filter((p) => p.id !== id);
      setCustomProjects(filtered);
    }
  };

  // Update Consultation Status
  const handleUpdateConsultationStatus = (id: string, status: ConsultationRequest['status']) => {
    const updated = consultations.map((item) => {
      if (item.id === id) {
        return { ...item, status };
      }
      return item;
    });
    setConsultations(updated);
  };

  const handleDeleteConsultation = (id: string) => {
    if (window.confirm('해당 상담 문의를 영구 삭제하시겠습니까?')) {
      const filtered = consultations.filter((item) => item.id !== id);
      setConsultations(filtered);
    }
  };

  return (
    <BrowserRouter>
      <ScrollToTop />

      <div className="min-h-screen bg-brand-charcoal text-white font-sans selection:bg-brand-gold selection:text-black antialiased relative">
        
        {/* Background Ambience Layer */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-brand-gold/3 blur-[180px] rounded-full" />
          <div className="absolute bottom-1/3 right-10 w-[600px] h-[600px] bg-brand-gold/3 blur-[200px] rounded-full" />
        </div>

        {/* Persistent Navigation Header */}
        <Header
          isScrolled={isScrolled}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          isAdmin={isAdmin}
          setShowLoginModal={setShowLoginModal}
          setShowAdminModal={setShowAdminModal}
          handleAdminLogout={handleAdminLogout}
        />

        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<HomePage setSelectedProject={setSelectedProject} />} />
            <Route path="/why-us" element={<WhyUsPage />} />
            <Route
              path="/portfolio"
              element={
                <PortfolioPage
                  filteredProjects={filteredProjects}
                  activeFilter={activeFilter}
                  setActiveFilter={setActiveFilter}
                  setSelectedProject={setSelectedProject}
                  isAdmin={isAdmin}
                  setShowAddPortfolioModal={setShowAddPortfolioModal}
                  setShowLoginModal={setShowLoginModal}
                  setLoginError={setLoginError}
                  handleDeletePortfolio={handleDeletePortfolio}
                />
              }
            />
            <Route
              path="/calculator"
              element={
                <CalculatorPage
                  estSpaceType={estSpaceType}
                  setEstSpaceType={setEstSpaceType}
                  estSize={estSize}
                  setEstSize={setEstSize}
                  estStyle={estStyle}
                  setEstStyle={setEstStyle}
                  estMaterial={estMaterial}
                  setEstMaterial={setEstMaterial}
                  calculatedRange={calculatedRange}
                  formatPrice={formatPrice}
                  applyEstimateToForm={applyEstimateToForm}
                />
              }
            />
            <Route
              path="/process"
              element={
                <ProcessPage
                  activeProcessStep={activeProcessStep}
                  setActiveProcessStep={setActiveProcessStep}
                />
              }
            />
            <Route path="/stats" element={<StatsPage />} />
            <Route
              path="/contact"
              element={
                <ContactPage
                  contactRef={contactRef}
                  clientName={clientName}
                  setClientName={setClientName}
                  contact={contact}
                  handleContactChange={handleContactChange}
                  spaceType={spaceType}
                  setSpaceType={setSpaceType}
                  areaSize={areaSize}
                  setAreaSize={setAreaSize}
                  message={message}
                  setMessage={setMessage}
                  agreeTerms={agreeTerms}
                  setAgreeTerms={setAgreeTerms}
                  formErrors={formErrors}
                  setFormErrors={setFormErrors}
                  isSubmitting={isSubmitting}
                  handleFormSubmit={handleFormSubmit}
                  showHistory={showHistory}
                  setShowHistory={setShowHistory}
                  consultations={consultations}
                  isAdmin={isAdmin}
                  handleCancelRequest={handleCancelRequest}
                  setShowPrivacyModal={setShowPrivacyModal}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Persistent Footer */}
        <Footer />

        {/* Modals */}
        <AdminLoginModal
          showLoginModal={showLoginModal}
          setShowLoginModal={setShowLoginModal}
          loginId={loginId}
          setLoginId={setLoginId}
          loginPw={loginPw}
          setLoginPw={setLoginPw}
          loginError={loginError}
          setLoginError={setLoginError}
          handleAdminLogin={handleAdminLogin}
        />

        <AdminPanelModal
          showAdminModal={showAdminModal}
          setShowAdminModal={setShowAdminModal}
          adminActiveTab={adminActiveTab}
          setAdminActiveTab={setAdminActiveTab}
          consultations={consultations}
          customProjects={customProjects}
          setShowAddPortfolioModal={setShowAddPortfolioModal}
          handleDeletePortfolio={handleDeletePortfolio}
          handleDeleteConsultation={handleDeleteConsultation}
          handleUpdateConsultationStatus={handleUpdateConsultationStatus}
          currentPw={currentPw}
          setCurrentPw={setCurrentPw}
          newPw={newPw}
          setNewPw={setNewPw}
          confirmNewPw={confirmNewPw}
          setConfirmNewPw={setConfirmNewPw}
          pwChangeError={pwChangeError}
          setPwChangeError={setPwChangeError}
          pwChangeSuccess={pwChangeSuccess}
          setPwChangeSuccess={setPwChangeSuccess}
          handlePasswordChange={handlePasswordChange}
        />

        <AddPortfolioModal
          showAddPortfolioModal={showAddPortfolioModal}
          setShowAddPortfolioModal={setShowAddPortfolioModal}
          newProjTitle={newProjTitle}
          setNewProjTitle={setNewProjTitle}
          newProjCategory={newProjCategory}
          setNewProjCategory={setNewProjCategory}
          newProjSubtitle={newProjSubtitle}
          setNewProjSubtitle={setNewProjSubtitle}
          newProjArea={newProjArea}
          setNewProjArea={setNewProjArea}
          newProjLocation={newProjLocation}
          setNewProjLocation={setNewProjLocation}
          newProjYear={newProjYear}
          setNewProjYear={setNewProjYear}
          newProjFeatures={newProjFeatures}
          setNewProjFeatures={setNewProjFeatures}
          newProjDescription={newProjDescription}
          setNewProjDescription={setNewProjDescription}
          newProjSelectedPreset={newProjSelectedPreset}
          newProjCustomUrl={newProjCustomUrl}
          PRESET_PORTFOLIO_IMAGES={PRESET_PORTFOLIO_IMAGES}
          handlePresetSelect={handlePresetSelect}
          handleCustomUrlChange={handleCustomUrlChange}
          portfolioFormError={portfolioFormError}
          handleAddPortfolioSubmit={handleAddPortfolioSubmit}
        />

        <ProjectDetailModal
          selectedProject={selectedProject}
          setSelectedProject={setSelectedProject}
          applyProjectStyleToForm={applyProjectStyleToForm}
        />

        <PrivacyPolicyModal
          showPrivacyModal={showPrivacyModal}
          setShowPrivacyModal={setShowPrivacyModal}
        />

        <SuccessModal
          showSuccessModal={showSuccessModal}
          setShowSuccessModal={setShowSuccessModal}
          lastMailtoUrl={lastMailtoUrl}
          setShowHistory={setShowHistory}
        />

      </div>
    </BrowserRouter>
  );
}
