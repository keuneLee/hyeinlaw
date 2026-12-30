// 분야별 페이지(/practice/criminal/, /practice/civil/, /practice/divorce/) 내용과 화면
// 문구를 고칠 때는 이 파일의 AREAS / COMMON_FAQ만 고치면 됩니다.

const WAY_CHAT = ['물어보지 않아도 진행 상황을 압니다', '의뢰인·변호사·송무팀이 함께 있는 단톡방에서 일정과 진행 상황을 그때그때 공유합니다.'];
const WAY_DOC = ['서면은 제출 전에 먼저 확인하세요', '법원과 수사기관에 내는 서면은 제출 전에 의뢰인이 사실관계를 먼저 확인합니다.'];
const WAY_COURT = ['수원지방법원·공소청까지 걸어서 1분', '조사·재판 당일 사무실에서 미리 준비하고 함께 이동합니다.'];
const WAY_TEAM = ['담당 변호사가 재판 중이어도 답을 받습니다', '같은 방의 다른 변호사와 송무팀이 바로 답합니다.'];

export const AREAS = [
  {
    key: 'criminal', name: '형사', title: '형사사건', cats: ['형사'],
    seoTitle: '수원 형사전문변호사 이혜인 | 법률사무소 강물',
    desc: '수원지방법원·공소청 도보 1분, 법률사무소 강물 이혜인 대표변호사. 경찰 조사 동석부터 재판까지 직접 대응합니다. 대법원 국선변호인·경기도 고문변호사·서울남대문경찰서 정보공개자문위원.',
    lead: '경찰 출석 요구를 받은 날부터 재판이 끝나는 날까지, 이혜인 대표변호사가 사건을 직접 맡아 대응합니다.',
    cred: ['대법원 국선변호인', '경기도 고문변호사', '서울남대문경찰서 정보공개자문위원'],
    types: [['폭행·상해', '특수폭행·공무집행방해 포함'], ['성범죄', '강제추행·준강간·카메라등이용촬영'], ['사기', '특경법 사기, 보이스피싱 연루'], ['횡령·배임', '업무상 횡령·배임'], ['음주운전·교통사고', '위험운전치상·도주치상'], ['명예훼손·모욕·협박', '정보통신망법 위반 포함'], ['스토킹·가정폭력', '접근금지 등 임시조치 대응'], ['마약류관리법 위반', '투약·소지·수수'], ['피해자 측 고소 대리', '고소장 작성부터 수사 대응까지'], ['구속 사건', '구속적부심·보석 청구'], ['형사 항소·상고', '1심 판결 이후 대응'], ['형사 합의', '합의서 작성·공탁']],
    ways: [WAY_CHAT, WAY_DOC, WAY_COURT, ['형사와 민사가 얽혀도 한 곳에서', '형사 합의와 민사 손해배상을 함께 처리합니다.']],
    faq: [
      ['경찰에서 출석 요구 전화를 받았습니다. 바로 가야 하나요?', '출석 날짜는 조율할 수 있습니다. 조사에서 한 진술은 이후 절차에서 그대로 증거가 되므로, 조사 전에 사실관계를 정리하고 진술 방향을 변호사와 상의하는 것이 좋습니다. 피의자신문에는 변호인이 동석할 수 있습니다.'],
      ['경찰 조사 전에 무엇을 준비하면 되나요?', '사건 경위를 시간 순서대로 적은 메모, 관련 메시지·통화기록·영수증, 상대방과 주고받은 연락을 준비하세요. 기억이 불확실한 부분은 추측으로 답하지 않는 것이 원칙입니다.'],
      ['억울하게 고소를 당했습니다. 가장 먼저 할 일은 무엇인가요?', '상대방 주장과 다른 객관적 증거(CCTV, 메시지, 위치기록 등)를 빨리 확보해야 합니다. CCTV는 보관 기간이 짧은 경우가 많아 시간이 지나면 지워질 수 있습니다.'],
      ['불송치 결정은 무엇인가요?', '경찰이 수사 결과 혐의가 인정되지 않는다고 보고 사건을 검사에게 넘기지 않는 결정입니다. 법원의 무죄 판결과는 다릅니다. 고소인은 불송치 통지를 받은 날부터 3개월 안에 이의신청할 수 있고, 이의신청이 있으면 사건은 검사에게 송치됩니다.'],
      ['피해자와 합의하면 처벌을 받지 않나요?', '범죄 종류에 따라 다릅니다. 폭행·협박·명예훼손처럼 피해자가 처벌을 원하지 않으면 처벌할 수 없는 범죄는 합의로 사건이 끝날 수 있습니다. 그 밖의 범죄는 합의가 처벌을 없애지는 않지만, 형을 정할 때 유리한 사정으로 반영됩니다.'],
      ['집행유예와 선고유예는 어떻게 다른가요?', '선고유예는 형의 선고 자체를 미루는 것으로, 2년이 지나면 면소된 것으로 봅니다. 집행유예는 형을 선고하되 1년에서 5년 사이로 집행을 미루는 것으로, 그 기간이 지나면 형 선고의 효력이 없어집니다.'],
      ['가족이 구속됐습니다. 지금 무엇을 할 수 있나요?', '구속이 적법한지 다시 판단해 달라는 구속적부심사, 조건을 걸고 풀어달라는 보석을 청구할 수 있습니다. 1심에서 실형을 받았다면 항소심에서 형을 다툴 수 있습니다.'],
    ],
  },
  {
    key: 'civil', name: '민사', title: '민사소송', cats: ['민사'],
    seoTitle: '수원 민사전문변호사 이혜인 | 법률사무소 강물',
    desc: '동국대학교 법과대학 민사소송법 대우교수 이혜인 대표변호사. 대여금·보증금 반환·건물인도·손해배상·가압류·가처분 사건을 수원지방법원 도보 1분 거리에서 맡습니다.',
    lead: '빌려준 돈, 돌려받지 못한 보증금, 나가지 않는 임차인처럼 돈과 재산이 걸린 분쟁을 소송 전 보전처분부터 판결까지 맡습니다.',
    cred: ['동국대학교 법과대학 민사소송법 대우교수', '경기도 고문변호사', '대법원 국선변호인'],
    types: [['대여금 반환 소송', '원고·피고, 항소심 포함'], ['임대차 분쟁', '보증금 반환, 건물인도, 밀린 월세'], ['가압류·가처분', '처분금지·점유이전금지가처분'], ['손해배상', '사기 피해 손해배상, 부당한 청구 방어'], ['매매계약 분쟁', '부동산 매매·계약금 반환'], ['공사대금·물품대금', '미수금 청구'], ['경매 관련 소송', '배당이의 등'], ['지급명령·내용증명', '지급명령 신청, 내용증명 작성·발송']],
    ways: [WAY_CHAT, WAY_DOC, WAY_TEAM, ['형사와 민사가 얽혀도 한 곳에서', '사기 피해의 형사 고소와 민사 손해배상을 함께 처리합니다.']],
    faq: [
      ['차용증 없이 돈을 빌려줬는데 돌려받을 수 있나요?', '차용증이 없어도 계좌이체 내역, 문자·카카오톡 메시지, 통화 녹음 등으로 빌려준 사실을 증명할 수 있습니다. 상대방이 "빌린 게 아니라 받은 돈"이라고 다투는 경우가 많아, 갚기로 한 대화가 남아 있는지가 중요합니다.'],
      ['청구 금액이 3,000만원 이하면 절차가 다른가요?', '네. 소송목적의 값이 3,000만원 이하인 민사사건은 소액사건으로 처리되어 일반 소송보다 간단한 절차로 진행됩니다. 법원이 먼저 상대방에게 이행권고결정을 보내고, 상대방이 이의하면 재판이 열리는 경우도 있습니다.'],
      ['소송 전에 가압류나 가처분을 꼭 해야 하나요?', '상대방이 재산을 팔거나 숨길 걱정이 있으면 판결 전에 재산을 묶어두는 가압류·가처분을 먼저 검토합니다. 건물인도 소송 전에는 소송 도중 점유자가 바뀌지 않도록 점유이전금지가처분을 먼저 하기도 합니다.'],
      ['받을 돈이 오래됐는데 아직 청구할 수 있나요?', '일반적인 민사채권은 10년, 상거래로 생긴 채권은 5년이 지나면 소멸시효가 완성됩니다. 불법행위 손해배상은 손해와 가해자를 안 날부터 3년, 불법행위가 있은 날부터 10년 안에 청구해야 합니다.'],
      ['계약이 끝났는데 집주인이 보증금을 돌려주지 않으면 어떻게 하나요?', '이사를 가야 한다면 먼저 임차권등기명령을 신청해 등기가 된 것을 확인하고 이사하세요. 그래야 이사 후에도 보증금에 대한 권리가 유지됩니다. 그다음 보증금 반환 소송이나 지급명령으로 청구합니다.'],
    ],
  },
  {
    key: 'divorce', name: '가사', title: '이혼·가사', cats: ['가사', '이혼'],
    seoTitle: '수원 이혼전문변호사 이혜인 | 법률사무소 강물',
    desc: '법률사무소 강물 이혜인 대표변호사. 이혼·재산분할·위자료·상간자 소송·양육권 사건을 수원지방법원 도보 1분 거리에서 맡습니다. 서면은 제출 전 의뢰인이 먼저 확인합니다.',
    lead: '이혼과 재산분할, 상간자 소송처럼 감정과 재산이 함께 걸린 사건을 이혜인 대표변호사가 처음부터 끝까지 직접 맡습니다.',
    cred: ['동국대학교 법과대학 민사소송법 대우교수', '경기도 고문변호사', '대법원 국선변호인'],
    types: [['협의이혼·재판상 이혼', '이혼 청구·방어'], ['재산분할·위자료', '1심·항소심'], ['상간자 손해배상 청구', '원고·피고'], ['양육권·친권·양육비', '양육비 변경·이행 청구 포함'], ['면접교섭', '면접교섭 방식 결정·변경'], ['사실혼 해소', '재산분할·위자료'], ['상속재산분할·유류분', '상속인 간 분쟁'], ['가사 보전처분', '재산분할 전 가압류·가처분']],
    ways: [WAY_CHAT, ['서면은 제출 전에 먼저 확인하세요', '부부 사이 일이 사실과 다르게 적힌 채 제출되지 않도록, 모든 서면은 의뢰인이 먼저 확인합니다.'], WAY_COURT, ['이혼과 형사가 얽혀도 한 곳에서', '이혼과 형사 고소, 재산분할과 가압류를 함께 처리합니다.']],
    faq: [
      ['협의이혼과 재판상 이혼은 어떻게 다른가요?', '협의이혼은 부부가 합의해 가정법원의 확인을 받는 방식입니다. 법원 안내를 받은 날부터 양육할 자녀가 있으면 3개월, 없으면 1개월이 지나야 이혼의사 확인을 받을 수 있습니다. 합의가 안 되면 법이 정한 이혼 사유를 들어 재판상 이혼을 청구합니다.'],
      ['재판으로 이혼하려면 어떤 사유가 있어야 하나요?', '민법 제840조는 배우자의 부정행위, 악의의 유기, 배우자나 그 직계존속의 심히 부당한 대우, 3년 이상 생사불명, 그 밖에 혼인을 계속하기 어려운 중대한 사유 등을 이혼 사유로 정하고 있습니다.'],
      ['재산분할은 어떤 재산이 대상이 되나요?', '혼인 중에 부부가 함께 모은 재산이 대상이며, 누구 명의인지는 상관없습니다. 혼인 전부터 가진 재산이나 상속·증여받은 재산은 원칙적으로 빠지지만, 그 재산을 유지하거나 늘리는 데 기여했다면 포함될 수 있습니다. 재산분할은 이혼한 날부터 2년 안에 청구해야 합니다.'],
      ['이혼 전에 배우자가 재산을 빼돌릴까 걱정되면 어떻게 하나요?', '재산분할 청구에 앞서 상대방 재산에 가압류·가처분을 신청해 처분을 막을 수 있습니다. 이미 재산을 빼돌렸다면 그 행위를 취소해 달라고 청구할 수도 있습니다.'],
      ['배우자의 외도 상대방에게 소송할 수 있나요?', '배우자의 부정행위 상대방에게 정신적 손해에 대한 위자료를 청구할 수 있고, 이혼하지 않아도 청구할 수 있습니다. 부정행위와 그 상대방을 안 날부터 3년 안에 청구해야 합니다. 혼인관계가 이미 파탄된 뒤의 관계는 책임이 인정되지 않을 수 있습니다.'],
      ['양육권과 양육비는 어떻게 정해지나요?', '법원은 자녀의 복리를 기준으로 양육자를 정합니다. 양육비는 부모의 소득과 자녀 나이에 따라 법원의 양육비 산정기준표를 참고해 정합니다.'],
    ],
  },
];

