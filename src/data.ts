/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project } from './types';

// Referencing our high-quality custom generated images via ESModule imports so they compile and build correctly for production
import HERO_BACKGROUND_IMG from './assets/images/hero_interior_1784522533653.jpg';
import resImgImg from './assets/images/residential_interior_1784522546879.jpg';
import comImgImg from './assets/images/commercial_interior_1784522560400.jpg';

export const HERO_BACKGROUND = HERO_BACKGROUND_IMG;
const resImg = resImgImg;
const comImg = comImgImg;

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: '한남 더 힐 펜트하우스',
    category: 'residential',
    subtitle: '모던 하이엔드 주거 공간',
    description: '구조적인 세련됨과 따뜻함이 결합된 하이엔드 펜트하우스입니다. 천연석 대리석 마감재와 브라스 하드웨어 디테일을 결합하여 고품격 거주 환경을 설계했습니다. 매끄럽게 연결되는 거실과 리빙 스페이스, 수입 가구 및 빌트인 주방 기구와 완벽히 융화되는 가구 배치 및 조명 제어가 특징입니다.',
    area: '244㎡ (74평)',
    location: '서울시 용산구 한남동',
    year: '2025',
    imageUrl: resImg,
    features: [
      '천연 대리석 리빙 크레덴자 및 벽면 마감',
      '숨겨진 마그네틱 라인 조명 및 간접조명 솔루션',
      '최고급 이탈리아 수입 목재 바닥재',
      '완벽히 통합된 히든 도어 공법'
    ]
  },
  {
    id: 'proj-2',
    title: '대치동 아델하우스',
    category: 'residential',
    subtitle: '자연주의 미니멀 하우스',
    description: '도심 속에서 휴식을 줄 수 있는 동양적 미니멀리즘과 자연주의 소재의 만남입니다. 천연 목재 무늬목과 규조토 칠 마감으로 친환경적이면서도 깊이 있는 질감을 연출하였으며, 간결한 수평선 라인을 강조해 더 넓고 편안한 시야감을 제공합니다.',
    area: '171㎡ (52평)',
    location: '서울시 강남구 대치동',
    year: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
    features: [
      '천연 오크 원목 무늬목 가구 제작',
      '벽면 프리미엄 규조토 친환경 마감',
      '라인 실린더 조명을 이용한 미니멀 조도 조절',
      '레이아웃 변경을 통한 수납 극대화 설계'
    ]
  },
  {
    id: 'proj-3',
    title: '청담 마크 테라스 라운지',
    category: 'commercial',
    subtitle: '프리미엄 다이닝 바 & 라운지',
    description: '심야의 안락함과 품격을 전하는 다크 톤의 럭셔리 라운지 공간입니다. 거친 질감의 슬레이트 석재와 매끄러운 브론즈 디테일의 대조를 통해 공간의 드라마틱한 긴장감을 이끌어 냈으며, 오디오 하이엔드 사운드 디퓨징 설계까지 통합한 상업 공간 인테리어의 정수를 보여줍니다.',
    area: '280㎡ (85평)',
    location: '서울시 강남구 청담동',
    year: '2024',
    imageUrl: comImg,
    features: [
      '핸드메이드 브론즈 및 황동 마감 카운터',
      '고성능 음향 디퓨징 패널 통합 설계',
      '비대칭 공간 분할과 개별 프라이빗 파티션',
      '스마트 제어 가능한 맞춤형 무드 LED 시스템'
    ]
  },
  {
    id: 'proj-4',
    title: '여의도 메리츠 프라이빗 뱅킹 센터',
    category: 'commercial',
    subtitle: '신뢰를 주는 모던 클래식 오피스',
    description: '고객에게 깊은 신뢰와 안정감을 전달하는 금융 VIP 비즈니스 라운지 및 집무 공간입니다. 다크 아메리칸 월넛의 중후함과 모던한 유리 프레임워크를 조화시켜 품위와 투명함을 동시에 살린 오피스 레이아웃을 완성했습니다.',
    area: '396㎡ (120평)',
    location: '서울시 영등포구 여의도동',
    year: '2024',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    features: [
      '다크 아메리칸 월넛 천연 베니어 마감',
      '더블 글레이징 방음 유리 월 설비',
      '피로도를 줄이는 5000K 고연색성 스마트 에코 조명',
      'VIP 고객용 전용 맞춤 라운지 인클로저'
    ]
  }
];

