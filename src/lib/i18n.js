// i18n — language detection + translation dictionary (KO / EN / ZH / JA).
// Detection: manual override in localStorage → navigator.language → English.

export const LANGS = ['ko', 'en', 'zh', 'ja']
export const LANG_LABELS = { ko: 'KO', en: 'EN', zh: 'ZH', ja: 'JA' }
export const STORAGE_KEY = 'aplusx-lang'

export function detectLang() {
  if (typeof window === 'undefined') return 'en'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved && LANGS.includes(saved)) return saved
  } catch {
    /* localStorage unavailable (private mode etc.) */
  }
  const nav = (window.navigator.language || '').toLowerCase()
  if (nav.startsWith('zh')) return 'zh'
  if (nav.startsWith('ko')) return 'ko'
  if (nav.startsWith('ja')) return 'ja'
  return 'en'
}

export function saveLang(lang) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    /* noop */
  }
}

export const T = {
  nav: {
    company: { en: 'Company', ko: '회사', zh: '公司', ja: '会社' },
    labs: { en: 'Labs', ko: '연구소', zh: '实验室', ja: 'ラボ' },
    brands: { en: 'Brands', ko: '브랜드', zh: '品牌', ja: 'ブランド' },
    contact: { en: 'Contact', ko: '문의', zh: '联系', ja: 'お問い合わせ' },
  },
  meta: {
    en: 'A+X Inc. · Yongin, Korea',
    ko: 'A+X Inc. · 대한민국 용인',
    zh: 'A+X Inc. · 韩国龙仁',
    ja: 'A+X Inc. · 韓国 龍仁',
  },
  hero: {
    line1: { en: 'WE ARE', ko: '우리는', zh: '我们是', ja: '私たちは' },
    line2: { en: 'APLUSX.', ko: 'APLUSX.', zh: 'APLUSX.', ja: 'APLUSX.' },
    btnCompany: { en: 'Company', ko: '회사 소개', zh: '公司简介', ja: '会社概要' },
    btnPulsar: { en: 'Visit Pulsar', ko: 'Pulsar 방문', zh: '访问 Pulsar', ja: 'Pulsar を見る' },
    est: { en: 'Est. 2020', ko: 'Est. 2020', zh: 'Est. 2020', ja: 'Est. 2020' },
  },
  blockLabel: {
    company: { en: 'Company', ko: '회사', zh: '公司', ja: '会社' },
    metrics: { en: 'Metrics', ko: '지표', zh: '数据', ja: '数値' },
    labs: { en: 'Labs', ko: '연구소', zh: '实验室', ja: 'ラボ' },
    brands: { en: 'Brands', ko: '브랜드', zh: '品牌', ja: 'ブランド' },
    contact: { en: 'Contact', ko: '문의', zh: '联系', ja: 'お問い合わせ' },
  },
  companyTitle: {
    en: 'Engineered for precision.',
    ko: '정밀함을 위한 설계.',
    zh: '为精密而生。',
    ja: '精密のために、設計。',
  },
  labsTitle: {
    en: 'Research, not roadmaps.',
    ko: '로드맵이 아닌, 연구.',
    zh: '研究,而非路线图。',
    ja: 'ロードマップではなく、研究。',
  },
  labsLead: {
    en: "Every peripheral starts in our calibration lab and finishes on a pro player's desk.",
    ko: '모든 주변기기는 교정 연구소에서 시작해 프로 선수의 책상에서 완성됩니다.',
    zh: '每一款外设从我们的校准实验室启程,最终交付到职业选手的桌上。',
    ja: 'すべての周辺機器は校正ラボから始まり、プロ選手のデスクで完成します。',
  },
  brandsTitle: {
    en: 'One brand. Done right.',
    ko: '단 하나의 브랜드. 완벽하게.',
    zh: '一个品牌。做到极致。',
    ja: '一つのブランドを、完璧に。',
  },
  brandsLead: {
    en: 'A+X focuses on a single brand, operated end-to-end. Product engineering, manufacturing, distribution, and player relations. No licenses out, no re-badges.',
    ko: 'A+X는 하나의 브랜드에 집중하며, 모든 과정을 직접 운영합니다. 제품 엔지니어링, 제조, 유통, 선수 관계. 라이선스 아웃도, 리배지도 없습니다.',
    zh: 'A+X 专注于单一品牌,全链路自主运营。产品工程、制造、分销、选手关系。不授权贴牌,不换标。',
    ja: 'A+X は一つのブランドに集中し、すべての工程を自社で運営します。製品エンジニアリング、製造、流通、選手とのリレーション。ライセンスアウトもリバッジもありません。',
  },
  contactDirect: { en: 'Direct', ko: '직접 연락', zh: '直接联系', ja: '直接連絡' },
  contactHQ: { en: 'Headquarters', ko: '본사', zh: '总部', ja: '本社' },
  contactAddress: {
    en: 'Yongin, Gyeonggi-do, Korea',
    ko: '대한민국 경기도 용인시',
    zh: '韩国京畿道龙仁市',
    ja: '韓国 京畿道 龍仁市',
  },
  contactHours: {
    en: 'Weekdays · 10:00 – 19:00 KST',
    ko: '평일 · 10:00 – 19:00 KST',
    zh: '工作日 · 10:00 – 19:00 KST',
    ja: '平日 · 10:00 – 19:00 KST',
  },
  footer: {
    hq: { en: 'HQ', ko: '본사', zh: '总部', ja: '本社' },
    brand: { en: 'Brand', ko: '브랜드', zh: '品牌', ja: 'ブランド' },
    index: { en: 'Index', ko: '목차', zh: '索引', ja: '目次' },
    location: { en: 'Yongin, Korea', ko: '대한민국 용인', zh: '韩国龙仁', ja: '韓国・龍仁' },
    rights: { en: 'All rights reserved.', ko: '모든 권리 보유.', zh: '版权所有。', ja: '全権利を保有。' },
    tagline: {
      en: 'Korean holding company operating Pulsar Gaming Gears. Engineered in Yongin since 2020.',
      ko: 'Pulsar Gaming Gears를 운영하는 한국의 지주회사. 2020년부터 용인에서 설계합니다.',
      zh: '运营 Pulsar Gaming Gears 的韩国控股公司。自 2020 年起在龙仁精心打造。',
      ja: 'Pulsar Gaming Gears を運営する韓国の持株会社。2020 年より龍仁で設計しています。',
    },
    legal: {
      company: { en: 'Company', ko: '상호', zh: '公司', ja: '商号' },
      owner: { en: 'Owner', ko: '대표', zh: '法人', ja: '代表' },
      tel: { en: 'Tel', ko: '전화', zh: '电话', ja: '電話' },
      license: { en: 'Business License', ko: '사업자등록번호', zh: '营业执照', ja: '事業者登録番号' },
      mail: { en: 'Mail-Order', ko: '통신판매업', zh: '通信销售', ja: '通信販売業' },
      address: { en: 'Address', ko: '주소', zh: '地址', ja: '住所' },
    },
    addressFull: {
      en: '#614, 58-1 Giheung-ro, Giheung-gu, Yongin-si, Gyeonggi-do 16976, Republic of Korea',
      ko: '대한민국 경기도 용인시 기흥구 기흥로 58-1 #614 (우) 16976',
      zh: '韩国京畿道龙仁市器兴区器兴路 58-1 号 614 室,邮编 16976',
      ja: '韓国 京畿道 龍仁市 器興区 器興路 58-1 #614, 〒16976',
    },
  },
}