export const COMMON_FAQ = [
  ['상담은 어떻게 신청하나요?', '카카오톡 상담, 네이버 예약, 전화(010-7419-6670) 중 편한 방법으로 신청하시면 됩니다. 주말과 야간에도 상담할 수 있습니다.'],
  ['선임하면 진행 상황은 어떻게 알 수 있나요?', '의뢰인, 담당 변호사들, 송무팀이 함께 있는 단톡방을 만들어 기일·서면·진행 상황을 그때그때 알려드립니다. 따로 물어보지 않아도 사건이 어디까지 왔는지 알 수 있습니다.'],
  ['법원이나 수사기관에 내는 서면을 제가 볼 수 있나요?', '네. 모든 서면은 제출 전에 의뢰인이 먼저 확인합니다. 사실관계가 틀린 채 제출되는 일을 막기 위해서입니다.'],
  ['사무실은 어디에 있나요?', '법률사무소 강물은 광교 법조타운 내에 3개의 사무실을 운영중입니다.\n\n[본관] 경기 수원시 영통구 광교중앙로266번길 22, 4층\n[신관 1] 경기 수원시 영통구 광교중앙로248번길 7-1, 7층\n[신관 2] 경기 수원시 영통구 광교중앙로248번길 95-1, 6층\n\n최초 상담은 본관에서 진행하고 있으나, 전체 회의 등으로 본관 사용이 어려울 때에는 신관으로 안내드리고 있습니다. 상담 예약 시 장소 확정드리겠습니다.\n\n수원지방법원·공소청까지 걸어서 1분 거리이며 주차 가능합니다.'],
  ['비용은 얼마인가요?', '사건 종류와 진행 단계에 따라 다릅니다. 상담 때 사건 내용을 듣고 안내해 드립니다.'],
];