export const CORE_VALUES = [
  {
    title: '정밀한 공간 설계',
    description: '오랜 현장 경험과 노하우를 바탕으로, 구조적인 안전성 확보와 디자이너의 미학적 직관이 결합된 입체적인 공간 솔루션을 제안합니다.',
    details: [
      '3D 시뮬레이션을 통한 가상 공간 검증',
      '최적의 동선을 고려한 맞춤형 수납 & 구조 배치',
      '하자 없는 마감과 안전한 설비 기본 구축'
    ]
  },
  {
    title: '철저한 공정 관리',
    description: '시간과 예산은 신뢰의 기본입니다. 투명한 실시간 공정 공유와 정품 자재 사용 준수를 원칙으로 하여, 오차 없는 시공 서비스를 완성합니다.',
    details: [
      '매일 이루어지는 공정별 체크리스트 공유',
      '친환경 마크를 획득한 검증된 시공 부자재 채용',
      '예산 오버 없는 정찰제 계약 원칙 준수'
    ]
  },
  {
    title: '맞춤형 사후 케어',
    description: '시공은 완성이 아닌 시작입니다. 대경인테리어는 시공이 끝난 후에도 즉각적이고 정직한 사후 관리 시스템을 운영하여 만족을 유지해 드립니다.',
    details: [
      '신속한 하자보수 접수 및 24시간 피드백',
      '무상 하자보수 보증서 발급',
      '공간 진단 및 계절별 관리 가이드 안내'
    ]
  }
];

export const CONSTRUCTION_STEPS = [
  {
    step: '01',
    title: '사전 상담 및 현장 실측',
    subtitle: 'CONSULTATION & SITE SURVEY',
    description: '고객님의 세부 요구사항과 거주/사업 목적을 경청하고, 현장을 직접 방문하여 레이아웃 및 구체적인 치수를 정밀 측정합니다.',
    badge: '무료 진행',
    iconName: 'MessageSquare',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    checkpoints: [
      '고객 요구사항 및 라이프스타일 심층 인터뷰',
      '현장 구조, 단열, 내력벽 및 배관 시설 정밀 진단',
      '초기 가견적 범위 및 주요 예산안 가이드라인 제시'
    ]
  },
  {
    step: '02',
    title: '디자인 기획 및 3D 모델링',
    subtitle: 'DESIGN & 3D VISUALIZATION',
    description: '공간의 미학적 무드와 동선을 반영한 맞춤 레이아웃안을 수립하고, 3D 랜더링 시뮬레이션을 통해 시공 후의 모습을 미리 입체적으로 검증합니다.',
    badge: '1:1 맞춤 제안',
    iconName: 'PenTool',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800',
    checkpoints: [
      '3D 랜더링 시뮬레이션을 통한 마감재 무드 확인',
      '수납, 조명 라인 및 가구 배치 도면 확정',
      '공정별 자재 샘플북 구성 및 질감 비교 검토'
    ]
  },
  {
    step: '03',
    title: '정찰제 확정 견적 및 계약',
    subtitle: 'TRANSPARENT CONTRACT',
    description: '공정별 상세 단가와 정품 자재 명세를 명확히 기재한 정찰제 견적서를 바탕으로 오차 없는 투명한 계약을 체결합니다.',
    badge: '투명 정찰제',
    iconName: 'Users',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    checkpoints: [
      '추가금 발생을 차단하는 자재별 내역서 표준화',
      '공정별 정밀 시공 일정표(Gantt Chart) 제공',
      '하자보수 무상 보증 약관 및 이행 보증 계약 체결'
    ]
  },
  {
    step: '04',
    title: '기초 공사 및 철거/설비',
    subtitle: 'DEMOLITION & INFRASTRUCTURE',
    description: '안전을 최우선으로 하여 소음 및 진동을 최소화하는 정교한 철거를 진행하고, 단열, 미장, 배관 및 전기 인프라 기초를 구축합니다.',
    badge: '안전 표준 공정',
    iconName: 'Hammer',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800',
    checkpoints: [
      '이웃 민원 최소화를 위한 보양 및 안내문 게시',
      '전기, 수전, 소방 인프라 위치 이동 및 안전 점검',
      '결로 차단을 위한 고성능 친환경 단열재 보강'
    ]
  },
  {
    step: '05',
    title: '목공 및 정밀 마감 시공',
    subtitle: 'CARPENTRY & FINISHING',
    description: '대경인테리어 베테랑 목수진이 창의적인 가구, 라인 조명 박스, 우드 아트월 및 타일/도장 정밀 마감 작업을 완벽하게 수행합니다.',
    badge: '마스터 시공팀',
    iconName: 'Construction',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800',
    checkpoints: [
      '히든 도어 및 몰딩리스(Moldingless) 정밀 목공',
      '포세린 타일 졸리컷 및 무이음 마감 디테일',
      '매일 일일 시공 현장 사진 및 진행률 리포팅'
    ]
  },
  {
    step: '06',
    title: '최종 현장 검수 및 완공 인도',
    subtitle: 'FINAL INSPECTION & HANDOVER',
    description: '전문 청소 및 디테일링을 거쳐 마감 품질을 종합 체크하고, 고객님과 함께 최종 현장 검수를 진행한 뒤 무상 보증서를 발급합니다.',
    badge: '품질 보증 발급',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800',
    checkpoints: [
      '전문 클리닝 및 에어케어(Air Care) 입주 청소',
      '고객 동석 하에 50개 항목 오차 체크리스트 점검',
      '무상 하자보수 보증서 및 공간 유지관리 매뉴얼 전달'
    ]
  }
];

