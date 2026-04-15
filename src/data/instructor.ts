export const instructor = {
  name: '서하늘',
  nameEn: 'Seo Haneul',
  role: '영어 전문 강사',
  headline: '학생의 수준에 맞춘 1:1 맞춤 영어 교육',
  description:
    '10년 경력의 영어 전문 강사 서하늘입니다. 학생 한 명 한 명의 수준과 목표에 맞춘 개인화된 커리큘럼으로, 단순한 시험 준비가 아닌 실질적인 영어 실력 향상을 이끕니다.',
  stats: [
    { value: '10년+', label: '강의 경력' },
    { value: '500명+', label: '지도 학생' },
    { value: '4.87', label: '학생 만족도' },
  ],
  philosophy: [
    '학생의 현재 수준을 정확히 진단합니다',
    '목표 기반 맞춤 커리큘럼을 설계합니다',
    '매 수업 피드백으로 꾸준히 개선합니다',
  ],
  features: [
    {
      id: 'personalized',
      title: '1:1 맞춤 수업',
      description: '학생의 수준과 목표에 맞춘 개인화 커리큘럼으로 효율적인 학습을 제공합니다.',
    },
    {
      id: 'diagnostic',
      title: '수준 진단 시스템',
      description: '정확한 수준 파악으로 시작점을 명확히 하고, 학습 로드맵을 체계적으로 구성합니다.',
    },
    {
      id: 'feedback',
      title: '실시간 피드백',
      description: '매 수업 후 상세한 피드백과 다음 수업 방향을 제공하여 꾸준한 성장을 이끕니다.',
    },
    {
      id: 'materials',
      title: '검증된 교재 구성',
      description: '다년간 검증된 교재와 자체 제작 학습 자료로 체계적이고 효과적인 수업을 진행합니다.',
    },
  ],
  testimonials: [
    {
      id: 1,
      name: '김도윤',
      role: '학부모',
      content:
        '아이가 영어에 대한 흥미를 잃고 있었는데, 하늘 선생님 수업을 시작한 뒤로 스스로 공부하는 모습을 보게 되었습니다. 수준에 맞는 과제와 꼼꼼한 피드백이 정말 만족스럽습니다.',
    },
    {
      id: 2,
      name: '이서진',
      role: '고등학생',
      content:
        '다른 학원에서는 성적이 오르지 않았는데, 하늘 선생님은 제 약점을 정확히 짚어주셨어요. 3개월 만에 모의고사 영어 등급이 2등급 올랐습니다.',
    },
    {
      id: 3,
      name: '박지현',
      role: '학부모',
      content:
        '매 수업 후 오는 피드백이 정말 상세합니다. 아이가 어떤 부분을 잘하고 어디를 보완해야 하는지 명확하게 알 수 있어서 든든했습니다.',
    },
  ],
  contact: {
    phone: '010-0000-0000',
    kakao: 'seo_haneul',
    instagram: '@haneul_english',
  },
} as const;