const PRACTICE_CSS = `
:root{--ink:#1A1A1A;--muted:#6B6B66;--faint:#9A9A95;--rule:rgba(26,26,26,.12);--bg:#F5F3EE;--accent:#2B4C7E;--al:#EBF0F8;--gold:#C9A84C}
*{box-sizing:border-box;margin:0;padding:0;min-width:0}
html{scroll-padding-top:72px}
body{font-family:'Noto Sans KR',-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;color:var(--ink);background:#fff;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip}
a{color:inherit}
.top{position:sticky;top:0;z-index:50;height:64px;display:flex;align-items:center;gap:28px;padding:0 32px;background:rgba(255,255,255,.97);border-bottom:1px solid var(--rule)}
.top img{box-sizing:content-box;height:17px;width:auto;padding:3.5px 0;display:block}
.top nav{display:flex;gap:26px;margin-left:auto;font-size:14px;color:#444}
.top nav a{text-decoration:none}
.top nav a[aria-current]{color:var(--accent);font-weight:700}
.top-cta{font-size:13px;font-weight:500;color:#fff!important;background:var(--accent);padding:9px 18px;border-radius:2px;text-decoration:none}
.areas{display:none}
.crumb{font-size:12px;color:var(--faint);padding:22px 32px 0;max-width:1080px;margin:0 auto}
.crumb a{text-decoration:none}
.hero{max-width:1080px;margin:0 auto;padding:28px 32px 48px;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:40px;align-items:center}
.tag{display:inline-block;font-size:12px;color:var(--accent);background:var(--al);padding:5px 14px;border-radius:2px;margin-bottom:14px}
h1{font-family:'Noto Serif KR',serif;font-size:44px;line-height:1.15;font-weight:700;word-break:keep-all;margin-bottom:16px}
.lead{font-size:17px;line-height:1.8;color:#444;word-break:keep-all;margin-bottom:24px}
.btns{display:flex;flex-wrap:wrap;gap:8px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;font-size:14px;font-weight:500;padding:0 22px;border-radius:2px;text-decoration:none}
.k{background:#FEE500;color:#1A1A1A}.n{background:#03C75A;color:#fff}.t{background:#DCE6F5;color:#1F3A63;border:1px solid #B9CBE6}
.lawyer{background:var(--bg);border-radius:6px;padding:28px;display:flex;gap:24px;align-items:center}
.lawyer img{width:136px;height:168px;object-fit:cover;object-position:center top;border-radius:4px;flex-shrink:0}
.lawyer strong{display:block;font-size:22px;margin-bottom:4px}
.lawyer em{display:block;font-style:normal;font-size:15px;color:var(--accent);margin-bottom:10px}
.lawyer ul{list-style:none;font-size:15px;line-height:1.8;color:#555;word-break:keep-all}
.band{background:var(--bg)}
.sec{max-width:1080px;margin:0 auto;padding:56px 32px}
.sec h2{font-family:'Noto Serif KR',serif;font-size:28px;line-height:1.3;margin-bottom:24px;word-break:keep-all}
.ways{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 48px}
.ways h3{font-size:17px;margin-bottom:6px;word-break:keep-all}
.ways h3::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--gold);margin-right:10px;vertical-align:middle}
.ways p{font-size:15px;line-height:1.8;color:#555;word-break:keep-all}
.types{list-style:none;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--rule);border-left:1px solid var(--rule)}
.types li{background:#fff;padding:20px 22px;font-size:15px;font-weight:500;word-break:keep-all;border-right:1px solid var(--rule);border-bottom:1px solid var(--rule)}
.types small{display:block;font-weight:400;font-size:13px;color:var(--muted);margin-top:4px}
.cases a{display:grid;grid-template-columns:84px minmax(0,1fr) auto;gap:16px;align-items:center;padding:18px 0;border-bottom:1px solid var(--rule);text-decoration:none}
.cases a:first-child{border-top:1px solid var(--rule)}
.cases .d{font-size:13px;color:var(--faint)}
.cases .ti{font-size:15px;font-weight:500;word-break:keep-all}
.cases .ti small{display:block;font-weight:400;font-size:13px;color:var(--muted);margin-top:2px}
.cases .r{font-size:14px;font-weight:700;color:var(--accent);text-align:right}
.more{display:inline-block;margin-top:18px;font-size:14px;color:var(--accent);text-decoration:none}
.faq details{border-bottom:1px solid var(--rule)}
.faq details:first-of-type{border-top:1px solid var(--rule)}
.faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:16px;align-items:center;padding:20px 0;font-size:16px;font-weight:500;word-break:keep-all;min-height:44px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font-size:22px;color:var(--accent);flex-shrink:0;line-height:1}
.faq details[open] summary::after{content:"–"}
.faq summary:focus-visible,.btn:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.faq p{font-size:15px;line-height:1.85;color:#555;padding:0 0 22px;word-break:keep-all;white-space:pre-line}
.faq h3{font-size:15px;color:var(--muted);font-weight:500;margin:36px 0 8px}
.call{background:#0F1B2E;color:#fff}
.call .sec{display:flex;flex-wrap:wrap;gap:20px 40px;align-items:center;justify-content:space-between}
.call h2{color:#fff;margin:0}
.call p{color:rgba(255,255,255,.65);font-size:15px;margin-top:8px}
footer{background:#0A0A0A;color:rgba(255,255,255,.4);font-size:12px;line-height:2;text-align:center;padding:26px 20px}
footer nav{display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center}
footer a{color:rgba(255,255,255,.55);text-decoration:none}
.mobile-bar{display:none}
@media(max-width:900px){.types{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:700px){
  .top{padding:0 20px}.top nav{display:none}
  .areas{display:flex;gap:6px;padding:10px 20px;border-bottom:1px solid var(--rule);overflow-x:auto}
  .areas a{flex:none;font-size:14px;padding:6px 14px;border-radius:999px;border:1px solid var(--rule);text-decoration:none}
  .areas a[aria-current]{background:var(--accent);border-color:var(--accent);color:#fff}
  .crumb{padding:16px 20px 0}
  .hero{grid-template-columns:minmax(0,1fr);padding:18px 20px 36px;gap:24px}
  h1{font-size:30px}.lead{font-size:16px}
  .hero .btns .btn{flex:1 1 100%}
  .lawyer{flex-direction:column;align-items:flex-start;padding:24px;gap:18px}
  .lawyer img{width:150px;height:186px}
  .sec{padding:40px 20px}.sec h2{font-size:23px}
  .ways,.types{grid-template-columns:minmax(0,1fr)}.ways{gap:22px}
  .cases a{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"ti ti" "d r";gap:6px 10px}
  .cases .ti{grid-area:ti}.cases .d{grid-area:d}.cases .r{grid-area:r}
  .mobile-bar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));position:fixed;left:0;right:0;bottom:0;z-index:60;padding-bottom:env(safe-area-inset-bottom);background:#fff;box-shadow:0 -2px 12px rgba(0,0,0,.08)}
  .mobile-bar a{display:flex;align-items:center;justify-content:center;height:56px;font-size:14px;font-weight:500;text-decoration:none}
  footer{padding-bottom:calc(84px + env(safe-area-inset-bottom))}
}`;

