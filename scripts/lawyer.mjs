// 변호사 소개 페이지(/lawyer/) 내용과 화면
// 경력·학력을 고칠 때는 아래 목록과 index.html의 JSON-LD(employee)를 함께 고쳐야 합니다. 두 곳의 사실이 같아야 합니다.
import { AREAS } from './practice.mjs';

const NAME = '이혜인 변호사';
const TITLE = '이혜인 변호사 | 수원 법률사무소 강물 대표변호사';
const INTRO = '이혜인 변호사는 경기 수원시 광교에 있는 법률사무소 강물의 대표변호사입니다.';
const DESC = `${INTRO} 형사, 민사, 가사 사건을 맡습니다. 경력, 학력, 사무실 위치와 상담 방법을 안내합니다.`;

const NOW = ['법률사무소 강물 대표변호사', '대법원 국선변호인', '경기도 고문변호사', '동국대학교 법과대학 민사소송법 대우교수', '서울남대문경찰서 정보공개자문위원'];
const BEFORE = ['법무법인 동감 변호사', '법무법인 부유 변호사'];
const SCHOOL = [['동국대학교', '법학과 졸업'], ['전남대학교 법학전문대학원', '졸업']];
const LICENSE = '제11회 변호사시험 합격(2022년)';
const CLIENTS = ['주식회사 결이다른사람들', '주식회사 광성', '주식회사 헤센화인'];
const OFFICES = [
  ['본관', '경기 수원시 영통구 광교중앙로266번길 22, 4층'],
  ['신관 1', '경기 수원시 영통구 광교중앙로248번길 7-1, 7층'],
  ['신관 2', '경기 수원시 영통구 광교중앙로248번길 95-1, 6층'],
];
const AREA_TEXT = {
  criminal: '경찰 조사 동석부터 재판까지 대응합니다.',
  civil: '빌려준 돈, 임대차 보증금, 손해배상 같은 분쟁을 맡습니다.',
  divorce: '이혼, 재산분할, 위자료, 양육권 사건을 맡습니다.',
};
const FAQ = [
  ['이혜인 변호사는 어느 사무소 소속인가요?', '법률사무소 강물의 대표변호사입니다. 법률사무소 강물은 경기 수원시 광교에 있습니다.'],
  ['이혜인 변호사는 어떤 사건을 맡나요?', '형사, 민사, 가사 사건을 맡습니다. 형사는 경찰 조사부터 재판까지, 민사는 대여금·보증금·손해배상 분쟁을, 가사는 이혼·재산분할·양육권 사건을 맡습니다.'],
  ['사무실은 어디에 있나요?', `광교에 사무실이 세 곳 있습니다. ${OFFICES.map(([n, a]) => `${n}${n.endsWith('2') ? '는' : '은'} ${a}`).join(', ')}입니다. 첫 상담은 본관에서 합니다. 본관을 쓰기 어려울 때는 신관으로 안내하며, 예약할 때 장소를 알려 드립니다.`],
  ['상담은 어떻게 신청하나요?', '카카오톡 상담, 네이버 예약, 전화(010-7419-6670) 중 편한 방법으로 신청하시면 됩니다. 주말과 야간에도 상담할 수 있습니다.'],
];
// 홈(index.html)의 Person sameAs와 같은 목록
const SAME_AS = [
  'https://blog.naver.com/zplateead43',
  'https://www.youtube.com/@hyeinlaw',
  'https://www.instagram.com/kangmul_lawyer_lee',
  'https://kangmul.co.kr/lawyer/%EC%9D%B4%ED%98%9C%EC%9D%B8',
];

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&family=Noto+Serif+KR:wght@600;700&display=swap" rel="stylesheet">
`;

const CSS = `
.p-hero{display:grid;grid-template-columns:220px minmax(0,1fr);gap:36px;align-items:center}
.p-hero img{width:100%;aspect-ratio:3/4;object-fit:cover;object-position:center top;border-radius:4px;display:block}
.p-hero h1{font-size:34px;margin-bottom:14px}
.p-hero p{font-size:16px;line-height:1.9;color:#444;word-break:keep-all;margin-bottom:8px}
.p-hero .cta-actions{justify-content:flex-start;margin-top:20px}
.p-sec{margin-top:56px}
.p-sec h2{font-family:'Noto Serif KR',serif;font-size:22px;line-height:1.4;margin-bottom:16px}
.p-sec h3{font-size:14px;font-weight:500;color:var(--accent);margin:24px 0 8px}
.p-list{list-style:none;border-top:1px solid var(--rule)}
.p-list li{padding:12px 0;border-bottom:1px solid var(--rule);font-size:15px;line-height:1.7;word-break:keep-all}
.p-list b{display:inline-block;min-width:64px;font-weight:500;color:var(--accent)}
.p-areas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.p-areas a{display:block;background:var(--bg);border-radius:4px;padding:22px 20px;text-decoration:none;word-break:keep-all}
.p-areas strong{display:block;font-size:17px;margin-bottom:8px}
.p-areas span{display:block;font-size:14px;line-height:1.7;color:var(--muted)}
.p-areas em{display:block;font-style:normal;font-size:13px;font-weight:500;color:var(--accent);margin-top:12px}
.p-areas a:hover{background:var(--accent-light)}
.p-sec.related a span:first-child{min-width:0;word-break:keep-all}
.p-sec.related a span:last-child{max-width:45%;word-break:keep-all}
.p-sec.related .more{display:block;border-bottom:0;font-size:14px;padding:0}
.p-faq h3{font-size:16px;color:var(--ink);margin:0 0 6px}
.p-faq div{padding:18px 0;border-bottom:1px solid var(--rule)}
.p-faq h2+div{border-top:1px solid var(--rule)}
.p-faq p{font-size:15px;line-height:1.85;color:#555;word-break:keep-all}
@media (max-width:700px){
  .p-hero{grid-template-columns:minmax(0,1fr);gap:24px}
  .p-hero img{width:180px}
  .p-hero h1{font-size:28px}
  .p-areas{grid-template-columns:minmax(0,1fr)}
  .p-list b{display:block}
}`;

export function lawyerPage(cases, columns, ctx) {
  const { SITE, KAKAO, NAVER_BOOKING, TEL, esc, shell } = ctx;
  const url = `${SITE}/lawyer/`;
  const occupation = (when) => (name) => ({ '@type': 'Role', roleName: when, hasOccupation: { '@type': 'Occupation', name } });
  const person = {
    '@type': 'Person',
    '@id': `${SITE}/#hyein-lee`,
    name: '이혜인',
    alternateName: ['이혜인 변호사', '이혜인변호사'],
    jobTitle: '대표변호사',
    description: `${INTRO} 형사, 민사, 가사 사건을 맡습니다.`,
    url,
    image: `${SITE}/assets/lee-hyein-profile.jpg`,
    sameAs: SAME_AS,
    knowsAbout: ['형사', '민사', '가사'],
    worksFor: {
      '@type': 'LegalService',
      '@id': `${SITE}/#organization`,
      name: '법률사무소 강물',
      url: `${SITE}/`,
      image: `${SITE}/og-image.jpg`,
      telephone: '+82-10-7419-6670',
      address: { '@type': 'PostalAddress', streetAddress: '광교중앙로266번길 22, 4층', addressLocality: '수원시 영통구', addressRegion: '경기도', addressCountry: 'KR' },
    },
    hasOccupation: [...NOW.map(occupation('현재')), ...BEFORE.map(occupation('이전'))],
    alumniOf: SCHOOL.map(([name]) => ({ '@type': 'CollegeOrUniversity', name })),
    hasCredential: { '@type': 'EducationalOccupationalCredential', name: LICENSE },
  };
  const ld = [
    { '@context': 'https://schema.org', '@type': 'ProfilePage', '@id': `${url}#page`, name: TITLE, description: DESC, url, inLanguage: 'ko', mainEntity: person },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: NAME, item: url },
      ],
    },
  ];

  const list = (items) => `<ul class="p-list">${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
  const rows = (items, right) => items.map((c) => `<a href="${c.url}"><span>${esc(c.title)}</span><span>${esc(right(c))}</span></a>`).join('\n    ');
  const actions = `<div class="cta-actions">
        <a href="${KAKAO}" class="btn btn-kakao" target="_blank" rel="noopener">카카오톡 상담</a>
        <a href="${NAVER_BOOKING}" class="btn btn-naver" target="_blank" rel="noopener">네이버 예약</a>
        <a href="tel:${TEL}" class="btn btn-tel">전화 010-7419-6670</a>
      </div>`;

  // 칼럼 표를 읽지 못한 빌드에는 /column/ 페이지가 없으므로, 홈 메뉴와 같이 칼럼이 있을 때만 연결한다
  const body = `<main>
  <nav class="crumb" aria-label="현재 위치"><a href="/">홈</a> › ${NAME}</nav>
  <section class="p-hero">
    <img src="/assets/lee-hyein-profile.jpg" alt="법률사무소 강물 이혜인 변호사">
    <div>
      <h1>${NAME}</h1>
      <p>${INTRO}</p>
      <p>주로 형사, 민사, 가사 사건을 맡습니다.</p>
      ${actions}
    </div>
  </section>
  <section class="p-sec">
    <h2>맡는 분야</h2>
    <div class="p-areas">
      ${AREAS.map((a) => `<a href="/practice/${a.key}/"><strong>${esc(a.title)}</strong><span>${esc(AREA_TEXT[a.key])}</span><em>자세히 보기 →</em></a>`).join('\n      ')}
    </div>
  </section>
  <section class="p-sec">
    <h2>경력</h2>
    <h3>현재</h3>
    ${list(NOW)}
    <h3>이전</h3>
    ${list(BEFORE)}
  </section>
  <section class="p-sec">
    <h2>학력과 자격</h2>
    ${list([...SCHOOL.map((s) => s.join(' ')), LICENSE])}
  </section>
  <section class="p-sec">
    <h2>소송수행·법률자문</h2>
    ${list(CLIENTS)}
  </section>
  <section class="p-sec">
    <h2>사무실</h2>
    <ul class="p-list">${OFFICES.map(([n, a]) => `<li><b>${esc(n)}</b> ${esc(a)}</li>`).join('')}<li><b>전화</b> <a href="tel:${TEL}">010-7419-6670</a></li></ul>
  </section>
  <section class="p-sec related">
    <h2>승소사례</h2>
    ${rows(cases.slice(0, 4), (c) => c.result)}
    <a class="more" href="/#cases">승소사례 전체 보기 →</a>
  </section>
  ${columns.length ? `<section class="p-sec related">
    <h2>칼럼</h2>
    ${rows(columns.slice(0, 4), (c) => c.categories.join(' · '))}
    <a class="more" href="/column/">칼럼 전체 보기 →</a>
  </section>` : ''}
  <section class="p-sec p-faq">
    <h2>자주 묻는 질문</h2>
    ${FAQ.map(([q, a]) => `<div><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('\n    ')}
  </section>
  <div class="cta">
    <p>비슷한 일로 고민 중이신가요?</p>
    <small>사건 경위를 간단히 말씀해주시면 검토 후 연락드립니다.</small>
    ${actions}
  </div>
</main>`;
  return shell({ title: TITLE, desc: DESC, url, ogType: 'profile', ld, body, extraCss: CSS, extraHead: FONTS });
}