export const PRESET_PORTFOLIO_IMAGES = [
  { id: 'preset-1', url: resImg, label: '모던 럭셔리 펜트하우스' },
  { id: 'preset-2', url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800', label: '자연주의 미니멀' },
  { id: 'preset-3', url: comImg, label: '다이닝 바 라운지' },
  { id: 'preset-4', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800', label: '모던 클래식 오피스' },
  { id: 'preset-5', url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800', label: '트래버틴 샌드 오크' },
  { id: 'preset-6', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800', label: '월넛 테라스 하우스' }
];

export const ESTIMATE_RULES = {
  residential: {
    basePricePerPyung: 1800000, // 180만원/평
    styles: [
      { id: 'modern', name: '모던 하이엔드 (+0%)', multiplier: 0 },
      { id: 'minimal', name: '내추럴 웜 우디 & 트래버틴 샌드 (+10%)', multiplier: 0.10 },
      { id: 'classic', name: '클래식 빈티지 월넛 & 브라스 (+25%)', multiplier: 0.25 }
    ],
    materials: [
      { id: 'standard', name: '실속형 친환경 자재 (+0%)', multiplier: 0 },
      { id: 'premium', name: '수입 훈증 목재 & 이태리 포세린 타일 (+20%)', multiplier: 0.20 },
      { id: 'luxury', name: '최고급 프리미엄 천연 월넛 & 원목마루 (+45%)', multiplier: 0.45 }
    ]
  },
  commercial: {
    basePricePerPyung: 1500000, // 150만원/평
    styles: [
      { id: 'mod-office', name: '오피스/사무공간 (+0%)', multiplier: 0 },
      { id: 'premium-lounge', name: '내추럴 훈증 월넛 라운지 & 카페 (+20%)', multiplier: 0.20 },
      { id: 'clinic', name: '의료/클리닉 안심 시설 (+35%)', multiplier: 0.35 }
    ],
    materials: [
      { id: 'standard', name: '일반 상업 규격 마감 (+0%)', multiplier: 0 },
      { id: 'premium', name: '하이엔드 상업 우드 마감 (+25%)', multiplier: 0.25 },
      { id: 'luxury', name: '시그니처 석재 & 천연 오크 무늬목 매칭 (+50%)', multiplier: 0.50 }
    ]
  }
};