export function practicePage(area, cases, ctx) {
  const { SITE, KAKAO, NAVER_BOOKING, TEL, CHANNELS, esc, jsonForScript, formatDate, columns = [] } = ctx;
  const url = `${SITE}/practice/${area.key}/`;
  const allFaq = [...area.faq, ...COMMON_FAQ];
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'WebPage', name: area.seoTitle, description: area.desc, url, inLanguage: 'ko',
      about: { '@type': 'LegalService', '@id': `${SITE}/#organization`, name: '법률사무소 강물' },
      author: { '@type': 'Person', '@id': `${SITE}/#hyein-lee`, name: '이혜인', jobTitle: '대표변호사' },
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: allFaq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: area.title, item: url },
      ],
    },
  ];
  const nav = AREAS.map((a) => `<a href="/practice/${a.key}/"${a.key === area.key ? ' aria-current="page"' : ''}>${a.name}</a>`).join('');
  const qa = (list) => list.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n      ');
  const casesHtml = cases.length
    ? `<div class="band">
  <section class="sec">
    <h2>${area.name} 승소사례</h2>
    <div class="cases">
      ${cases.map((c) => `<a href="${c.url}"><span class="d">${esc(formatDate(c.date))}</span><span class="ti">${esc(c.title)}${c.summary ? `<small>${esc(c.summary)}</small>` : ''}</span><span class="r">${esc(c.result)}</span></a>`).join('\n      ')}
    </div>
    <a class="more" href="/#cases">승소사례 전체 보기 →</a>
  </section>
  </div>`
    : '';

  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(area.seoTitle)}</title>