export const COMPANY_LEAD = {
  en: 'A+X Inc. was founded in Yongin, Korea in 2020. We design and operate Pulsar Gaming Gears, a peripherals brand obsessed with the margin between winning and losing. Optical sensor tuning, switch characterization, chassis weight to the gram.',
  ko: 'A+X Inc.는 2020년 대한민국 용인에서 설립되었습니다. 우리는 승리와 패배 사이의 간격에 집착하는 주변기기 브랜드 Pulsar Gaming Gears를 설계하고 운영합니다. 광학 센서 튜닝, 스위치 특성화, 그램 단위의 섀시 무게.',
  zh: 'A+X Inc. 于 2020 年在韩国龙仁创立。我们设计并运营 Pulsar Gaming Gears,一个执着于胜负毫厘之差的外设品牌。光学传感器调校、开关特性测试、按克计算的机身重量。',
  ja: 'A+X Inc. は 2020 年、韓国・龍仁にて設立されました。私たちは、勝利と敗北のわずかなマージンに執着する周辺機器ブランド、Pulsar Gaming Gears を設計・運営しています。光学センサーのチューニング、スイッチ特性評価、グラム単位の筐体重量。',
}

export const STATS = {
  en: [
    { lbl: 'Founded', num: '2020', sub: 'Yongin, KR' },
    { lbl: 'Studios', num: '4', sub: 'KR · US · EU · JP' },
    { lbl: 'iF Awards', num: '6', sub: 'Product Design, 2026' },
    { lbl: 'VCT Seasons', num: '3', sub: 'Official partner' },
  ],
  ko: [
    { lbl: '설립', num: '2020', sub: '용인, 대한민국' },
    { lbl: '스튜디오', num: '4', sub: '한국 · 미국 · 유럽 · 일본' },
    { lbl: 'iF 수상', num: '6', sub: '제품 디자인, 2026' },
    { lbl: 'VCT 시즌', num: '3', sub: '공식 파트너' },
  ],
  zh: [
    { lbl: '成立', num: '2020', sub: '韩国龙仁' },
    { lbl: '工作室', num: '4', sub: '韩国 · 美国 · 欧洲 · 日本' },
    { lbl: 'iF 奖项', num: '6', sub: '产品设计, 2026' },
    { lbl: 'VCT 赛季', num: '3', sub: '官方合作伙伴' },
  ],
  ja: [
    { lbl: '設立', num: '2020', sub: '韓国 龍仁' },
    { lbl: 'スタジオ', num: '4', sub: '韓国 · 米国 · 欧州 · 日本' },
    { lbl: 'iF 受賞', num: '6', sub: 'プロダクトデザイン, 2026' },
    { lbl: 'VCT シーズン', num: '3', sub: '公式パートナー' },
  ],
}

