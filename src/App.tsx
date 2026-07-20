/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, ChangeEvent, FormEvent, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Ruler,
  Clock,
  HeartHandshake,
  ChevronRight,
  X,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  ArrowRight,
  ChevronDown,
  Trash2,
  FileText,
  Building,
  Home,
  Calculator,
  ShieldCheck,
  CalendarDays,
  Menu,
  Info,
  Plus,
  Image as ImageIcon,
  MessageSquare,
  Users,
  PenTool,
  Hammer,
  Construction,
  Sparkles,
  Lock,
  Unlock,
  Settings,
  LogOut,
  Key,
  ShieldAlert
} from 'lucide-react';

import { Project, ConsultationRequest } from './types';
import { PROJECTS, CORE_VALUES, ESTIMATE_RULES, HERO_BACKGROUND } from './data';

const PRESET_PORTFOLIO_IMAGES = [
  { id: 'pres-1', label: '모던 리빙룸 (네이처)', url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800' },
  { id: 'pres-2', label: '럭셔리 마블 키친', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' },
  { id: 'pres-3', label: '따뜻한 원목 침실', url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800' },
  { id: 'pres-4', label: '호텔식 마블 욕실', url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800' },
  { id: 'pres-5', label: '유러피안 다이닝 바', url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800' },
  { id: 'pres-6', label: '크리에이티브 오피스', url: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800' }
];

const CONSTRUCTION_STEPS = [
  {
    step: '01',
    title: '문의 접수',
    subtitle: 'Inquiry & Match',
    description: '고객님의 고귀한 취향과 현장 요구 조건을 정밀 분석하여 최고의 맞춤 솔루션을 가이드할 전담 수석 디자이너를 매칭합니다.',
    badge: '최초 컨텍',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200',
    checkpoints: [
      '실시간 온라인 견적 신청 또는 대표번호 1:1 예약 접수',
      '영업일 기준 24시간 이내 전문 컨설턴트 1차 해피콜 및 기초 소통',
      '공간 용도 및 요구 예산 범위, 지향하는 콘셉트 1차 심층 분석'
    ],
    iconName: 'MessageSquare'
  },
  {
    step: '02',
    title: '정밀 상담 & 실측',
    subtitle: 'Consultation & Site Measure',
    description: '대표 디자이너가 현장을 직접 방문하여 레이저 실측을 전개하고, 수십 년 축적된 골조 지식으로 설비 요소를 심도 있게 검증합니다.',
    badge: '현장 실측',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200',
    checkpoints: [
      '현장 정밀 레이저 실측 및 설비 상태(누수, 크랙, 골조 등) 정밀 진단',
      '1:1 심층 상담을 통한 수납 형태, 선호 브랜드, 조명 기기 조율',
      '수도권 하이엔드 자재 샘플 북 제시 및 초기 디자인 방향성 협의'
    ],
    iconName: 'Users'
  },
  {
    step: '03',
    title: '도면 설계 & 3D 시뮬레이션',
    subtitle: 'Design Blueprint & 3D VR',
    description: '현실적인 3D 가상 렌더링 시안을 제공하여 조도, 동선, 마감재의 실제 어울림을 사전에 입체적으로 확인하고 세부 설계를 조율합니다.',
    badge: '작업과정 예시',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=1200',
    checkpoints: [
      '현실과 오차 없는 실사급 3D 그래픽 렌더링 시안 및 동선 체감',
      '스위치, 콘센트 위치까지 표기한 맞춤형 전기 배선 및 조도 입면도 제공',
      '세부 원가 자재 내역서 제공 및 안심 정찰제 계약 체결 (추가금 제로)'
    ],
    iconName: 'PenTool'
  },
  {
    step: '04',
    title: '보양 및 안전 철거',
    subtitle: 'Protection & Demolition',
    description: '안전 시공과 주민 피해 최소화를 위해 주민 동의 대행 및 고밀도 친환경 보양재 시공을 마친 후 정밀 해체를 진행합니다.',
    badge: '기초 공사',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200',
    checkpoints: [
      '해당 아파트 관리소 신고 및 입주민 서면 동의 절차 무상 대행',
      '공용 엘리베이터 및 바닥 고밀도 단열 보양재 꼼꼼한 마감 처리',
      '기존 골조 손상을 원천 배제한 친환경 무진동 저소음 정밀 철거'
    ],
    iconName: 'Hammer'
  },
  {
    step: '05',
    title: '프리미엄 책임 시공',
    subtitle: 'Premium Construction',
    description: '대경 직속 명장 기술진들이 1:1 직영 책임 감리 하에 정품 규격 자재와 친환경 부자재만을 고집하여 한 치의 오차 없이 시공을 수행합니다.',
    badge: '작업 진행',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200',
    checkpoints: [
      '인체 무해한 최고 등급 친환경 접착제 및 인증 원자재 100% 시공',
      '실시간 시공 현장 모니터링 및 카카오톡 당일 작업 진척 사진 브리핑',
      '현장 마스터 직영 감리 제도를 통한 하자 요인 사전 차단'
    ],
    iconName: 'Construction'
  },
  {
    step: '06',
    title: '준공 검수 & 인도',
    subtitle: 'Completion & Premium Care',
    description: '정밀 청소 및 베이크 아웃 처리로 유해 물질을 완전히 소멸한 후, 대표 디자이너와 함께 완벽한 최종 합동 검사를 마친 후 정식 인도합니다.',
    badge: '완료 및 보증',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1200',
    checkpoints: [
      '유해 배출 가스 완전 제거를 위한 고온 베이크 아웃 및 입주 정밀 청소',
      '고객님과 대표 디자이너 공동 최종 검수 및 작동 사용법 안내',
      '본사 정식 안심 2개년 무상 하자 보수(A/S) 전용 품질 보증서 발행'
    ],
    iconName: 'Sparkles'
  }
];

const renderProcessIcon = (name: string) => {
  switch (name) {
    case 'MessageSquare': return <MessageSquare className="w-5 h-5 shrink-0" />;
    case 'Users': return <Users className="w-5 h-5 shrink-0" />;
    case 'PenTool': return <PenTool className="w-5 h-5 shrink-0" />;
    case 'Hammer': return <Hammer className="w-5 h-5 shrink-0" />;
    case 'Construction': return <Construction className="w-5 h-5 shrink-0" />;
    case 'Sparkles': return <Sparkles className="w-5 h-5 shrink-0" />;
    default: return <Info className="w-5 h-5 shrink-0" />;
  }
};

export default function App() {
  // Admin authentication and password state
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('daekyeong_admin_logged_in') === 'true');
  const [adminPassword, setAdminPassword] = useState(() => localStorage.getItem('daekyeong_admin_password') || '1111');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminActiveTab, setAdminActiveTab] = useState<'password' | 'consultations' | 'portfolios'>('consultations');

  // Admin login inputs
  const [loginId, setLoginId] = useState('');
  const [loginPw, setLoginPw] = useState('');
  const [loginError, setLoginError] = useState('');

  // Admin password change inputs
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmNewPw, setConfirmNewPw] = useState('');
  const [pwChangeError, setPwChangeError] = useState('');
  const [pwChangeSuccess, setPwChangeSuccess] = useState('');

  const handleAdminLogin = (e: FormEvent) => {
    e.preventDefault();
    if (loginId.trim() !== 'daekyung') {
      setLoginError('아이디가 존재하지 않거나 일치하지 않습니다.');
      return;
    }
    if (loginPw !== adminPassword) {
      setLoginError('비밀번호가 올바르지 않습니다.');
      return;
    }
    
    setIsAdmin(true);
    localStorage.setItem('daekyeong_admin_logged_in', 'true');
    setLoginId('');
    setLoginPw('');
    setLoginError('');
    setShowLoginModal(false);
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('daekyeong_admin_logged_in');
  };

  const handlePasswordChange = (e: FormEvent) => {
    e.preventDefault();
    setPwChangeError('');
    setPwChangeSuccess('');

    if (currentPw !== adminPassword) {
      setPwChangeError('현재 비밀번호가 일치하지 않습니다.');
      return;
    }
    if (!newPw.trim()) {
      setPwChangeError('새 비밀번호를 입력해 주세요.');
      return;
    }
    if (newPw.length < 4) {
      setPwChangeError('비밀번호는 최소 4자 이상이어야 합니다.');
      return;
    }
    if (newPw !== confirmNewPw) {
      setPwChangeError('새 비밀번호와 비밀번호 확인이 일치하지 않습니다.');
      return;
    }

    setAdminPassword(newPw);
    localStorage.setItem('daekyeong_admin_password', newPw);
    setCurrentPw('');
    setNewPw('');
    setConfirmNewPw('');
    setPwChangeSuccess('비밀번호가 안전하게 변경되었습니다.');
  };

  const handleUpdateConsultationStatus = (id: string, newStatus: 'unconfirmed' | 'estimating' | 'contracted' | 'completed') => {
    const updated = consultations.map(item => {
      if (item.id === id) {
        return { ...item, status: newStatus };
      }
      return item;
    });
    saveConsultations(updated);
  };

  const handleDeleteConsultation = (id: string) => {
    if (confirm('이 상담 신청 내역을 시스템에서 영구히 삭제하시겠습니까?')) {
      const updated = consultations.filter(item => item.id !== id);
      saveConsultations(updated);
    }
  };

  // Navigation & Scroll states
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Portfolio states
  const [activeFilter, setActiveFilter] = useState<'all' | 'residential' | 'commercial'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Construction Process Active Step State
  const [activeProcessStep, setActiveProcessStep] = useState(0);

  // Custom User-created Portfolios States
  const [customProjects, setCustomProjects] = useState<Project[]>([]);
  const [showAddPortfolioModal, setShowAddPortfolioModal] = useState(false);
  
  // New Portfolio Form fields
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjCategory, setNewProjCategory] = useState<'residential' | 'commercial'>('residential');
  const [newProjSubtitle, setNewProjSubtitle] = useState('');
  const [newProjDescription, setNewProjDescription] = useState('');
  const [newProjArea, setNewProjArea] = useState('');
  const [newProjLocation, setNewProjLocation] = useState('');
  const [newProjYear, setNewProjYear] = useState(new Date().getFullYear().toString());
  const [newProjFeatures, setNewProjFeatures] = useState('');
  const [newProjImageUrl, setNewProjImageUrl] = useState(PRESET_PORTFOLIO_IMAGES[0].url);
  const [newProjSelectedPreset, setNewProjSelectedPreset] = useState(0); // Preset index, -1 for custom url
  const [newProjCustomUrl, setNewProjCustomUrl] = useState('');
  const [portfolioFormError, setPortfolioFormError] = useState('');

  // Load custom portfolios from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('daekyeong_custom_projects');
    if (stored) {
      setCustomProjects(JSON.parse(stored));
    }
  }, []);

  // Helper to save custom projects
  const saveCustomProjects = (updated: Project[]) => {
    localStorage.setItem('daekyeong_custom_projects', JSON.stringify(updated));
    setCustomProjects(updated);
  };

  const handlePresetSelect = (idx: number, url: string) => {
    setNewProjSelectedPreset(idx);
    if (idx !== -1) {
      setNewProjImageUrl(url);
    } else {
      setNewProjImageUrl(newProjCustomUrl || PRESET_PORTFOLIO_IMAGES[0].url);
    }
  };

  const handleCustomUrlChange = (url: string) => {
    setNewProjCustomUrl(url);
    if (newProjSelectedPreset === -1) {
      setNewProjImageUrl(url || PRESET_PORTFOLIO_IMAGES[0].url);
    }
  };

  const handleAddPortfolioSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim()) {
      setPortfolioFormError('프로젝트 명을 입력해 주세요.');
      return;
    }
    if (!newProjSubtitle.trim()) {
      setPortfolioFormError('공간 디자인 컨셉(부제목)을 입력해 주세요.');
      return;
    }
    if (!newProjArea.trim()) {
      setPortfolioFormError('시공 면적(예: 34평 또는 112㎡)을 입력해 주세요.');
      return;
    }
    if (!newProjLocation.trim()) {
      setPortfolioFormError('시공 위치를 입력해 주세요.');
      return;
    }

    const featureList = newProjFeatures
      ? newProjFeatures.split(',').map(f => f.trim()).filter(Boolean)
      : ['프리미엄 하이엔드 자재 시공', '히든 조명 및 전용 마감 연출'];

    const newProj: Project = {
      id: `custom-proj-${Date.now()}`,
      title: newProjTitle.trim(),
      category: newProjCategory,
      subtitle: newProjSubtitle.trim(),
      description: newProjDescription.trim() || `${newProjTitle}은(는) 고객님의 세밀한 일상과 격조 높은 취향을 담은 대경인테리어의 프리미엄 맞춤형 공간 솔루션입니다. 엄선된 친환경 명품 부자재와 전 공정 실시간 조율을 통하여 완성도 높게 마감되었습니다.`,
      area: newProjArea.trim(),
      location: newProjLocation.trim(),
      year: newProjYear.trim() || new Date().getFullYear().toString(),
      imageUrl: newProjImageUrl.trim() || PRESET_PORTFOLIO_IMAGES[0].url,
      features: featureList
    };

    const updated = [newProj, ...customProjects];
    saveCustomProjects(updated);

    // Reset Form
    setNewProjTitle('');
    setNewProjCategory('residential');
    setNewProjSubtitle('');
    setNewProjArea('');
    setNewProjLocation('');
    setNewProjYear(new Date().getFullYear().toString());
    setNewProjDescription('');
    setNewProjFeatures('');
    setNewProjImageUrl(PRESET_PORTFOLIO_IMAGES[0].url);
    setNewProjSelectedPreset(0);
    setNewProjCustomUrl('');
    setPortfolioFormError('');
    setShowAddPortfolioModal(false);
  };

  const handleDeletePortfolio = (e: MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('등록하신 포트폴리오를 삭제하시겠습니까? (이 작업은 되돌릴 수 없습니다)')) {
      const updated = customProjects.filter(p => p.id !== id);
      saveCustomProjects(updated);
      if (selectedProject?.id === id) {
        setSelectedProject(null);
      }
    }
  };

  // Estimator states
  const [estSpaceType, setEstSpaceType] = useState<'residential' | 'commercial'>('residential');
  const [estSize, setEstSize] = useState<number>(34); // Base default 34py
  const [estStyle, setEstStyle] = useState<string>('modern');
  const [estMaterial, setEstMaterial] = useState<string>('standard');
  const [calculatedRange, setCalculatedRange] = useState<{ min: number; max: number }>({ min: 0, max: 0 });

  // Contact form states
  const [clientName, setClientName] = useState('');
  const [contact, setContact] = useState('');
  const [spaceType, setSpaceType] = useState<'residential' | 'commercial'>('residential');
  const [areaSize, setAreaSize] = useState<number | ''>('');
  const [message, setMessage] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Submissions state
  const [consultations, setConsultations] = useState<ConsultationRequest[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [lastMailtoUrl, setLastMailtoUrl] = useState('');

  // Reference to contact section for scroll-to
  const contactRef = useRef<HTMLDivElement>(null);

  // Handle Scroll detection for high-fidelity header blur
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initialize and Seed Consultations in LocalStorage
  useEffect(() => {
    const stored = localStorage.getItem('daekyeong_consultations');
    if (stored) {
      setConsultations(JSON.parse(stored));
    } else {
      // Seed initial dummy consults for rich live demonstration
      const seedData: ConsultationRequest[] = [
        {
          id: 'seed-1',
          clientName: '김민준 (한남 클래식)',
          contact: '010-9482-1102',
          spaceType: 'residential',
          areaSize: 52,
          budgetRange: '약 1억 1,000만원 ~ 1억 3,000만원',
          message: '대치동 아델하우스 스타일의 은은한 오크 우드 마감과 자연스러운 레이아웃을 선호합니다. 침실 확장 공사와 라인 실린더 조명을 적용한 미니멀 인테리어를 원합니다.',
          createdAt: new Date(Date.now() - 3600000 * 24 * 2).toLocaleDateString('ko-KR'), // 2 days ago
          status: 'estimating'
        },
        {
          id: 'seed-2',
          clientName: '(주)오투미디어 오피스',
          contact: '02-553-9182',
          spaceType: 'commercial',
          areaSize: 85,
          budgetRange: '약 1억 6,000만원 ~ 1억 9,000만원',
          message: '청담동 테라스 라운지의 다크하고 무디한 톤을 빌린 미디어 제작 오피스 로비 인테리어 시공을 원합니다.',
          createdAt: new Date(Date.now() - 3600000 * 12).toLocaleDateString('ko-KR'), // 12 hours ago
          status: 'unconfirmed'
        }
      ];
      localStorage.setItem('daekyeong_consultations', JSON.stringify(seedData));
      setConsultations(seedData);
    }
  }, []);

  // Sync Consultations to LocalStorage when changed
  const saveConsultations = (updated: ConsultationRequest[]) => {
    localStorage.setItem('daekyeong_consultations', JSON.stringify(updated));
    setConsultations(updated);
  };

  // Live Estimate Price Calculation
  useEffect(() => {
    const rules = ESTIMATE_RULES[estSpaceType];
    const basePrice = rules.basePerPy;
    const styleObj = rules.styles.find(s => s.id === estStyle);
    const materialObj = rules.materials.find(m => m.id === estMaterial);

    const styleMultiplier = styleObj ? styleObj.multiplier : 1.0;
    const materialMultiplier = materialObj ? materialObj.multiplier : 1.0;

    const baseCost = basePrice * estSize * styleMultiplier * materialMultiplier;

    // Range: ±10% variation
    const min = Math.round((baseCost * 0.9) / 10000) * 10000;
    const max = Math.round((baseCost * 1.1) / 10000) * 10000;

    setCalculatedRange({ min, max });
  }, [estSpaceType, estSize, estStyle, estMaterial]);

  // Sync Estimator spaceType to Style/Material when SpaceType changes
  useEffect(() => {
    const rules = ESTIMATE_RULES[estSpaceType];
    setEstStyle(rules.styles[0].id);
    setEstMaterial(rules.materials[0].id);
  }, [estSpaceType]);

  // Helper: Format Korean Won elegantly (e.g. 1억 5,400만원 or 8,500만원)
  const formatPrice = (value: number) => {
    if (value >= 100000000) {
      const eok = Math.floor(value / 100000000);
      const man = Math.round((value % 100000000) / 10000);
      return `${eok}억 ${man > 0 ? `${man.toLocaleString()}만` : ''}원`;
    }
    const man = Math.round(value / 10000);
    return `${man.toLocaleString()}만 원`;
  };

  // Helper: Format Phone Number auto-hyphenation for Korean Standards
  const handleContactChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const clean = value.replace(/\D/g, '');
    let formatted = clean;

    if (clean.startsWith('02')) {
      // Seoul landline standard: 02-XXX(X)-XXXX
      if (clean.length > 2 && clean.length <= 5) {
        formatted = `02-${clean.slice(2)}`;
      } else if (clean.length > 5 && clean.length <= 9) {
        formatted = `02-${clean.slice(2, 5)}-${clean.slice(5)}`;
      } else if (clean.length > 9) {
        formatted = `02-${clean.slice(2, 6)}-${clean.slice(6, 10)}`;
      }
    } else {
      // General Mobile/National: 010-XXXX-XXXX
      if (clean.length > 3 && clean.length <= 7) {
        formatted = `${clean.slice(0, 3)}-${clean.slice(3)}`;
      } else if (clean.length > 7) {
        formatted = `${clean.slice(0, 3)}-${clean.slice(3, 7)}-${clean.slice(7, 11)}`;
      }
    }
    setContact(formatted);

    // Live error removal
    if (formErrors.contact) {
      setFormErrors(prev => ({ ...prev, contact: '' }));
    }
  };

  // Scroll smoothly to any target element
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  // Apply Estimate to Contact Form and scroll there
  const applyEstimateToForm = () => {
    const spaceTypeName = estSpaceType === 'residential' ? '주거 공간' : '상업 공간';
    const styleObj = ESTIMATE_RULES[estSpaceType].styles.find(s => s.id === estStyle);
    const materialObj = ESTIMATE_RULES[estSpaceType].materials.find(m => m.id === estMaterial);

    const desc = `[실시간 견적 자동 첨부]
공간 구분: ${spaceTypeName}
신청 면적: ${estSize}평 (${Math.round(estSize * 3.3057)}㎡)
스타일: ${styleObj ? styleObj.name : '모던'}
자재 등급: ${materialObj ? materialObj.name : '기본'}
예상 견적 범위: ${formatPrice(calculatedRange.min)} ~ ${formatPrice(calculatedRange.max)}

위 견적 정보를 기반으로 방문 실측 및 세부 상담 일정을 논의하고 싶습니다.`;

    setSpaceType(estSpaceType);
    setAreaSize(estSize);
    setMessage(desc);
    
    // Scroll to contact ref
    if (contactRef.current) {
      const offset = 85;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactRef.current.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Apply specific Project style to Contact Form
  const applyProjectStyleToForm = (proj: Project) => {
    const desc = `[시그니처 프로젝트 영감 첨부]
선택 프로젝트: ${proj.title} (${proj.subtitle})
지역/평수: ${proj.location} / ${proj.area}

해당 프로젝트의 공간 마감 처리, 수납 아이디어 및 전반적인 조도 디자인에 깊은 감명을 받았습니다. 이와 유사한 스타일 콘셉트로 맞춤 상담을 접수합니다.`;

    setSpaceType(proj.category);
    
    // Extract number from string, e.g. "74평" -> 74
    const areaNum = parseInt(proj.area.replace(/[^0-9]/g, ''), 10);
    setAreaSize(isNaN(areaNum) ? '' : areaNum);
    setMessage(desc);
    setSelectedProject(null); // Close modal

    // Scroll to contact form
    setTimeout(() => {
      if (contactRef.current) {
        const offset = 85;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = contactRef.current.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  // Form Validation
  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!clientName.trim()) {
      errors.clientName = '성함 또는 기업명을 입력해 주세요.';
    }
    
    const cleanPhone = contact.replace(/\D/g, '');
    if (!contact.trim()) {
      errors.contact = '연락처를 입력해 주세요.';
    } else if (cleanPhone.length < 9 || cleanPhone.length > 11) {
      errors.contact = '올바른 전화번호 형식이 아닙니다 (예: 010-1234-5678)';
    }

    if (!areaSize || isNaN(Number(areaSize)) || Number(areaSize) <= 0) {
      errors.areaSize = '시공 예상 평수를 1평 이상의 숫자로 입력해 주세요.';
    }

    if (!agreeTerms) {
      errors.agreeTerms = '개인정보 수집 및 동의에 체크해 주셔야 신청이 완료됩니다.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Submit Consultation Form
  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const budgetText = message.includes('예상 견적 범위:')
      ? message.split('예상 견적 범위:')[1].split('\n')[0].trim()
      : '상담 후 정밀 조율';

    const newRequest: ConsultationRequest = {
      id: `request-${Date.now()}`,
      clientName: clientName.trim(),
      contact: contact.trim(),
      spaceType,
      areaSize: Number(areaSize),
      budgetRange: budgetText,
      message: message.trim() || '세부 요건 유선 문의 요청',
      createdAt: new Date().toLocaleDateString('ko-KR'),
      status: 'unconfirmed'
    };

    // Construct mailto URL
    const mailtoSubject = `[대경인테리어] 신규 프리미엄 상담 신청 - ${newRequest.clientName}님`;
    const mailtoBody = `안녕하세요, 대경인테리어 프리미엄 상담 신청서가 아래와 같이 접수되었습니다.

[접수 정보]
- 성함/기업명: ${newRequest.clientName}
- 연락처: ${newRequest.contact}
- 공간 구분: ${newRequest.spaceType === 'residential' ? '주거 공간 (아파트/빌라)' : '상업 공간 (카페/오피스)'}
- 시공 예상 평수: ${newRequest.areaSize}평 (${Math.round(newRequest.areaSize * 3.3057)}㎡)
- 예측 견적 범위: ${newRequest.budgetRange}

[상세 요청사항]
${newRequest.message}

---
본 메일은 대경인테리어 프리미엄 예약 인트라넷 시스템을 통해 안전하게 암호화 작성 및 자동 발송 조율되었습니다.`;

    const mailtoUrlString = `mailto:haksaon@nate.com?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(mailtoBody)}`;
    setLastMailtoUrl(mailtoUrlString);

    // Post to Formspree endpoint for real email delivery & data collection
    try {
      const response = await fetch('https://formspree.io/f/xykrjwjo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          clientName: newRequest.clientName,
          contact: newRequest.contact,
          spaceType: newRequest.spaceType === 'residential' ? '주거 공간 (Residential)' : '상업 공간 (Commercial)',
          areaSize: `${newRequest.areaSize}평`,
          budgetRange: newRequest.budgetRange,
          message: newRequest.message,
          recipient: 'haksaon@nate.com',
          system: '대경인테리어 프리미엄 인트라넷'
        })
      });

      if (!response.ok) {
        throw new Error('Formspree response not ok');
      }
    } catch (err) {
      console.error('Formspree submission failed, falling back to mailto', err);
      // Fallback: If Formspree fails, try opening the mailto automatically
      try {
        window.location.href = mailtoUrlString;
      } catch (e2) {
        console.error('Mailto failed', e2);
      }
    }

    const updated = [newRequest, ...consultations];
    saveConsultations(updated);
    setIsSubmitting(false);
    setShowSuccessModal(true);

    // Reset Form fields
    setClientName('');
    setContact('');
    setAreaSize('');
    setMessage('');
    setAgreeTerms(false);
    setFormErrors({});
  };

  // Delete/Cancel request local helper
  const handleCancelRequest = (id: string) => {
    if (!isAdmin) return;
    if (confirm('신청하신 공간 컨설팅 예약을 철회하시겠습니까?')) {
      const updated = consultations.filter(item => item.id !== id);
      saveConsultations(updated);
    }
  };

  const combinedProjects = [...PROJECTS, ...customProjects];

  const filteredProjects = activeFilter === 'all'
    ? combinedProjects
    : combinedProjects.filter(p => p.category === activeFilter);

  return (
    <div className="font-sans text-white bg-brand-charcoal min-h-screen relative overflow-x-hidden selection:bg-brand-gold selection:text-black">
      
      {/* Dynamic Navigation Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled
            ? 'bg-brand-charcoal/85 backdrop-blur-md py-4 border-brand-border'
            : 'bg-transparent py-6 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2.5 group text-left cursor-pointer">
            <div className="w-8 h-8 rounded-sm bg-brand-gold flex items-center justify-center font-bold text-black text-xs tracking-widest group-hover:scale-105 transition-transform font-serif">
              DK
            </div>
            <div>
              <span className="font-serif font-bold text-lg tracking-tight group-hover:text-brand-gold transition-colors block leading-none">
                DAEKYUNG <span className="text-brand-gold font-serif">INTERIOR</span>
              </span>
              <span className="text-[8px] text-brand-text-muted tracking-[0.2em] uppercase mt-1.5 block font-sans">PREMIUM SPACE DESIGN</span>
            </div>
          </button>

          {/* Desktop Navigation links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('values')}
              className="text-sm font-medium hover:text-brand-gold transition-colors tracking-tight cursor-pointer"
            >
              Why Us
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="text-sm font-medium hover:text-brand-gold transition-colors tracking-tight cursor-pointer"
            >
              Signature Projects
            </button>
            <button
              onClick={() => scrollToSection('calculator')}
              className="text-sm font-medium hover:text-brand-gold transition-colors tracking-tight cursor-pointer"
            >
              실시간 견적기
            </button>
            <button
              onClick={() => scrollToSection('process')}
              className="text-sm font-medium hover:text-brand-gold transition-colors tracking-tight cursor-pointer"
            >
              시공 프로세스
            </button>
            <button
              onClick={() => scrollToSection('stats')}
              className="text-sm font-medium hover:text-brand-gold transition-colors tracking-tight cursor-pointer"
            >
              신뢰 지표
            </button>
            {isAdmin ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowAdminModal(true)}
                  className="px-3.5 py-1.5 rounded-sm border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-black font-semibold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center gap-1.5"
                >
                  <Settings className="w-3.5 h-3.5" />
                  어드민 관리
                </button>
                <button
                  onClick={handleAdminLogout}
                  className="px-3 py-1.5 rounded-sm text-red-400 hover:text-red-300 hover:bg-red-950/20 font-semibold text-xs transition-all cursor-pointer flex items-center gap-1"
                  title="로그아웃"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  로그아웃
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLoginModal(true)}
                className="text-sm font-medium hover:text-brand-gold text-brand-text-muted/80 transition-colors tracking-tight cursor-pointer flex items-center gap-1"
              >
                <Lock className="w-3.5 h-3.5 text-brand-gold/70" />
                관리자
              </button>
            )}
            <button
              onClick={() => scrollToSection('contact')}
              className="px-5 py-2 rounded-sm bg-brand-gold hover:bg-brand-gold-light text-black font-semibold text-xs tracking-wider uppercase transition-all duration-300 transform active:scale-95 cursor-pointer"
            >
              프로젝트 문의
            </button>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-brand-text-muted hover:text-brand-gold transition-colors focus:outline-none"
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
              className="absolute top-full left-0 right-0 bg-brand-surface border-b border-brand-border py-6 px-6 flex flex-col gap-4 md:hidden"
            >
              <button
                onClick={() => scrollToSection('values')}
                className="text-left py-2 font-medium border-b border-brand-border/50 text-brand-text-muted hover:text-brand-gold transition-colors"
              >
                Why Us
              </button>
              <button
                onClick={() => scrollToSection('portfolio')}
                className="text-left py-2 font-medium border-b border-brand-border/50 text-brand-text-muted hover:text-brand-gold transition-colors"
              >
                Signature Projects
              </button>
              <button
                onClick={() => scrollToSection('calculator')}
                className="text-left py-2 font-medium border-b border-brand-border/50 text-brand-text-muted hover:text-brand-gold transition-colors"
              >
                실시간 견적기
              </button>
              <button
                onClick={() => scrollToSection('process')}
                className="text-left py-2 font-medium border-b border-brand-border/50 text-brand-text-muted hover:text-brand-gold transition-colors"
              >
                시공 프로세스
              </button>
              <button
                onClick={() => scrollToSection('stats')}
                className="text-left py-2 font-medium border-b border-brand-border/50 text-brand-text-muted hover:text-brand-gold transition-colors"
              >
                신뢰 지표
              </button>
              
              {isAdmin ? (
                <>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setShowAdminModal(true);
                    }}
                    className="text-left py-2 font-medium border-b border-brand-border/50 text-brand-gold hover:text-brand-gold-light transition-colors flex items-center gap-2"
                  >
                    <Settings className="w-4 h-4 text-brand-gold" />
                    어드민 관리자 패널
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleAdminLogout();
                    }}
                    className="text-left py-2 font-medium border-b border-brand-border/50 text-red-400 hover:text-red-300 transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4 text-red-400" />
                    관리자 로그아웃
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setShowLoginModal(true);
                  }}
                  className="text-left py-2 font-medium border-b border-brand-border/50 text-brand-text-muted/80 hover:text-brand-gold transition-colors flex items-center gap-2"
                >
                  <Lock className="w-4 h-4 text-brand-gold/70" />
                  관리자 로그인
                </button>
              )}

              <button
                onClick={() => scrollToSection('contact')}
                className="w-full py-3 mt-2 rounded bg-brand-gold text-black font-semibold text-sm text-center"
              >
                프로젝트 문의하기
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        {/* Editorial Background Image with luxurious linear and radial shadows */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_BACKGROUND}
            alt="대경인테리어 프리미엄 공간 디자인"
            className="w-full h-full object-cover object-center scale-[1.02]"
            referrerPolicy="no-referrer"
          />
          {/* Subtle slow drift ambient animation */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/40 to-brand-charcoal/70" />
          <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 30%, rgba(18,18,18,0.85) 100%)" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          {/* Top category label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
            <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase font-sans">Premium Space Design</span>
            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-light mb-8 tracking-tight leading-[1.1] font-serif"
          >
            공간의 가치를<br />
            새롭게 <em className="text-brand-gold italic font-bold">조명하다</em>
            <div className="text-lg sm:text-xl font-sans font-semibold text-brand-gold tracking-[0.25em] uppercase mt-6">
              대경인테리어
            </div>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-base sm:text-lg text-brand-text-muted mb-12 max-w-lg font-light leading-relaxed"
          >
            15년 경력의 전문 시공팀과 감각적인 디자이너가 만나 당신의 일상과 비즈니스에 품격을 더하는 최고의 인테리어 솔루션을 제공합니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md"
          >
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto px-8 py-4 bg-brand-gold hover:bg-brand-gold-light text-black font-bold rounded-sm tracking-wider shadow-lg hover:shadow-brand-gold/20 hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              컨설팅 상담 신청
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/5 text-white font-medium rounded-sm tracking-wider border border-white/20 hover:border-brand-gold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              프로젝트 보기
            </button>
          </motion.div>
        </div>

        {/* Floating Mouse Animated Chevron */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="text-[9px] tracking-widest text-brand-text-muted uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            onClick={() => scrollToSection('values')}
            className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-colors cursor-pointer"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </div>
      </section>

      {/* Core Values Section */}
      <section id="values" className="bg-brand-charcoal py-24 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-3 block">OUR PHILOSOPHY</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Why <span className="text-brand-gold">대경인테리어</span>
            </h2>
            <div className="w-12 h-[1px] bg-brand-gold/60 mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CORE_VALUES.map((val, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group bg-brand-surface border border-brand-border hover:border-brand-gold/30 rounded-lg p-8 lg:p-10 transition-all duration-300 flex flex-col relative overflow-hidden shadow-xl"
              >
                {/* Subtle light glint behind values card */}
                <div className="absolute -right-16 -top-16 w-36 h-36 bg-brand-gold/5 blur-[50px] group-hover:bg-brand-gold/10 transition-colors" />

                <div className="mb-6 bg-brand-charcoal w-14 h-14 rounded-md border border-brand-border/80 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-black transition-all duration-300">
                  {index === 0 && <Ruler className="w-6 h-6 stroke-[1.5]" />}
                  {index === 1 && <Clock className="w-6 h-6 stroke-[1.5]" />}
                  {index === 2 && <HeartHandshake className="w-6 h-6 stroke-[1.5]" />}
                </div>

                <h3 className="text-xl font-bold mb-4 tracking-tight group-hover:text-brand-gold transition-colors">
                  {val.title}
                </h3>
                <p className="text-brand-text-muted text-sm leading-relaxed mb-6 flex-grow font-light">
                  {val.description}
                </p>

                {/* Micro bullet-points inside cards for informational thickness */}
                <div className="border-t border-brand-border/60 pt-4 mt-auto">
                  <ul className="space-y-2.5">
                    {val.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2 text-xs text-brand-text-muted">
                        <CheckCircle className="w-3.5 h-3.5 text-brand-gold/80 mt-0.5 shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="bg-brand-charcoal/95 py-24 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-3 block">PORTFOLIO</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Signature <span className="text-brand-gold">Projects</span>
              </h2>
            </div>
 
            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center w-full md:w-auto">
              {/* Premium filter segmented tab control */}
              <div className="flex p-1 bg-brand-surface rounded-md border border-brand-border self-start">
                {(['all', 'residential', 'commercial'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase rounded-sm transition-all duration-300 cursor-pointer ${
                      activeFilter === tab
                        ? 'bg-brand-gold text-black'
                        : 'text-brand-text-muted hover:text-white'
                    }`}
                  >
                    {tab === 'all' && '전체 공간'}
                    {tab === 'residential' && '주거 공간'}
                    {tab === 'commercial' && '상업 공간'}
                  </button>
                ))}
              </div>

              {/* Add Custom Portfolio Button - Admin Only */}
              {isAdmin ? (
                <button
                  onClick={() => setShowAddPortfolioModal(true)}
                  className="px-5 py-2.5 bg-brand-gold hover:bg-brand-gold-light text-black text-xs font-bold uppercase tracking-wider rounded shadow-md hover:shadow-brand-gold/15 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  포트폴리오 등록하기 (어드민)
                </button>
              ) : (
                <button
                  onClick={() => {
                    setShowLoginModal(true);
                    setLoginError('포트폴리오 등록 및 관리를 진행하려면 관리자 로그인이 필요합니다.');
                  }}
                  className="px-5 py-2.5 bg-brand-surface hover:bg-brand-charcoal border border-brand-border text-brand-text-muted hover:text-white text-xs font-bold uppercase tracking-wider rounded transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-brand-gold" />
                  포트폴리오 등록하기
                </button>
              )}
            </div>
          </div>
 
          {/* Staggered Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj, idx) => (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  onClick={() => setSelectedProject(proj)}
                  className="group bg-brand-surface border border-brand-border rounded-lg overflow-hidden cursor-pointer shadow-xl flex flex-col h-[420px] relative transition-transform duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:border-brand-gold/40"
                >
                  {/* Image container with sophisticated gradient overlay */}
                  <div className="relative w-full h-full overflow-hidden">
                    <img
                      src={proj.imageUrl}
                      alt={proj.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />
                    
                    {/* Hover detail reveal button */}
                    <div className="absolute top-4 right-4 bg-brand-charcoal/80 backdrop-blur-md border border-white/10 text-brand-gold text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      자세히 보기 +
                    </div>

                    {/* Trash Delete button for user custom portfolio items */}
                    {proj.id.startsWith('custom-proj-') && isAdmin && (
                      <button
                        onClick={(e) => handleDeletePortfolio(e, proj.id)}
                        className="absolute top-4 left-4 z-20 p-2.5 rounded-full bg-black/80 hover:bg-red-950 border border-red-500/30 hover:border-red-500 text-red-400 hover:text-red-300 transition-all duration-300 shadow-lg cursor-pointer"
                        title="포트폴리오 삭제"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
 
                  {/* Portfolio Card Details */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                    <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block mb-1">
                      {proj.category === 'residential' ? 'Residential' : 'Commercial'}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 group-hover:text-brand-gold transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-brand-text-muted font-light mb-3">
                      {proj.subtitle}
                    </p>
 
                    <div className="flex items-center gap-4 text-[11px] text-brand-text-muted/80 border-t border-brand-border/40 pt-3">
                      <span className="flex items-center gap-1">
                        <Ruler className="w-3 h-3 text-brand-gold" />
                        {proj.area}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-brand-gold" />
                        {proj.location}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Interactive Estimator / Interior Calculator */}
      <section id="calculator" className="bg-brand-surface py-24 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Explanatory text side */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block">DYNAMIC PLANNING</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                스마트 <span className="text-brand-gold">견적 예측기</span>
              </h2>
              <p className="text-brand-text-muted text-sm leading-relaxed font-light">
                방문 실측 전에 대략적인 예산 기준을 미리 계산해보세요. 공간 형태, 평형 크기, 그리고 마감 마스터 콘셉트와 사용 자재 등급을 반영하여 정직하고 체계적인 예산 범위를 실시간으로 도출합니다.
              </p>
              <div className="space-y-4 pt-4 border-t border-brand-border/60">
                <div className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">1</div>
                  <p className="text-xs text-brand-text-muted leading-snug">
                    <strong className="text-white">평당 기본 시공비 산출:</strong> 주거(평당 180만원), 상업(평당 150만원)을 기본으로 합니다.
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">2</div>
                  <p className="text-xs text-brand-text-muted leading-snug">
                    <strong className="text-white">콘셉트 마감 가산:</strong> 세부 무드 연출 기법에 따라 0%에서 25% 가중율이 적용됩니다.
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">3</div>
                  <p className="text-xs text-brand-text-muted leading-snug">
                    <strong className="text-white">정직한 견적 적용:</strong> 산정된 가견적은 터치 한 번으로 공식 상담 양식에 자동 첨부할 수 있습니다.
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive widget side */}
            <div className="lg:col-span-7 bg-brand-charcoal border border-brand-border rounded-xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-3xl rounded-full" />
              
              <div className="space-y-6">
                
                {/* 1. Space Type toggle */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted block mb-3">1. 공간 유형 선택</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setEstSpaceType('residential')}
                      className={`py-3 px-4 rounded border flex items-center justify-center gap-2.5 text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer ${
                        estSpaceType === 'residential'
                          ? 'bg-brand-gold/10 border-brand-gold text-brand-gold'
                          : 'border-brand-border bg-brand-surface text-brand-text-muted hover:text-white'
                      }`}
                    >
                      <Home className="w-4 h-4" />
                      주거 공간 (아파트/빌라)
                    </button>
                    <button
                      onClick={() => setEstSpaceType('commercial')}
                      className={`py-3 px-4 rounded border flex items-center justify-center gap-2.5 text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer ${
                        estSpaceType === 'commercial'
                          ? 'bg-brand-gold/10 border-brand-gold text-brand-gold'
                          : 'border-brand-border bg-brand-surface text-brand-text-muted hover:text-white'
                      }`}
                    >
                      <Building className="w-4 h-4" />
                      상업 공간 (카페/오피스)
                    </button>
                  </div>
                </div>

                {/* 2. Slider for pyung */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted">2. 예상 시공 면적</label>
                    <span className="text-sm font-bold text-brand-gold bg-brand-gold/10 px-2.5 py-1 rounded">
                      {estSize}평 <span className="text-[10px] text-brand-text-muted/80 ml-1">({Math.round(estSize * 3.3057)}㎡)</span>
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="150"
                    value={estSize}
                    onChange={(e) => setEstSize(Number(e.target.value))}
                    className="w-full accent-brand-gold bg-brand-surface h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-brand-text-muted mt-2">
                    <span>10평 (33㎡)</span>
                    <span>50평 (165㎡)</span>
                    <span>100평 (330㎡)</span>
                    <span>150평 (495㎡)</span>
                  </div>
                </div>

                {/* 3. Dropdowns or radio cards for styles & materials */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted block mb-2">3. 인테리어 분위기 콘셉트</label>
                    <select
                      value={estStyle}
                      onChange={(e) => setEstStyle(e.target.value)}
                      className="w-full bg-brand-surface border border-brand-border rounded px-3 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
                    >
                      {ESTIMATE_RULES[estSpaceType].styles.map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-text-muted block mb-2">4. 시공 자재 마감 등급</label>
                    <select
                      value={estMaterial}
                      onChange={(e) => setEstMaterial(e.target.value)}
                      className="w-full bg-brand-surface border border-brand-border rounded px-3 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
                    >
                      {ESTIMATE_RULES[estSpaceType].materials.map(m => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Result Block with rich styling */}
                <div className="bg-brand-surface border border-brand-border rounded-lg p-5 mt-6 text-center">
                  <span className="text-[10px] font-bold tracking-widest text-brand-text-muted uppercase block mb-1">
                    ESTIMATED RANGE
                  </span>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-brand-gold tracking-tight mb-2">
                    {formatPrice(calculatedRange.min)} ~ {formatPrice(calculatedRange.max)}
                  </div>
                  <p className="text-[10px] text-brand-text-muted/80 leading-normal max-w-sm mx-auto">
                    * 위 금액은 마감 사양에 따른 가견적으로 정밀 실측, 가구 빌트인 세부 기기 및 철거 공사 조건에 따라 소폭 조율될 수 있습니다. (부가세 별도)
                  </p>
                </div>

                <button
                  onClick={applyEstimateToForm}
                  className="w-full py-4 bg-brand-gold hover:bg-brand-gold-light text-black font-bold rounded text-xs tracking-wider uppercase transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calculator className="w-4 h-4" />
                  이 가견적서로 직접 상담 신청하기
                </button>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Premium Construction Process Section */}
      <section id="process" className="bg-brand-charcoal py-24 border-t border-brand-border relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/5 blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-bold tracking-[0.25em] text-brand-gold uppercase block mb-3">
              PREMIUM PROCESS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-serif mb-4">
              신뢰를 짓는 <span className="text-brand-gold font-serif">시공 프로세스</span>
            </h2>
            <p className="text-brand-text-muted text-sm font-light leading-relaxed">
              첫 만남의 설렘부터 완벽한 인도와 철저한 사후 보증까지, 대경인테리어의 투명하고 체계적인 6단계 명품 시공 과정을 한눈에 확인해 보세요.
            </p>
          </div>

          {/* Stepper Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Left: Step Stepper Navigation (col-span-5) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4 text-left">
              <div className="space-y-3">
                {CONSTRUCTION_STEPS.map((step, idx) => {
                  const isActive = activeProcessStep === idx;
                  return (
                    <motion.button
                      key={step.step}
                      onClick={() => setActiveProcessStep(idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 cursor-pointer relative overflow-hidden group ${
                        isActive
                          ? 'bg-brand-surface border-brand-gold/80 shadow-lg shadow-brand-gold/5'
                          : 'bg-brand-surface/40 border-brand-border/60 hover:border-brand-gold/30 hover:bg-brand-surface/70'
                      }`}
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    >
                      {/* Active indicator line */}
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicatorLine"
                          className="absolute left-0 top-0 bottom-0 w-1 bg-brand-gold"
                        />
                      )}

                      {/* Step Number with visual glow */}
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-mono font-bold text-sm shrink-0 transition-all ${
                        isActive
                          ? 'bg-brand-gold text-black'
                          : 'bg-brand-charcoal text-brand-text-muted/80 group-hover:text-brand-gold'
                      }`}>
                        {step.step}
                      </div>

                      {/* Step Title & Brief Subtitle */}
                      <div className="flex-grow">
                        <div className="flex items-center gap-2">
                          <h4 className={`font-bold text-sm tracking-tight transition-colors ${
                            isActive ? 'text-brand-gold' : 'text-white/90 group-hover:text-white'
                          }`}>
                            {step.title}
                          </h4>
                          <span className="text-[9px] px-2 py-0.5 rounded-full bg-brand-charcoal/80 border border-brand-border text-brand-text-muted text-center leading-none">
                            {step.badge}
                          </span>
                        </div>
                        <p className="text-[10px] text-brand-text-muted mt-1 uppercase tracking-widest font-mono">
                          {step.subtitle}
                        </p>
                      </div>

                      {/* Icon */}
                      <div className={`shrink-0 transition-colors ${
                        isActive ? 'text-brand-gold' : 'text-brand-text-muted/40 group-hover:text-brand-text-muted'
                      }`}>
                        {renderProcessIcon(step.iconName)}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Instant action button in stepper to request consulting directly */}
              <div className="p-6 bg-brand-surface border border-brand-border rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 relative overflow-hidden">
                <div className="absolute right-0 bottom-0 w-24 h-24 bg-brand-gold/5 blur-2xl pointer-events-none" />
                <div className="text-left">
                  <h5 className="text-xs font-bold text-brand-gold uppercase tracking-wider">PROCESS DIRECT INQUIRY</h5>
                  <p className="text-xs text-white/95 mt-1 font-semibold">이 단계에 맞춰 프리미엄 상담을 예약해 보세요.</p>
                  <p className="text-[10px] text-brand-text-muted mt-0.5">상담, 설계, 실측 무료 특전 제공 중</p>
                </div>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-4 py-2.5 bg-brand-gold hover:bg-brand-gold-light text-black text-xs font-bold rounded flex items-center gap-1.5 shrink-0 transition-all shadow shadow-brand-gold/10 cursor-pointer uppercase tracking-wider"
                >
                  상담 신청하기
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right: Detailed Content Showcase (col-span-7) */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProcessStep}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="bg-brand-surface border border-brand-border rounded-xl overflow-hidden shadow-2xl h-full flex flex-col justify-between"
                >
                  {/* Step Image */}
                  <div className="relative h-[220px] sm:h-[280px] w-full shrink-0 overflow-hidden">
                    <img
                      src={CONSTRUCTION_STEPS[activeProcessStep].image}
                      alt={CONSTRUCTION_STEPS[activeProcessStep].title}
                      className="w-full h-full object-cover object-center transition-transform duration-1000 scale-100 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-surface via-brand-surface/40 to-black/40" />
                    <div className="absolute top-4 left-4 bg-brand-gold text-black font-mono font-bold text-xs px-3 py-1.5 rounded shadow">
                      STEP {CONSTRUCTION_STEPS[activeProcessStep].step}
                    </div>
                  </div>

                  {/* Step Description */}
                  <div className="p-6 sm:p-8 flex-grow space-y-6 text-left">
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block mb-1">
                        {CONSTRUCTION_STEPS[activeProcessStep].subtitle}
                      </span>
                      <h3 className="text-2xl font-bold tracking-tight text-white font-serif">
                        {CONSTRUCTION_STEPS[activeProcessStep].title}
                      </h3>
                      <p className="text-brand-text-muted text-sm mt-3 leading-relaxed font-light">
                        {CONSTRUCTION_STEPS[activeProcessStep].description}
                      </p>
                    </div>

                    {/* Step Checkpoints */}
                    <div className="space-y-3.5 pt-5 border-t border-brand-border/60">
                      <h4 className="text-xs font-semibold text-brand-gold uppercase tracking-wider flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5" />
                        주요 핵심 공정 및 체크리스트
                      </h4>
                      <ul className="space-y-3">
                        {CONSTRUCTION_STEPS[activeProcessStep].checkpoints.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-3 text-xs text-white/90 font-light leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Interactive Status Indicator bar */}
                  <div className="px-6 py-4 bg-brand-charcoal/50 border-t border-brand-border/50 flex justify-between items-center text-[10px] text-brand-text-muted font-mono shrink-0">
                    <span>STATUS: ACTIVE DISCOVERY</span>
                    <div className="flex items-center gap-1">
                      {CONSTRUCTION_STEPS.map((_, dotIdx) => (
                        <div
                          key={dotIdx}
                          className={`w-1.5 h-1.5 rounded-full transition-all ${
                            activeProcessStep === dotIdx ? 'bg-brand-gold scale-125' : 'bg-brand-border/60'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Factors / Stats Section */}
      <section id="stats" className="bg-brand-charcoal py-24 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-brand-surface border border-brand-border rounded-xl p-10 lg:p-14 shadow-2xl relative overflow-hidden">
            
            {/* Background design accents */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-brand-gold/5 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-brand-gold/5 blur-3xl" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative z-10 divider-x divide-brand-border">
              
              <div className="space-y-4">
                <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block">COMPLETED WORKS</span>
                <div className="text-5xl sm:text-6xl font-normal text-brand-gold tracking-tight font-serif">500+</div>
                <h4 className="text-base font-semibold">완료된 프로젝트 건수</h4>
                <p className="text-xs text-brand-text-muted max-w-xs mx-auto leading-relaxed font-light">
                  지난 15년간 수도권 하이엔드 단지 주거 공간 및 프리미엄 카페, 오피스 인테리어 500건 이상을 안전 무사고 시공 완료했습니다.
                </p>
              </div>

              <div className="space-y-4 border-y md:border-y-0 md:border-x border-brand-border/60 py-8 md:py-0">
                <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block">CLIENT SATISFACTION</span>
                <div className="text-5xl sm:text-6xl font-normal text-brand-gold tracking-tight font-serif">98%</div>
                <h4 className="text-base font-semibold">하자 불만 제로 고객 만족도</h4>
                <p className="text-xs text-brand-text-muted max-w-xs mx-auto leading-relaxed font-light">
                  정찰제 시공을 근본으로 자재 속임 제로, 실시간 시공 일지 공유를 통해 평점 높은 만족도와 강력한 지인 추천율을 증명합니다.
                </p>
              </div>

              <div className="space-y-4">
                <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block">PROFESSIONAL YEARS</span>
                <div className="text-5xl sm:text-6xl font-normal text-brand-gold tracking-tight font-serif">15년</div>
                <h4 className="text-base font-semibold">전공 경력 인테리어 베테랑</h4>
                <p className="text-xs text-brand-text-muted max-w-xs mx-auto leading-relaxed font-light">
                  대표 디자이너를 필두로 현장 각 공정별 숙련 기술진과의 장기 파트너십 구축을 통해 완성도 높은 하자보수 책임을 자부합니다.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} id="contact" className="bg-brand-charcoal py-24 border-t border-brand-border">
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
            <div className="lg:col-span-8 bg-brand-surface border border-brand-border rounded-xl p-8 lg:p-10 shadow-2xl relative">
              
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

      {/* Elegant Footer */}
      <footer className="bg-brand-charcoal border-t border-brand-border/80 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-8">
          
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex flex-col items-center gap-1 group mx-auto cursor-pointer">
            <div className="w-10 h-10 rounded-sm bg-brand-gold flex items-center justify-center font-bold text-black tracking-widest group-hover:scale-105 transition-transform">
              DK
            </div>
            <span className="font-bold text-base tracking-tight text-white group-hover:text-brand-gold transition-colors mt-2">대경인테리어</span>
          </button>

          <p className="text-xs text-brand-text-muted max-w-lg mx-auto leading-relaxed font-light">
            대경인테리어는 최정상 하이엔드 인테리어 마감 시공과 건축 설계 디렉팅을 지원합니다. 주거의 편안함부터 비즈니스 가치 창출을 위한 조명 연출까지, 디자이너 전담 마스터 제도를 바탕으로 한 차원 높은 완성도를 증명해 보이겠습니다.
          </p>

          <div className="border-t border-brand-border/60 max-w-4xl mx-auto pt-8">
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-[11px] text-brand-text-muted leading-relaxed font-light">
              <span>상호: 대경인테리어</span>
              <span>대표디자이너: 손대경</span>
              <span>사업자등록번호: 120-12-34567</span>
              <span>대표전화: 1688-0000</span>
              <span>본사: 서울특별시 강남구 학동로 123-45 (논현동)</span>
            </div>
            <p className="text-[10px] text-brand-text-muted/60 mt-6 font-light">
              &copy; {new Date().getFullYear()} 대경인테리어. All Rights Reserved. Designed for premium interior spaces.
            </p>
          </div>

        </div>
      </footer>

      {/* Portfolio Project Detail Modal Showcase */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-brand-charcoal/80 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="relative w-full max-w-4xl bg-brand-surface border border-brand-border rounded-xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
            >
              {/* Image banner inside Modal */}
              <div className="relative w-full h-[240px] sm:h-[350px] shrink-0">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-surface via-transparent to-black/50" />
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-brand-charcoal/80 border border-white/10 text-brand-text-muted hover:text-white transition-colors focus:outline-none cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase bg-brand-charcoal/90 px-2.5 py-1 rounded-sm">
                    {selectedProject.category === 'residential' ? 'Residential Design' : 'Commercial Design'}
                  </span>
                  <h3 className="text-2xl sm:text-3.5xl font-bold tracking-tight text-white mt-3">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Modal Scrolling Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-grow">
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded bg-brand-charcoal border border-brand-border text-center">
                  <div>
                    <span className="text-[10px] text-brand-text-muted block uppercase tracking-wider mb-1">구분</span>
                    <span className="text-xs font-bold text-white">
                      {selectedProject.category === 'residential' ? '주거 인테리어' : '상업 인테리어'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-brand-text-muted block uppercase tracking-wider mb-1">시공 면적</span>
                    <span className="text-xs font-bold text-white">{selectedProject.area}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-brand-text-muted block uppercase tracking-wider mb-1">시공 위치</span>
                    <span className="text-xs font-bold text-white">{selectedProject.location}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-brand-text-muted block uppercase tracking-wider mb-1">완공 연도</span>
                    <span className="text-xs font-bold text-white">{selectedProject.year}년</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-brand-gold uppercase tracking-wider">PROJECT OVERVIEW</h4>
                  <p className="text-sm text-brand-text-muted leading-relaxed font-light whitespace-pre-wrap">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-brand-gold uppercase tracking-wider">KEY FEATURES & MATERIALS</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {selectedProject.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-brand-text-muted">
                        <CheckCircle className="w-4 h-4 text-brand-gold mt-0.5 shrink-0" />
                        <span className="leading-normal">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to action at modal bottom */}
                <div className="pt-6 border-t border-brand-border/60 flex flex-col sm:flex-row gap-4 justify-between items-center">
                  <div className="text-center sm:text-left">
                    <h5 className="text-xs font-bold">이 프로젝트 스타일에 영감을 받으셨나요?</h5>
                    <p className="text-[11px] text-brand-text-muted mt-1 font-light">가벼운 정보가 기록된 맞춤 견적 신청 양식을 즉각 적용합니다.</p>
                  </div>
                  <button
                    onClick={() => applyProjectStyleToForm(selectedProject)}
                    className="w-full sm:w-auto px-6 py-3.5 bg-brand-gold hover:bg-brand-gold-light text-black font-bold text-xs tracking-wider uppercase rounded-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    이 스타일 콘셉트로 맞춤 상담 접수
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Request Success Modal Dialog */}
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

      {/* Privacy Policy Detailed Modal */}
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

              <div className="bg-brand-charcoal rounded p-4 text-[11px] text-brand-text-muted/90 h-64 overflow-y-auto space-y-3 font-light leading-relaxed">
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

      {/* Custom Portfolio Register Modal */}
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

      {/* Admin Login Modal */}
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

      {/* Admin Panel Modal */}
      <AnimatePresence>
        {showAdminModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowAdminModal(false);
                setPwChangeError('');
                setPwChangeSuccess('');
                setCurrentPw('');
                setNewPw('');
                setConfirmNewPw('');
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
                    setPwChangeError('');
                    setPwChangeSuccess('');
                    setCurrentPw('');
                    setNewPw('');
                    setConfirmNewPw('');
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
                    setPwChangeError('');
                    setPwChangeSuccess('');
                    setCurrentPw('');
                    setNewPw('');
                    setConfirmNewPw('');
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

    </div>
  );
}