<meta name="description" content="${esc(area.desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="법률사무소 강물">
<meta property="og:locale" content="ko_KR">
<meta property="og:title" content="${esc(area.seoTitle)}">
<meta property="og:description" content="${esc(area.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="법률사무소 강물 변호사 단체사진">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#2B4C7E">
<link rel="icon" type="image/x-icon" href="/assets/favicon.ico">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&family=Noto+Serif+KR:wght@600;700&display=swap" rel="stylesheet">
<script type="application/ld+json">${jsonForScript(ld)}</script>
<style>${PRACTICE_CSS}</style>
</head>
<body>
<header class="top">
  <a href="/" aria-label="법률사무소 강물 이혜인 변호사 홈"><img src="/assets/logo-color.png" alt="법률사무소 강물" width="109" height="17"></a>
  <nav aria-label="분야">${nav}<a href="/#cases">승소사례</a><a href="/#contact">오시는 길</a></nav>
  <a class="top-cta" href="/#contact">상담 예약</a>
</header>
<nav class="areas" aria-label="분야">${nav}</nav>
<main>
  <nav class="crumb" aria-label="현재 위치"><a href="/">홈</a> › ${esc(area.title)}</nav>
  <section class="hero">
    <div>
      <span class="tag">${esc(area.name)}</span>
      <h1>${esc(area.title)}</h1>
      <p class="lead">${esc(area.lead)}</p>
      <div class="btns">
        <a class="btn k" href="${KAKAO}" target="_blank" rel="noopener">카카오톡 상담</a>
        <a class="btn n" href="${NAVER_BOOKING}" target="_blank" rel="noopener">네이버 예약</a>
        <a class="btn t" href="tel:${TEL}">전화 010-7419-6670</a>
      </div>
    </div>
    <div class="lawyer">
      <img src="/assets/lee-hyein-profile.jpg" alt="이혜인 변호사">
      <div>
        <strong>이혜인 변호사</strong>
        <em>법률사무소 강물 대표변호사</em>
        <ul>${area.cred.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      </div>
    </div>
  </section>
  <div class="band">
  <section class="sec">
    <h2>강물은 이렇게 진행합니다</h2>
    <div class="ways">
      ${area.ways.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('\n      ')}
    </div>
  </section>
  </div>
  <section class="sec">
    <h2>이런 사건을 맡습니다</h2>
    <ul class="types">
      ${area.types.map(([t, s]) => `<li>${esc(t)}${s ? `<small>${esc(s)}</small>` : ''}</li>`).join('\n      ')}
    </ul>
  </section>
  ${casesHtml}
  ${columns.length ? `<section class="sec">
    <h2>${area.name} 칼럼</h2>
    <div class="cases">
      ${columns.map((c) => `<a href="${c.url}"><span class="d">${esc(area.name)}</span><span class="ti">${esc(c.title)}${c.summary ? `<small>${esc(c.summary)}</small>` : ''}</span><span class="r"></span></a>`).join('\n      ')}
    </div>
    <a class="more" href="/column/">칼럼 전체 보기 →</a>
  </section>` : ''}
  <section class="sec faq">
    <h2>${esc(area.title)} 자주 묻는 질문</h2>
      ${qa(area.faq)}
    <h3>상담·선임 안내</h3>
      ${qa(COMMON_FAQ)}
  </section>
  <div class="call">
    <section class="sec">
      <div>
        <h2>비슷한 일로 고민 중이신가요?</h2>
        <p>사건 경위를 간단히 말씀해주시면 검토 후 연락드립니다.</p>
      </div>
      <div class="btns">
        <a class="btn k" href="${KAKAO}" target="_blank" rel="noopener">카카오톡 상담</a>
        <a class="btn n" href="${NAVER_BOOKING}" target="_blank" rel="noopener">네이버 예약</a>
      </div>
    </section>
  </div>
</main>
<footer>
  <div>© ${new Date().getFullYear()} 법률사무소 강물 · 대표변호사 이혜인 · 경기 수원시 영통구 광교중앙로266번길 22, 4층 · 010-7419-6670</div>
  <nav aria-label="이혜인 변호사 채널과 개인정보처리방침">${CHANNELS.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}<a href="https://kangmul.co.kr/privacy" target="_blank" rel="noopener" style="color:rgba(255,255,255,.85);font-weight:500">개인정보처리방침</a></nav>
</footer>
<div class="mobile-bar" aria-label="빠른 상담">
  <a href="tel:${TEL}" class="t">전화 상담</a>
  <a href="${KAKAO}" class="k" target="_blank" rel="noopener">카카오톡</a>
  <a href="${NAVER_BOOKING}" class="n" target="_blank" rel="noopener">네이버 예약</a>
</div>
<script src="/assets/reveal.js" defer></script>
</body>
</html>
`;
}
