// 청라 더리브 티아모 까사 — Verified Project Data & Media Mapping
window.THELIV_DATA = {
  brand: {
    nameKr: '청라 더리브 티아모 까사',
    nameEn: 'THE LIV TIAMO CASA',
    tagline: '눈앞에 열리는 7호선 커낼웨이역, 청라의 정점을 마주하다',
    phone: '010-4870-0646',
    phoneHref: 'tel:01048700646',
    manager: '강태식 팀장',
    agency: '윤 컨설팅',
    bizNo: '792-06-01167',
    siteAddress: '인천광역시 서구 청라동 157-11 (청라국제도시)',
    galleryAddress: '인천광역시 서구 청라커낼로288번길 36, 청라더리브티아모까사 103동 지하1층 홍보관'
  },

  menus: [
    { id: 'overview', label: '사업개요', en: 'OVERVIEW', desc: '최고 46층 3개동 · 스카이브릿지 랜드마크 제원' },
    { id: 'location', label: '입지안내', en: 'LOCATION', desc: '7호선 커낼웨이역 초역세권 · 광역 조감도 안내' },
    { id: 'emodel', label: 'e모델하우스', en: 'E-MODEL HOUSE', desc: '84㎡A · 84㎡B 360° VR 사이버 견본세대' },
    { id: 'floorplan', label: '평면정보', en: 'FLOOR PLAN', desc: '76㎡ · 84㎡A · 84㎡B 평면도 및 상세 면적표' },
    { id: 'interior', label: '인테리어', en: 'INTERIOR', desc: '이탈리아 Dada 주방가구 및 실제 세대 컷' },
    { id: 'video', label: '세대영상', en: 'UNIT FILM', desc: '타입별 실사 투어 영상으로 만나는 공간감' },
    { id: 'contact', label: '관심고객등록', en: 'RESERVATION', desc: '홍보관 방문 예약 및 1:1 맞춤형 분양 상담' }
  ],

  units: {
    '76': {
      id: '76',
      name: '76㎡',
      displayTitle: 'TYPE 76㎡',
      group: '1군',
      count: '208실',
      line: '각 동 1·5호 라인 (양 끝단)',
      floorSlot: '1호 라인 · 대표 선택 호실',
      subtitle: '실속 있는 공간 설계와 수납 특화가 돋보이는 3룸급 주거형 오피스텔',
      planBase: 'assets/plans/76-base-plan.png',
      planOpt: 'assets/plans/76-opt-plan.png',
      isoBase: 'assets/plans/76-base-iso.png',
      isoOpt: 'assets/plans/76-opt-iso.png',
      video: 'assets/videos/unit76.mp4',
      poster: 'assets/interior/76-2.jpg',
      vrUrl: null,
      specs: [
        { label: '전용면적', value: '76.6326㎡', highlight: true },
        { label: '공용면적', value: '31.2848㎡' },
        { label: '공급면적 (소계)', value: '107.9174㎡', highlight: true },
        { label: '기타공용면적', value: '6.0468㎡' },
        { label: '주차장면적', value: '36.5355㎡' },
        { label: '계약면적', value: '150.4997㎡' },
        { label: '대지지분', value: '17.6104㎡' }
      ],
      features: [
        '거실 + 침실 2 + 알파/주방 수납 특화 (팬트리 2개소 옵션)',
        '이탈리아 하이엔드 주방가구 Molteni&C | Dada 적용',
        '이탈리아 세라믹타일 아트월(1,200×1,200) 유상 옵션',
        'FCU 에어컨·비스포크 냉장고·세탁기·건조기 등 풀옵션 가전가구 제공'
      ],
      roomPins: [
        { label: '안방', x: 24, y: 63 },
        { label: '드레스룸', x: 24, y: 20 },
        { label: '거실', x: 47, y: 68 },
        { label: 'Dada 주방', x: 47, y: 26 },
        { label: '침실 2', x: 69, y: 72 },
        { label: '욕실', x: 78, y: 25 }
      ]
    },
    '84A': {
      id: '84A',
      name: '84㎡A',
      displayTitle: 'TYPE 84㎡A',
      group: '2군',
      count: '208실',
      line: '각 동 2·4호 라인',
      floorSlot: '2호 라인 · 대표 선택 호실',
      subtitle: '아파트 84㎡급 쾌적한 판상형 감각과 독립형 아일랜드 주방의 조화',
      planBase: 'assets/plans/84a-base-plan.png',
      planOpt: 'assets/plans/84a-opt-plan.png',
      isoBase: 'assets/plans/84a-base-iso.png',
      isoOpt: 'assets/plans/84a-opt-iso.png',
      video: 'assets/videos/unit84a.mp4',
      poster: 'assets/interior/84a-2.jpg',
      vrUrl: 'https://cheongna-theliv.com/vr/tour1.html?showerrors=false&logkey=false&debugmode=false',
      specs: [
        { label: '전용면적', value: '84.9878㎡', highlight: true },
        { label: '공용면적', value: '34.3818㎡' },
        { label: '공급면적 (소계)', value: '119.3696㎡', highlight: true },
        { label: '기타공용면적', value: '6.7061㎡' },
        { label: '주차장면적', value: '40.5189㎡' },
        { label: '계약면적', value: '166.5946㎡' },
        { label: '대지지분', value: '19.5304㎡' }
      ],
      features: [
        '4-Bay급 개방감 · 침실 3 + 욕실 2 + 대형 워크인 드레스룸',
        '자녀방 통합형(무상 옵션)으로 라이프스타일 맞춤 공간 구성',
        '독립형 Dada 아일랜드 주방 & 고급 장식장 특화 옵션',
        '이탈리아 세라믹타일 아트월 및 풀옵션 가전가구 제공'
      ],
      roomPins: [
        { label: '침실 2', x: 18, y: 74 },
        { label: '침실 3', x: 35, y: 74 },
        { label: '거실', x: 56, y: 69 },
        { label: 'Dada 아일랜드 주방', x: 48, y: 27 },
        { label: '안방', x: 78, y: 66 },
        { label: '드레스룸', x: 67, y: 34 }
      ]
    },
    '84B': {
      id: '84B',
      name: '84㎡B',
      displayTitle: 'TYPE 84㎡B',
      group: '2군',
      count: '104실',
      line: '각 동 3호 중앙 코너 라인',
      floorSlot: '3호 라인 · 대표 선택 호실',
      subtitle: '3면 개방 파노라마 코너 뷰와 순환형 고급 드레스룸을 갖춘 시그니처 평면',
      planBase: 'assets/plans/84b-base-plan.png',
      planOpt: 'assets/plans/84b-opt-plan.png',
      isoBase: 'assets/plans/84b-base-iso.png',
      isoOpt: 'assets/plans/84b-opt-iso.png',
      video: 'assets/videos/unit84b.mp4',
      poster: 'assets/interior/84b-2.jpg',
      vrUrl: 'https://cheongna-theliv.com/vr/tour2.html?showerrors=false&logkey=false&debugmode=false',
      specs: [
        { label: '전용면적', value: '84.9843㎡', highlight: true },
        { label: '공용면적', value: '34.7071㎡' },
        { label: '공급면적 (소계)', value: '119.6914㎡', highlight: true },
        { label: '기타공용면적', value: '6.7058㎡' },
        { label: '주차장면적', value: '40.5173㎡' },
        { label: '계약면적', value: '166.9145㎡' },
        { label: '대지지분', value: '19.5296㎡' }
      ],
      features: [
        '압도적 채광과 파노라마 조망을 누리는 3면 개방 코너형 구조',
        '대형 Dada 아일랜드 + 무늬목 바 테이블 & 원형 디밍 조명 특화',
        '순환형 고급 드레스룸 (시스템 가구 · 슬라이딩 도어 2개소)',
        '자녀방 통합형(무상) · 세라믹 아트월 · 풀옵션 가전가구 제공'
      ],
      roomPins: [
        { label: '안방', x: 26, y: 27 },
        { label: '파노라마 거실', x: 29, y: 61 },
        { label: 'Dada 주방', x: 47, y: 74 },
        { label: '순환형 드레스룸', x: 56, y: 31 },
        { label: '침실 2', x: 64, y: 69 },
        { label: '침실 3', x: 79, y: 69 }
      ]
    }
  },

  overviewSpecs: [
    { label: '사업명', value: '인천 청라국제도시 (157-11) 오피스텔 신축공사' },
    { label: '대지위치', value: '인천광역시 서구 청라동 일반 157-11' },
    { label: '지역지구', value: '경제자유구역 · 일반상업지역 · 지구단위계획구역' },
    { label: '건축규모', value: '지하 3층 ~ 지상 46층, 총 3개동 (101·102·103동)' },
    { label: '총 세대수', value: '오피스텔 523실 (76㎡ 208 / 84A 208 / 84B 104 / 211㎡ 3)' },
    { label: '대지면적', value: '10,685.00㎡ (오피스텔 지분 9,902.33㎡)' },
    { label: '건축 / 연면적', value: '5,844.59㎡ / 91,210.66㎡' },
    { label: '건폐율 / 용적률', value: '54.70% / 599.99%' },
    { label: '주차대수', value: '총 652대 (오피스텔 597대 · 근린생활시설 55대)' },
    { label: '시공 / 시행', value: 'SGC이테크건설 / 하나자산신탁 (위탁: 청라플러스)' },
    { label: '입주시기', value: '준공 완료 · 4천만원으로 즉시 입주 가능' },
    { label: '분양 홍보관', value: '인천 서구 청라커낼로288번길 36, 103동 B1' }
  ],

  locationViews: [
    {
      id: 'wide',
      label: '광역 조감도',
      title: '청라국제도시 최중심, 하늘과 수변을 품은 스카이라인',
      desc: '청라시티타워와 청라호수공원, 커낼웨이 수변공원을 잇는 중심 상업지구의 독보적 랜드마크 입지.',
      image: 'assets/images/location-wide.jpg',
      fit: 'cover'
    },
    {
      id: 'station',
      label: '7호선 초역세권',
      title: '단지 바로 앞 서울 지하철 7호선 커낼웨이역(예정)',
      desc: '도보 초역세권 프리미엄과 서울 2호선 연장(예정), 청라IC, BRT·GRT로 완성되는 쾌속 광역 교통망.',
      image: 'assets/images/location-station.jpg',
      fit: 'cover'
    }
  ],

  interiors: [
    { src: 'assets/interior/84a-1.jpg', type: '84A', title: '84㎡A 하이엔드 Dada 주방', caption: '이탈리아 Molteni&C | Dada 주방가구와 대리석 패턴 벽면의 깊이 있는 조화' },
    { src: 'assets/interior/84b-2.jpg', type: '84B', title: '84㎡B 3면 개방 파노라마 거실', caption: '코너 양면 대형 창호로 채광과 청라 도심 파노라마 뷰를 극대화한 거실' },
    { src: 'assets/interior/76-2.jpg', type: '76', title: '76㎡ 모던 리빙룸', caption: '군더더기 없는 수평 비례와 쾌적한 개방감을 갖춘 거실 공간' },
    { src: 'assets/interior/84a-4.jpg', type: '84A', title: '84㎡A 호텔식 파우더 · 욕실', caption: 'LED 터치 미러와 프리미엄 세면대, 톤다운 스톤 질감의 프라이빗 배스' },
    { src: 'assets/interior/76-3.jpg', type: '76', title: '76㎡ 다이닝 & 키친', caption: '다크 스톤 상판과 아일랜드 후드, 풍부한 팬트리 수납을 갖춘 주방' },
    { src: 'assets/interior/84a-2.jpg', type: '84A', title: '84㎡A 화이트 세라믹 거실', caption: '이탈리아 대형 세라믹 타일 아트월로 품격을 높인 거실 인테리어' },
    { src: 'assets/interior/84b-3.jpg', type: '84B', title: '84㎡B 마스터 베드룸', caption: '딥 에메랄드 패브릭 헤드보드와 간접 조명이 선사하는 부티크 호텔 무드' },
    { src: 'assets/interior/84a-3.jpg', type: '84A', title: '84㎡A 안방 스위트', caption: '테라조 패턴 헤드월과 따뜻한 무드 조명으로 완성된 안락한 휴식 공간' },
    { src: 'assets/interior/76-4.jpg', type: '76', title: '76㎡ 마스터 침실', caption: '템바보드 간접조명과 내추럴 우드 톤으로 완성한 정제된 침실' },
    { src: 'assets/interior/76-1.jpg', type: '76', title: '76㎡ 멀티 룸 / 자녀방', caption: '서재 또는 자녀방으로 유연하게 활용할 수 있는 독립 침실 공간' },
    { src: 'assets/interior/84b-1.jpg', type: '84B', title: '84㎡B 세컨드 룸', caption: '넓은 창호와 높은 채광 효율을 갖춘 쾌적한 서브 침실' },
    { src: 'assets/images/skybridge-int.jpg', type: 'ALL', title: '20F 스카이브릿지 라운지', caption: '3개 동을 공중에서 연결하는 20층 파노라마 스카이브릿지 커뮤니티' }
  ]
};
