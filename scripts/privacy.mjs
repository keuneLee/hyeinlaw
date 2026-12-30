// 개인정보처리방침 페이지(/privacy/) 내용과 화면
// 홈페이지에 입력 폼, 쿠키, 방문 분석 도구, 새 외부 서비스를 넣으면 아래 내용도 함께 고쳐야 합니다.
// 내용을 고치면 EFFECTIVE(시행일)도 바꿉니다.
import { FONTS } from './lawyer.mjs';

const EFFECTIVE = '2026-12-30';
const NAME = '개인정보처리방침';
const TITLE = `${NAME} | 법률사무소 강물 이혜인 변호사`;
const DESC = '법률사무소 강물 이혜인 변호사 홈페이지의 개인정보처리방침입니다. 상담할 때 받는 정보, 이용 목적, 보관과 파기, 외부 서비스, 권리 행사 방법을 안내합니다.';
const EMAIL = 'hayden7321@naver.com';

const link = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;
const list = (items) => items.map((t) => `<p class="li">· ${t}</p>`).join('\n      ');

export function privacyPage(ctx) {
  const { SITE, TEL, shell } = ctx;
  const url = `${SITE}/privacy/`;
  const [y, m, d] = EFFECTIVE.split('-').map(Number);
  const date = `${y}년 ${m}월 ${d}일`;
  const contact = `전화 <a href="tel:${TEL}">010-7419-6670</a>, 이메일 <a href="mailto:${EMAIL}">${EMAIL}</a>`;

  const sections = [
    ['수집하는 정보와 방법', `<p>이 홈페이지에는 회원가입이나 상담 내용을 적는 입력란이 없습니다. 홈페이지에서 이름이나 연락처를 직접 입력받지 않습니다.</p>
      <p>전화, 이메일, 카카오톡, 네이버 예약으로 상담을 신청하시면 의뢰인이 알려 주시는 아래 정보를 받습니다.</p>
      ${list(['이름', '연락처', '상담 내용과 의뢰인이 보내 주시는 자료'])}`],
    ['이용 목적', `<p>받은 정보는 아래 목적으로만 씁니다.</p>
      ${list(['상담 신청 확인과 연락', '사건 검토와 법률 상담', '맡기신 사건의 처리'])}`],
    ['보관과 파기', `<p>이용 목적이 끝나면 지체 없이 파기합니다. 법에서 보관 기간을 정한 정보는 그 기간 동안 보관한 뒤 파기합니다.</p>
      <p>전자 파일은 되살릴 수 없게 지우고, 종이 문서는 분쇄하거나 태웁니다.</p>`],
    ['제3자 제공', `<p>받은 정보를 다른 사람이나 회사에 제공하지 않습니다. 다만 아래의 경우는 예외입니다.</p>
      ${list(['의뢰인이 동의한 경우', '법에 따라 제공해야 하는 경우'])}`],
    ['외부 서비스와 접속 기록', `<p>이 홈페이지는 쿠키를 만들지 않으며, 방문 분석 도구나 광고 추적 도구를 쓰지 않습니다. 다만 홈페이지를 보여 드리는 과정에서 아래 외부 서비스에 접속 정보가 전달됩니다.</p>
      ${list([
    `<strong>Netlify</strong>: 홈페이지를 운영하는 서버입니다. 접속할 때 IP 주소, 접속 시각, 본 페이지 주소, 브라우저 정보가 전달됩니다. ${link('https://www.netlify.com/privacy/', 'Netlify 개인정보처리방침')}`,
    `<strong>구글 폰트</strong>: 일부 페이지의 글꼴을 구글 서버에서 불러옵니다. 이때 IP 주소와 브라우저 정보가 구글에 전달됩니다. ${link('https://policies.google.com/privacy?hl=ko', '구글 개인정보처리방침')}`,
  ])}
      <p>Netlify와 구글은 미국 회사이므로 접속 정보가 해외 서버에서 처리될 수 있습니다. 브라우저에서 글꼴 내려받기를 막으면 구글에 전달되지 않으며, 이 경우에도 홈페이지를 볼 수 있습니다.</p>
      <p>아래 서비스는 링크를 눌렀을 때만 이동합니다. 이동한 뒤에는 그 서비스의 방침이 적용됩니다.</p>
      ${list([
    `<strong>카카오톡 채널</strong>: ${link('https://www.kakao.com/policy/privacy?lang=ko', '카카오 개인정보처리방침')}`,
    `<strong>네이버 예약, 네이버 지도, 네이버 블로그</strong>: ${link('https://policy.naver.com/policy/privacy.html', '네이버 개인정보처리방침')}`,
    '<strong>유튜브, 인스타그램, 법률사무소 강물 홈페이지(kangmul.co.kr)</strong>: 각 서비스의 방침을 확인해 주세요.',
  ])}`],
    ['정보주체의 권리와 행사 방법', `<p>본인의 개인정보에 대해 언제든지 아래를 요청하실 수 있습니다.</p>
      ${list(['어떤 정보가 있는지 보기(열람)', '틀린 정보 고치기(정정)', '삭제', '이용을 멈추기(처리정지)', '동의 철회'])}
      <p>${contact}로 요청해 주세요. 본인인지 확인한 뒤 법에서 정한 기간 안에 처리하고 알려 드립니다. 위임을 받은 대리인도 요청할 수 있습니다.</p>
      <p>법에서 보관하도록 정한 정보는 바로 삭제하지 못할 수 있습니다. 그때는 이유를 알려 드립니다.</p>`],
    ['안전하게 지키는 방법', list([
      '홈페이지에서 개인정보를 입력받거나 저장하지 않습니다.',
      '홈페이지 접속은 암호화된 연결(HTTPS)로 이루어집니다.',
      '변호사는 변호사법 제26조에 따라 직무상 알게 된 비밀을 지킬 의무가 있습니다.',
    ])],
    ['개인정보 보호책임자', `<p>개인정보에 관한 문의, 불만, 피해 신고는 아래로 연락해 주세요.</p>
      ${list(['보호책임자: 이혜인 변호사(법률사무소 강물 대표변호사)', `전화: <a href="tel:${TEL}">010-7419-6670</a>`, `이메일: <a href="mailto:${EMAIL}">${EMAIL}</a>`])}`],
    ['권익침해 상담 기관', `<p>개인정보 침해에 대한 신고나 상담이 필요하면 아래 기관에 문의하실 수 있습니다.</p>
      ${list([
    `개인정보분쟁조정위원회: 1833-6972, ${link('https://www.kopico.go.kr', 'www.kopico.go.kr')}`,
    `한국인터넷진흥원 개인정보침해 신고센터: 국번 없이 118, ${link('https://privacy.kisa.or.kr', 'privacy.kisa.or.kr')}`,
    `경찰청: 국번 없이 182, ${link('https://ecrm.police.go.kr', 'ecrm.police.go.kr')}`,
  ])}`],
    ['시행일과 변경 안내', `<p>이 방침은 ${date}부터 시행합니다. 내용이 바뀌면 이 페이지에 바뀐 내용과 시행일을 알려 드립니다.</p>`],
  ];

  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: TITLE, description: DESC, url, inLanguage: 'ko', dateModified: EFFECTIVE, publisher: { '@type': 'LegalService', '@id': `${SITE}/#organization`, name: '법률사무소 강물', url: `${SITE}/` } },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: NAME, item: url },
      ],
    },
  ];
  const body = `<main>
  <nav class="crumb" aria-label="현재 위치"><a href="/">홈</a> › ${NAME}</nav>
  <article>
    <h1>${NAME}</h1>
    <div class="date">시행일 ${date}</div>
    <p class="summary">법률사무소 강물(대표변호사 이혜인)은 의뢰인의 개인정보를 소중히 다루며 개인정보 보호법을 지킵니다. 이 방침은 이혜인 변호사 홈페이지(hyeinlaw.com)와 이 홈페이지를 통한 상담에 적용됩니다.</p>
    <div class="body">
      ${sections.map(([h, html], i) => `<h2>${i + 1}. ${h}</h2>\n      ${html}`).join('\n      ')}
    </div>
  </article>
</main>`;
  const css = `
.body h2{line-height:1.5;margin-top:40px}
.body a{overflow-wrap:anywhere}`;
  return shell({ title: TITLE, desc: DESC, url, ld, body, extraCss: css, extraHead: FONTS });
}

export const PRIVACY_DATE = EFFECTIVE;