export const LABS = {
  en: [
    {
      no: '01',
      name: 'Sensor & Tracking',
      desc: 'Optical sensor calibration tuned to competitive-grade latency. Every production unit is benchmarked.',
    },
    {
      no: '02',
      name: 'Switch Engineering',
      desc: 'Hall Effect magnetic switches with adjustable actuation, giving keyboards analog-level precision.',
    },
    {
      no: '03',
      name: 'Surface Mechanics',
      desc: 'Superglide3 glass mousepads, machined aluminum chassis, triple-layer sound damping across Xboard.',
    },
  ],
  ko: [
    {
      no: '01',
      name: '센서 & 트래킹',
      desc: '경쟁 수준의 지연 시간과 추적 정확도에 맞춰 조율된 광학 센서. 모든 양산 제품은 벤치마크를 거칩니다.',
    },
    {
      no: '02',
      name: '스위치 엔지니어링',
      desc: '액추에이션 조정이 가능한 Hall Effect 자기 스위치. 아날로그 수준의 정밀함을 키보드에 부여합니다.',
    },
    {
      no: '03',
      name: '서피스 메카닉스',
      desc: 'Superglide3 유리 마우스패드, 가공 알루미늄 섀시, Xboard 전 라인에 적용된 3중 사운드 댐핑.',
    },
  ],
  zh: [
    {
      no: '01',
      name: '传感器与追踪',
      desc: '面向竞技级延迟与追踪精度调校的光学传感器。每一台量产单元都经过基准测试。',
    },
    {
      no: '02',
      name: '开关工程',
      desc: '可调触发行程的霍尔效应磁轴开关,让键盘具备模拟级精度。',
    },
    {
      no: '03',
      name: '表面力学',
      desc: 'Superglide3 玻璃鼠标垫、精加工铝合金机身、Xboard 全系三层声学阻尼。',
    },
  ],
  ja: [
    {
      no: '01',
      name: 'センサー & トラッキング',
      desc: '競技レベルの遅延と追跡精度にチューニングされた光学センサー。すべての量産ユニットはベンチマーク済み。',
    },
    {
      no: '02',
      name: 'スイッチエンジニアリング',
      desc: 'アクチュエーション調整可能なホール効果磁気スイッチ。キーボードにアナログレベルの精度をもたらします。',
    },
    {
      no: '03',
      name: 'サーフェスメカニクス',
      desc: 'Superglide3 ガラスマウスパッド、精密加工アルミ筐体、Xboard 全機種の三層サウンドダンピング。',
    },
  ],
}

export const BRANDS = {
  en: [
    {
      no: '01',
      name: 'Pulsar Gaming Gears',
      desc: 'The flagship brand. Precision peripherals built for professional esports. X2 and Xlite mice, the eS series in partnership with VAXEE, Xboard and PCMK keyboards with Hall Effect magnetic switches, and Superglide3 glass mousepads. Six iF Design Awards 2026.',
      href: 'https://www.pulsar.gg',
    },
  ],
  ko: [
    {
      no: '01',
      name: 'Pulsar Gaming Gears',
      desc: '플래그십 브랜드. 프로 e스포츠를 위해 설계된 정밀 주변기기. X2 및 Xlite 마우스, VAXEE와 협업한 eS 시리즈, Hall Effect 자기 스위치를 탑재한 Xboard 및 PCMK 키보드, Superglide3 유리 마우스패드. 2026 iF 디자인 어워드 6관왕.',
      href: 'https://www.pulsar.gg',
    },
  ],
  zh: [
    {
      no: '01',
      name: 'Pulsar Gaming Gears',
      desc: '旗舰品牌。为职业电竞打造的精密外设。X2 与 Xlite 鼠标、与 VAXEE 联合开发的 eS 系列、搭载霍尔效应磁轴的 Xboard 和 PCMK 键盘,以及 Superglide3 玻璃鼠标垫。2026 年六项 iF 设计大奖得主。',
      href: 'https://www.pulsar.gg',
    },
  ],
  ja: [
    {
      no: '01',
      name: 'Pulsar Gaming Gears',
      desc: 'フラグシップブランド。プロ e スポーツのために設計された精密周辺機器。X2 と Xlite マウス、VAXEE と共同開発の eS シリーズ、ホール効果磁気スイッチを搭載した Xboard と PCMK キーボード、Superglide3 ガラスマウスパッド。2026 iF デザインアワード 6 冠。',
      href: 'https://www.pulsar.gg',
    },
  ],
}

export const HERO_INTRO = {
  en: {
    bold: 'A+X Inc.',
    rest: ' is the Korean holding company behind Pulsar Gaming Gears, the peripherals brand engineered for the athletes who decide championships by milliseconds. Headquartered in Yongin since 2020, we design precision into every gram, every sensor tick, every switch actuation.',
  },
  ko: {
    bold: 'A+X Inc.',
    rest: '는 밀리초로 챔피언십을 결정하는 선수들을 위한 주변기기 브랜드 Pulsar Gaming Gears를 운영하는 한국의 지주회사입니다. 2020년 용인에서 설립된 이래, 우리는 모든 그램 · 센서 틱 · 스위치 액추에이션에 정밀함을 새겨 넣습니다.',
  },
  zh: {
    bold: 'A+X Inc.',
    rest: ' 是 Pulsar Gaming Gears 背后的韩国控股公司——一个为以毫秒决定冠军归属的电竞选手而生的外设品牌。自 2020 年在龙仁成立以来,我们将精密融入每一克重量、每一次传感器滴答、每一次开关触发。',
  },
  ja: {
    bold: 'A+X Inc.',
    rest: ' は、ミリ秒で勝敗が決まるアスリートのための周辺機器ブランド Pulsar Gaming Gears を運営する韓国の持株会社です。2020 年に龍仁で設立されて以来、私たちはグラム、センサーティック、スイッチアクチュエーションの一つひとつに精密さを刻み込んでいます。',
  },
}
