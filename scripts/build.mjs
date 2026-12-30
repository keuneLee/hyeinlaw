// hyeinlaw.com 빌드 스크립트
// - 노션 승소사례 DB를 읽어 사례별 개별 페이지(/cases/…/)를 미리 만든다 (검색엔진·AI가 읽을 수 있게)
// - 홈(index.html)의 승소사례 목록을 HTML에 미리 넣는다
// - 분야별 페이지(/practice/…/)를 만든다 (내용은 scripts/practice.mjs)
// - 변호사 소개 페이지(/lawyer/)를 만든다 (내용은 scripts/lawyer.mjs)
// - 개인정보처리방침 페이지(/privacy/)를 만든다 (내용은 scripts/privacy.mjs)
// - 노션 칼럼 표를 읽어 칼럼 페이지(/column/…/)와 RSS(/rss.xml)를 만든다
// - sitemap.xml을 자동으로 만든다
// 실행: node scripts/build.mjs  (Netlify가 배포할 때 자동 실행)
import fs from 'node:fs/promises';
import path from 'node:path';
import { AREAS, practicePage } from './practice.mjs';
import { lawyerPage } from './lawyer.mjs';
import { privacyPage, PRIVACY_DATE } from './privacy.mjs';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'dist');
const SITE = 'https://hyeinlaw.com';
const NOTION_DB_ID = '3c3033e5a59780d9841bfd8a6f57fc75';
const COLUMN_DB_ID = '43e033e5a59781e4a756de37d6328e2d';   // 노션 '칼럼' 표
const NOTION_VERSION = '2022-06-28';
const KEY = process.env.NOTION_API_KEY;
const CONTEXT = process.env.CONTEXT || 'local';        // Netlify: production / deploy-preview / branch-deploy
const MOCK = process.env.NOTION_MOCK;                  // 로컬 테스트용 JSON 경로
const STATIC_EXT = new Set(['.html', '.xml', '.txt', '.jpg', '.jpeg', '.png', '.webp', '.svg', '.ico']);
const SKIP_FILES = new Set(['README.md']);

const KAKAO = 'https://pf.kakao.com/_xbGxbxgn';
const NAVER_BOOKING = 'https://booking.naver.com/booking/6/bizes/1549404';
const TEL = '01074196670';
const CHANNELS = [
  ['네이버 블로그', 'https://blog.naver.com/zplateead43'],
  ['유튜브', 'https://www.youtube.com/@hyeinlaw'],
  ['인스타그램', 'https://www.instagram.com/kangmul_lawyer_lee'],
  ['네이버 플레이스', 'https://naver.me/FBeZzbwI'],
  ['법률사무소 강물', 'https://kangmul.co.kr/lawyer/%EC%9D%B4%ED%98%9C%EC%9D%B8'],
];

/* ---------- 공통 유틸 ---------- */
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nid = (id) => String(id || '').replace(/-/g, '').toLowerCase();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const formatDate = (s) => { if (!s) return ''; const [y, m] = s.split('-'); return `${y}.${m || ''}`; };
const formatDateLong = (s) => { if (!s) return ''; const [y, m, d] = s.split('-'); return `${y}년 ${Number(m)}월${d ? ` ${Number(d)}일` : ''}`; };
const jsonForScript = (v) => JSON.stringify(v).replace(/</g, '\\u003c');
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

async function notion(url, options = {}, attempt = 0) {
  const res = await fetch(url, {
    ...options,
    headers: { Authorization: `Bearer ${KEY}`, 'Notion-Version': NOTION_VERSION, 'Content-Type': 'application/json' },
  });
  if (res.status === 429 && attempt < 5) {
    await sleep((Number(res.headers.get('retry-after')) || 1) * 1000);
    return notion(url, options, attempt + 1);
  }
  if (!res.ok) throw new Error(`Notion ${res.status} ${url}`);
  return res.json();
}

/* ---------- 노션 데이터 ---------- */
async function loadCasesFromNotion() {
  const pages = [];
  let cursor;
  do {
    const data = await notion(`https://api.notion.com/v1/databases/${NOTION_DB_ID}/query`, {
      method: 'POST',
      body: JSON.stringify({
        filter: { property: '공개여부', checkbox: { equals: true } },
        sorts: [{ property: '날짜', direction: 'descending' }],
        page_size: 100,
        ...(cursor ? { start_cursor: cursor } : {}),
      }),
    });
    pages.push(...data.results);
    cursor = data.has_more ? data.next_cursor : undefined;
  } while (cursor);

  const cases = pages.map(pageToCase).filter((c) => c.title);
  // 본문 블록 (동시에 3개씩)
  for (let i = 0; i < cases.length; i += 3) {
    await Promise.all(cases.slice(i, i + 3).map(async (c) => { c.blocks = await loadBlocks(c.id); }));
  }
  return cases;
}

async function loadBlocks(pageId) {
  const blocks = [];
  let cursor;
  do {
    const qs = `page_size=100${cursor ? `&start_cursor=${cursor}` : ''}`;
    const data = await notion(`https://api.notion.com/v1/blocks/${pageId}/children?${qs}`, { method: 'GET' });
    blocks.push(...data.results);
    cursor = data.has_more ? data.next_cursor : undefined;
  } while (cursor);
  // 표의 행은 표 블록의 하위 블록으로 따로 읽어야 한다
  for (const b of blocks) {
    if (b.type === 'table') b.table.children = await loadBlocks(b.id);
  }
  return blocks;
}

async function loadColumnsFromNotion() {
  const pages = [];
  let cursor;
  do {
    const data = await notion(`https://api.notion.com/v1/databases/${COLUMN_DB_ID}/query`, {
      method: 'POST',
      body: JSON.stringify({
        filter: { property: '공개여부', checkbox: { equals: true } },
        sorts: [{ property: '날짜', direction: 'descending' }],
        page_size: 100,
        ...(cursor ? { start_cursor: cursor } : {}),
      }),
    });
    pages.push(...data.results);
    cursor = data.has_more ? data.next_cursor : undefined;
  } while (cursor);
  const plain = (arr) => (arr || []).map((t) => t.plain_text).join('');
  const cols = pages.map((page) => {
    const p = page.properties || {};
    return {
      id: page.id,
      title: plain(p['제목']?.title).trim(),
      categories: (p['분야']?.multi_select || []).map((o) => o.name),
      date: p['날짜']?.date?.start || page.created_time?.slice(0, 10) || '',
      summary: plain(p['요약']?.rich_text).trim(),
      slugWish: plain(p['주소']?.rich_text).trim(),
      lastEdited: page.last_edited_time || '',
    };
  }).filter((c) => c.title);
  for (let i = 0; i < cols.length; i += 3) {
    await Promise.all(cols.slice(i, i + 3).map(async (c) => { c.blocks = await loadBlocks(c.id); }));
  }
  return cols;
}

function pageToCase(page) {
  const p = page.properties || {};
  const plain = (arr) => (arr || []).map((t) => t.plain_text).join('');
  const cat = p['분야'];
  const categories = cat?.multi_select ? cat.multi_select.map((o) => o.name) : cat?.select?.name ? [cat.select.name] : [];
  return {
    id: page.id,
    title: plain(p['사건명']?.title).trim(),
    categories,
    category: categories.join(' · '),
    date: p['날짜']?.date?.start || '',
    summary: plain(p['요약']?.rich_text).trim(),
    result: plain(p['결과']?.rich_text).trim(),
    lastEdited: page.last_edited_time || '',
  };
}

/* ---------- 본문 렌더링 ---------- */
function richText(arr) {
  return (arr || []).map((t) => {
    let s = esc(t.plain_text);
    const a = t.annotations || {};
    if (a.bold) s = `<strong>${s}</strong>`;
    if (a.italic) s = `<em>${s}</em>`;
    if (a.underline) s = `<u>${s}</u>`;
    if (a.strikethrough) s = `<s>${s}</s>`;
    if (a.code) s = `<code>${s}</code>`;
    if (t.href) s = `<a href="${esc(t.href)}" target="_blank" rel="noopener">${s}</a>`;
    return s;
  }).join('');
}

function renderTable(table) {
  const rows = (table.children || []).filter((r) => r.type === 'table_row').map((r) => r.table_row.cells || []);
  if (!rows.length) return '';
  const row = (cells, isHead) => `<tr>${cells.map((cell, i) => {
    const html = richText(cell);
    const scope = isHead ? 'col' : table.has_row_header && i === 0 ? 'row' : '';
    // 빈 칸은 제목 칸으로 표시하지 않는다
    return scope && html.trim() ? `<th scope="${scope}">${html}</th>` : `<td>${html}</td>`;
  }).join('')}</tr>`;
  const head = table.has_column_header ? rows.slice(0, 1) : [];
  const body = rows.slice(head.length);
  return `<div class="table-wrap" role="region" aria-label="표" tabindex="0"><table>${
    head.length ? `<thead>${row(head[0], true)}</thead>` : ''}${
    body.length ? `<tbody>${body.map((cells) => row(cells, false)).join('')}</tbody>` : ''}</table></div>`;
}

async function downloadImage(url, dir, n) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    const type = res.headers.get('content-type') || '';
    const ext = type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : type.includes('gif') ? 'gif' : 'jpg';
    const name = `img-${n}.${ext}`;
    await fs.writeFile(path.join(dir, name), Buffer.from(await res.arrayBuffer()));
    return name;
  } catch (e) {
    console.warn(`  ! 이미지 다운로드 실패 (${e.message}) — 원본 주소 사용`);
    return null;
  }
}

async function renderBlocks(c, dir) {
  const out = [];
  let img = 0;
  for (const b of c.blocks || []) {
    if (b.type === 'image') {
      img += 1;
      const src = b.image.type === 'external' ? b.image.external.url : b.image.file.url;
      // 노션 업로드 이미지는 주소가 1시간 뒤 만료되므로 빌드 때 내려받아 함께 배포
      const local = b.image.type === 'file' ? await downloadImage(src, dir, img) : null;
      // 노션 이미지 캡션에 "전화 상담"이라고 적으면, 누를 때 전화가 걸리는 배너가 된다
      const caption = (b.image.caption || []).map((t) => t.plain_text || '').join('').replace(/\s+/g, '');
      const isTel = caption === '전화상담';
      const alt = isTel ? '법률사무소 강물 이혜인 변호사 전화 상담 010-7419-6670' : `${c.title} 관련 자료${img > 1 ? ` ${img}` : ''}`;
      const tag = `<img src="${esc(local || src)}" alt="${esc(alt)}" loading="lazy">`;
      out.push(`<figure>${isTel ? `<a href="tel:${TEL}">${tag}</a>` : tag}</figure>`);
      continue;
    }
    if (b.type === 'table') {
      const table = renderTable(b.table);
      if (table) out.push(table);
      continue;
    }
    const rt = b[b.type]?.rich_text;
    if (!rt) continue;
    const html = richText(rt);
    if (!html.trim()) continue;
    switch (b.type) {
      case 'heading_1': out.push(`<h2>${html}</h2>`); break;
      case 'heading_2': out.push(`<h3>${html}</h3>`); break;
      case 'heading_3': out.push(`<h4>${html}</h4>`); break;
      case 'bulleted_list_item': out.push(`<p class="li">· ${html}</p>`); break;
      case 'numbered_list_item': out.push(`<p class="li">${html}</p>`); break;
      case 'quote': out.push(`<blockquote>${html}</blockquote>`); break;
      case 'callout': out.push(`<div class="callout">${html}</div>`); break;
      default: out.push(`<p>${html}</p>`);
    }
  }
  return out.join('\n      ');
}

/* ---------- 페이지 템플릿 ---------- */
const CASE_CSS = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#1A1A1A;--muted:#6B6B66;--faint:#9A9A95;--rule:rgba(26,26,26,.12);--bg:#F5F3EE;--accent:#2B4C7E;--accent-light:#EBF0F8;--gold:#C9A84C}
body{font-family:'Noto Sans KR',-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;color:var(--ink);background:#fff;-webkit-font-smoothing:antialiased}
a{color:inherit}
.top{position:sticky;top:0;z-index:50;height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 32px;background:rgba(255,255,255,.97);border-bottom:1px solid var(--rule)}
.top img{box-sizing:content-box;height:17px;width:auto;padding:3.5px 0;display:block}
.top-cta{font-size:13px;font-weight:500;color:#fff;background:var(--accent);padding:9px 18px;border-radius:2px;text-decoration:none}
main{max-width:760px;margin:0 auto;padding:40px 24px 80px}
.crumb{font-size:12px;color:var(--faint);margin-bottom:28px}
.crumb a{text-decoration:none}.crumb a:hover{color:var(--accent)}
.tag{display:inline-block;font-size:12px;color:var(--accent);background:var(--accent-light);padding:5px 14px;border-radius:2px;margin-bottom:16px}
h1{font-family:'Noto Serif KR',serif;font-size:30px;font-weight:700;line-height:1.4;word-break:keep-all;margin-bottom:10px}
.date{font-size:13px;color:var(--faint);margin-bottom:32px}
.result{background:var(--bg);border-left:3px solid var(--gold);padding:18px 22px;font-size:15px;line-height:1.8;margin-bottom:28px}
.result b{color:var(--accent)}
.summary{font-size:16px;line-height:1.9;color:var(--muted);margin-bottom:36px;word-break:keep-all}
.body{font-size:15px;line-height:1.9;color:#444;word-break:keep-all}
.body p{margin-bottom:12px}.body p.li{padding-left:16px;margin-bottom:6px}
.body h2{font-size:20px;margin:28px 0 8px}.body h3{font-size:17px;margin:24px 0 8px}.body h4{font-size:15px;margin:20px 0 8px}
.body blockquote{border-left:3px solid var(--gold);padding:10px 16px;margin:16px 0;color:#666}
.body .callout{background:var(--bg);padding:14px 18px;margin:16px 0;border-radius:4px}
.body figure{margin:0 0 16px}.body img{width:100%;display:block;border-radius:4px}
.body a{color:var(--accent)}
.body code{background:#f4f4f4;padding:2px 6px;border-radius:3px;font-size:13px}
.body .table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:16px 0 20px}
.body table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.7}
.body th,.body td{min-width:96px;padding:10px 14px;border:1px solid var(--rule);text-align:left;vertical-align:top;white-space:pre-line}
.body th{font-weight:500;color:var(--ink);background:var(--bg)}
.body thead th,.body thead td{color:var(--accent);background:var(--accent-light)}
.cta{margin-top:56px;padding:32px 24px;background:var(--bg);border-radius:4px;text-align:center}
.cta p{font-size:17px;font-weight:500;margin-bottom:6px}.cta small{display:block;font-size:13px;color:var(--muted);margin-bottom:20px}
.cta-actions{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;font-size:14px;font-weight:500;padding:13px 24px;border-radius:2px;text-decoration:none}
.btn-kakao{background:#FEE500;color:#1A1A1A}.btn-naver{background:#03C75A;color:#fff}.btn-tel{background:var(--accent);color:#fff}
.lawyer{display:flex;gap:20px;align-items:center;margin-top:48px;padding-top:32px;border-top:1px solid var(--rule)}
.lawyer img{width:84px;height:84px;border-radius:50%;object-fit:cover;object-position:center top;flex-shrink:0}
.lawyer strong{display:block;font-size:16px;margin-bottom:4px}.lawyer strong a{text-decoration:none}.lawyer span{font-size:13px;color:var(--muted);line-height:1.7}
.related{margin-top:56px}
.related h2{font-size:18px;margin-bottom:12px}
.related a{display:flex;justify-content:space-between;gap:16px;padding:16px 0;border-bottom:1px solid var(--rule);text-decoration:none;font-size:15px}
.related a span:last-child{font-size:13px;color:var(--muted);text-align:right;flex-shrink:0}
.related a:hover span:first-child{color:var(--accent)}
.more{display:block;text-align:center;margin-top:24px;font-size:14px;color:var(--accent);text-decoration:none}
footer{background:#0A0A0A;color:rgba(255,255,255,.35);padding:28px 32px;font-size:12px;line-height:2;text-align:center}
footer nav{display:flex;flex-wrap:wrap;gap:6px 18px;justify-content:center;margin-top:8px}
footer a{color:rgba(255,255,255,.5);text-decoration:none}
.mobile-bar{display:none}
@media (max-width:900px){
  .top{padding:0 20px}.top-cta{display:none}
  h1{font-size:23px}
  main{padding:28px 20px 120px}
  .mobile-bar{display:grid;grid-template-columns:repeat(3,1fr);position:fixed;left:0;right:0;bottom:0;z-index:60;background:#fff;padding-bottom:env(safe-area-inset-bottom);box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .mobile-bar a{display:flex;align-items:center;justify-content:center;height:56px;font-size:14px;font-weight:500;text-decoration:none}
  .mb-tel{background:var(--accent);color:#fff}.mb-kakao{background:#FEE500;color:#1A1A1A}.mb-naver{background:#03C75A;color:#fff}
  footer{padding-bottom:calc(84px + env(safe-area-inset-bottom))}
}`;

function casePage(c, bodyHtml, related) {
  const url = `${SITE}${c.url}`;
  const title = `${c.title} - ${c.result} | 이혜인 변호사 승소사례`;
  const desc = clip(`${c.summary ? c.summary + '. ' : ''}결과: ${c.result}. 수원 법률사무소 강물 이혜인 변호사가 수행한 ${c.category || ''} 사건 사례입니다.`.replace(/\s+/g, ' '), 155);
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: clip(`${c.title} - ${c.result}`, 110),
      description: desc,
      ...(c.date ? { datePublished: c.date } : {}),
      ...(c.lastEdited ? { dateModified: c.lastEdited } : {}),
      mainEntityOfPage: url,
      image: `${SITE}/og-image.jpg`,
      inLanguage: 'ko',
      author: { '@type': 'Person', '@id': `${SITE}/#hyein-lee`, name: '이혜인', jobTitle: '대표변호사', url: `${SITE}/lawyer/` },
      publisher: { '@type': 'LegalService', '@id': `${SITE}/#organization`, name: '법률사무소 강물', url: `${SITE}/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: '승소사례', item: `${SITE}/#cases` },
        { '@type': 'ListItem', position: 3, name: c.title, item: url },
      ],
    },
  ];
  const relatedHtml = related.length
    ? `<section class="related">
      <h2>다른 ${esc(related[0].shared || '')} 사례</h2>
      ${related.map((r) => `<a href="${r.url}"><span>${esc(r.title)}</span><span>${esc(r.result)}</span></a>`).join('\n      ')}
      <a class="more" href="/#cases">승소사례 전체 보기 →</a>
    </section>`
    : `<a class="more" href="/#cases">승소사례 전체 보기 →</a>`;

  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="법률사무소 강물">
<meta property="og:locale" content="ko_KR">
<meta property="og:title" content="${esc(`${c.title} - ${c.result}`)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="법률사무소 강물 변호사 단체사진">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#2B4C7E">
<link rel="icon" type="image/x-icon" href="/assets/favicon.ico">
<script type="application/ld+json">${jsonForScript(ld)}</script>
<style>${CASE_CSS}</style>
</head>
<body>
<header class="top">
  <a href="/" aria-label="법률사무소 강물 이혜인 변호사 홈"><img src="/assets/logo-color.png" alt="법률사무소 강물" width="109" height="17"></a>
  <a href="/#contact" class="top-cta">상담 예약</a>
</header>
<main>
  <nav class="crumb" aria-label="현재 위치"><a href="/">홈</a> › <a href="/#cases">승소사례</a> › ${esc(c.title)}</nav>
  <article>
    ${c.category ? `<span class="tag">${esc(c.category)}</span>` : ''}
    <h1>${esc(c.title)}</h1>
    <div class="date">${esc(formatDateLong(c.date))}</div>
    <div class="result"><b>결과</b> · ${esc(c.result)}</div>
    ${c.summary ? `<p class="summary">${esc(c.summary)}</p>` : ''}
    <div class="body">
      ${bodyHtml}
    </div>
    <div class="cta">
      <p>비슷한 일로 고민 중이신가요?</p>
      <small>사건 경위를 간단히 말씀해주시면 검토 후 연락드립니다.</small>
      <div class="cta-actions">
        <a href="${KAKAO}" class="btn btn-kakao" target="_blank" rel="noopener">카카오톡 상담</a>
        <a href="${NAVER_BOOKING}" class="btn btn-naver" target="_blank" rel="noopener">네이버 예약</a>
        <a href="tel:${TEL}" class="btn btn-tel">전화 상담</a>
      </div>
    </div>
    <div class="lawyer">
      <img src="/assets/lee-hyein-profile.jpg" alt="이혜인 변호사" loading="lazy">
      <div><strong>이혜인 변호사</strong><span>법률사무소 강물 대표변호사<br>동국대학교 법과대학 민사소송법 대우교수 · 경기도 고문변호사 · 대법원 국선변호인</span></div>
    </div>
  </article>
  ${relatedHtml}
</main>
<footer>
  <div>© ${new Date().getFullYear()} 법률사무소 강물 · 대표변호사 이혜인 · 경기 수원시 영통구 광교중앙로266번길 22, 4층 · 010-7419-6670</div>
  <nav aria-label="이혜인 변호사 채널과 개인정보처리방침">${CHANNELS.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}<a href="/privacy/" style="color:rgba(255,255,255,.85);font-weight:500">개인정보처리방침</a></nav>
</footer>
<div class="mobile-bar" aria-label="빠른 상담">
  <a href="tel:${TEL}" class="mb-tel">전화 상담</a>
  <a href="${KAKAO}" class="mb-kakao" target="_blank" rel="noopener">카카오톡</a>
  <a href="${NAVER_BOOKING}" class="mb-naver" target="_blank" rel="noopener">네이버 예약</a>
</div>
<script src="/assets/reveal.js" defer></script>
</body>
</html>
`;
}

const AREA_OF = { 형사: ['criminal', '형사사건'], 민사: ['civil', '민사소송'], 가사: ['divorce', '이혼·가사'], 이혼: ['divorce', '이혼·가사'] };

function shell({ title, desc, url, ogType = 'website', ld, body, extraCss = '', extraHead = '' }) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" type="application/rss+xml" title="이혜인 변호사 칼럼" href="${SITE}/rss.xml">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="법률사무소 강물">
<meta property="og:locale" content="ko_KR">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="법률사무소 강물 변호사 단체사진">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#2B4C7E">
<link rel="icon" type="image/x-icon" href="/assets/favicon.ico">
${extraHead}<script type="application/ld+json">${jsonForScript(ld)}</script>
<style>${CASE_CSS}${extraCss}</style>
</head>
<body>
<header class="top">
  <a href="/" aria-label="법률사무소 강물 이혜인 변호사 홈"><img src="/assets/logo-color.png" alt="법률사무소 강물" width="109" height="17"></a>
  <a href="/#contact" class="top-cta">상담 예약</a>
</header>
${body}
<footer>
  <div>© ${new Date().getFullYear()} 법률사무소 강물 · 대표변호사 이혜인 · 경기 수원시 영통구 광교중앙로266번길 22, 4층 · 010-7419-6670</div>
  <nav aria-label="이혜인 변호사 채널과 개인정보처리방침">${CHANNELS.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}<a href="/privacy/" style="color:rgba(255,255,255,.85);font-weight:500">개인정보처리방침</a></nav>
</footer>
<div class="mobile-bar" aria-label="빠른 상담">
  <a href="tel:${TEL}" class="mb-tel">전화 상담</a>
  <a href="${KAKAO}" class="mb-kakao" target="_blank" rel="noopener">카카오톡</a>
  <a href="${NAVER_BOOKING}" class="mb-naver" target="_blank" rel="noopener">네이버 예약</a>
</div>
<script src="/assets/reveal.js" defer></script>
</body>
</html>
`;
}

function columnPage(c, bodyHtml, related) {
  const url = `${SITE}${c.url}`;
  const desc = clip((c.summary || `${c.title} — 수원 법률사무소 강물 이혜인 변호사 칼럼`).replace(/\s+/g, ' '), 155);
  const area = c.categories.map((t) => AREA_OF[t]).find(Boolean);
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Article',
      headline: clip(c.title, 110), description: desc,
      mainEntityOfPage: url, image: c.image ? `${url}${c.image}` : `${SITE}/og-image.jpg`, inLanguage: 'ko',
      author: { '@type': 'Person', '@id': `${SITE}/#hyein-lee`, name: '이혜인', jobTitle: '대표변호사', url: `${SITE}/lawyer/` },
      publisher: { '@type': 'LegalService', '@id': `${SITE}/#organization`, name: '법률사무소 강물', url: `${SITE}/` },
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: '칼럼', item: `${SITE}/column/` },
        { '@type': 'ListItem', position: 3, name: c.title, item: url },
      ],
    },
  ];
  const rel = related.length
    ? `<section class="related"><h2>다른 칼럼</h2>${related.map((r) => `<a href="${r.url}"><span>${esc(r.title)}</span><span>${esc(r.categories.join(' · '))}</span></a>`).join('')}<a class="more" href="/column/">칼럼 전체 보기 →</a></section>`
    : `<a class="more" href="/column/">칼럼 전체 보기 →</a>`;
  const body = `<main>
  <nav class="crumb" aria-label="현재 위치"><a href="/">홈</a> › <a href="/column/">칼럼</a> › ${esc(c.title)}</nav>
  <article>
    ${c.categories.length ? `<span class="tag">${esc(c.categories.join(' · '))}</span>` : ''}
    <h1>${esc(c.title)}</h1>
    <div class="date">이혜인 변호사</div>
    ${c.summary ? `<p class="summary">${esc(c.summary)}</p>` : ''}
    <div class="body">
      ${bodyHtml}
    </div>
    <div class="cta">
      <p>비슷한 일로 고민 중이신가요?</p>
      <small>사건 경위를 간단히 말씀해주시면 검토 후 연락드립니다.</small>
      <div class="cta-actions">
        <a href="${KAKAO}" class="btn btn-kakao" target="_blank" rel="noopener">카카오톡 상담</a>
        <a href="${NAVER_BOOKING}" class="btn btn-naver" target="_blank" rel="noopener">네이버 예약</a>
        <a href="tel:${TEL}" class="btn btn-tel">전화 상담</a>
      </div>
    </div>
    <div class="lawyer">
      <img src="/assets/lee-hyein-profile.jpg" alt="이혜인 변호사" loading="lazy">
      <div><strong><a href="/lawyer/">이혜인 변호사</a></strong><span>법률사무소 강물 대표변호사<br>동국대학교 법과대학 민사소송법 대우교수 · 경기도 고문변호사 · 대법원 국선변호인</span></div>
    </div>
    ${area ? `<a class="more" href="/practice/${area[0]}/">${esc(area[1])} 안내·자주 묻는 질문 보기 →</a>` : ''}
  </article>
  ${rel}
</main>`;
  return shell({ title: `${c.title} | 이혜인 변호사 칼럼`, desc, url, ogType: 'article', ld, body });
}

function columnListPage(cols) {
  const url = `${SITE}/column/`;
  const desc = '수원 법률사무소 강물 이혜인 대표변호사가 형사·민사·이혼 사건에서 자주 받는 질문을 정리한 칼럼입니다.';
  const ld = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: '이혜인 변호사 칼럼', description: desc, url, inLanguage: 'ko',
    hasPart: cols.slice(0, 30).map((c) => ({ '@type': 'Article', headline: clip(c.title, 110), url: `${SITE}${c.url}` })),
  };
  const body = `<main class="clist">
  <nav class="crumb" aria-label="현재 위치"><a href="/">홈</a> › 칼럼</nav>
  <h1>이혜인 변호사 칼럼</h1>
  <p class="summary">${esc(desc)}</p>
  ${cols.map((c) => `<a class="crow" href="${c.url}"><span class="ct">${esc(c.title)}${c.summary ? `<small>${esc(c.summary)}</small>` : ''}</span><span class="cm">${esc(c.categories.join(' · '))}</span></a>`).join('\n  ')}
</main>`;
  const css = `.crow{display:flex;justify-content:space-between;gap:20px;padding:20px 0;border-bottom:1px solid var(--rule);text-decoration:none}
.clist h1+.summary+.crow{border-top:1px solid var(--rule)}
.ct{font-size:16px;font-weight:500;line-height:1.6;word-break:keep-all}.ct small{display:block;font-size:13px;font-weight:400;color:var(--muted);margin-top:4px}
.cm{font-size:12px;color:var(--faint);text-align:right;flex-shrink:0;line-height:1.7}.crow:hover .ct{color:var(--accent)}`;
  return shell({ title: '이혜인 변호사 칼럼 | 법률사무소 강물', desc, url, ld, body, extraCss: css });
}

const xmlEsc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function rssXml(items) {
  const d = (s) => new Date(`${(s || '').slice(0, 10)}T09:00:00+09:00`).toUTCString();
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>이혜인 변호사 | 법률사무소 강물</title>
<link>${SITE}/</link>
<description>수원 법률사무소 강물 이혜인 대표변호사의 칼럼과 승소사례</description>
<language>ko</language>
${items.map((i) => `<item>
<title>${xmlEsc(i.title)}</title>
<link>${SITE}${i.url}</link>
<guid isPermaLink="true">${SITE}${i.url}</guid>
<description>${xmlEsc(i.desc)}</description>
${i.date ? `<pubDate>${d(i.date)}</pubDate>` : ''}
</item>`).join('\n')}
</channel>
</rss>
`;
}

function listRows(cases) {
  return cases.map((c) => `
    <a class="case-row" href="${c.url}">
      <span class="case-date">${esc(formatDate(c.date))}</span>
      <div class="case-title">${esc(c.title)}${c.summary ? `<small>${esc(c.summary)}</small>` : ''}</div>
      <span class="case-tag">${esc(c.category)}</span>
      <span class="case-result">${esc(c.result)}</span>
    </a>`).join('');
}

/* ---------- 빌드 ---------- */
async function copyStatic() {
  await fs.rm(OUT, { recursive: true, force: true });
  await fs.mkdir(OUT, { recursive: true });
  for (const name of await fs.readdir(ROOT)) {
    const full = path.join(ROOT, name);
    const stat = await fs.stat(full);
    if (stat.isFile() && STATIC_EXT.has(path.extname(name).toLowerCase()) && !SKIP_FILES.has(name)) {
      await fs.copyFile(full, path.join(OUT, name));
    }
  }
  await fs.cp(path.join(ROOT, 'assets'), path.join(OUT, 'assets'), { recursive: true });
}

function relatedFor(c, all) {
  const main = c.categories.map((t) => (t === '이혼' ? '가사' : t));
  const shared = main.find((t) => t !== '민사') || main[0] || '';
  const pool = all.filter((o) => o !== c && o.categories.map((t) => (t === '이혼' ? '가사' : t)).includes(shared));
  return pool.slice(0, 4).map((o) => ({ ...o, shared }));
}

async function main() {
  console.log(`[build] context=${CONTEXT}`);
  await copyStatic();

  let cases = [];
  if (MOCK) {
    cases = JSON.parse(await fs.readFile(MOCK, 'utf8'));
  } else if (KEY) {
    cases = await loadCasesFromNotion();
  } else if (CONTEXT === 'production') {
    throw new Error('NOTION_API_KEY가 없습니다. Netlify 환경변수를 확인하세요.');
  } else {
    console.warn('[build] NOTION_API_KEY 없음 — 사례 페이지 없이 빌드합니다 (미리보기용)');
  }
  let columns = [];
  if (MOCK) {
    columns = process.env.COLUMN_MOCK ? JSON.parse(await fs.readFile(process.env.COLUMN_MOCK, 'utf8')) : [];
  } else if (KEY) {
    try { columns = await loadColumnsFromNotion(); }
    catch (e) { console.warn(`[build] 칼럼 표를 읽지 못했습니다 (${e.message}) — 칼럼 없이 빌드합니다. 노션 '칼럼' 표에 연결(integration)이 됐는지 확인하세요.`); }
  }
  if (CONTEXT === 'production' && cases.length === 0) {
    throw new Error('공개 사례가 0건입니다. 노션 연결을 확인하세요. (기존 사이트는 그대로 유지됩니다)');
  }

  // 주소 만들기: /cases/2026-10-02-423033e5/
  const used = new Set();
  for (const c of cases) {
    let slug = `${c.date || 'case'}-${nid(c.id).slice(-8)}`;
    while (used.has(slug)) slug += 'x';
    used.add(slug);
    c.slug = slug;
    c.url = `/cases/${slug}/`;
  }

  // 사례 페이지
  for (const c of cases) {
    const dir = path.join(OUT, 'cases', c.slug);
    await fs.mkdir(dir, { recursive: true });
    const body = await renderBlocks(c, dir);
    await fs.writeFile(path.join(dir, 'index.html'), casePage(c, body, relatedFor(c, cases)));
  }
  console.log(`[build] 사례 페이지 ${cases.length}개 생성`);

  // 칼럼 페이지
  const cused = new Set();
  for (const c of columns) {
    let slug = (c.slugWish || '').normalize('NFC').replace(/\s+/g, '-').replace(/[^0-9A-Za-z가-힣-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, '');
    if (!slug) slug = `column-${nid(c.id).slice(-8)}`;
    while (cused.has(slug)) slug += '-2';
    cused.add(slug);
    c.slug = slug;
    c.url = `/column/${encodeURIComponent(slug)}/`;
  }
  for (const c of columns) {
    const dir = path.join(OUT, 'column', c.slug);
    await fs.mkdir(dir, { recursive: true });
    const body = await renderBlocks(c, dir);
    const first = (body.match(/<img src="(img-1\.[a-z]+)"/) || [])[1];
    if (first) c.image = first;
    const rel = columns.filter((o) => o !== c && o.categories.some((t) => c.categories.includes(t))).slice(0, 4);
    await fs.writeFile(path.join(dir, 'index.html'), columnPage(c, body, rel.length ? rel : columns.filter((o) => o !== c).slice(0, 4)));
  }
  if (columns.length) {
    await fs.mkdir(path.join(OUT, 'column'), { recursive: true });
    await fs.writeFile(path.join(OUT, 'column', 'index.html'), columnListPage(columns));
  }
  console.log(`[build] 칼럼 페이지 ${columns.length}개 생성`);

  // 분야별 페이지
  const norm = (t) => (t === '이혼' ? '가사' : t);
  for (const area of AREAS) {
    const want = area.cats.map(norm);
    const picked = cases.filter((c) => (c.categories || []).map(norm).some((t) => want.includes(t))).slice(0, 4);
    const dir = path.join(OUT, 'practice', area.key);
    await fs.mkdir(dir, { recursive: true });
    const pcols = columns.filter((c) => c.categories.map(norm).some((t) => want.includes(t))).slice(0, 4);
    await fs.writeFile(path.join(dir, 'index.html'), practicePage(area, picked, { SITE, KAKAO, NAVER_BOOKING, TEL, CHANNELS, esc, jsonForScript, formatDate, columns: pcols }));
  }
  console.log(`[build] 분야 페이지 ${AREAS.length}개 생성`);

  // 변호사 소개 페이지
  await fs.mkdir(path.join(OUT, 'lawyer'), { recursive: true });
  await fs.writeFile(path.join(OUT, 'lawyer', 'index.html'), lawyerPage(cases, columns, { SITE, KAKAO, NAVER_BOOKING, TEL, esc, shell }));
  console.log('[build] 변호사 소개 페이지 생성');

  // 개인정보처리방침 페이지
  await fs.mkdir(path.join(OUT, 'privacy'), { recursive: true });
  await fs.writeFile(path.join(OUT, 'privacy', 'index.html'), privacyPage({ SITE, TEL, shell }));
  console.log('[build] 개인정보처리방침 페이지 생성');

  // 홈: 목록 미리 넣기 + 주소표
  let index = await fs.readFile(path.join(ROOT, 'index.html'), 'utf8');
  const PLACEHOLDER = '<div class="cases-loading">승소사례를 불러오는 중...</div>';
  if (cases.length) {
    if (!index.includes(PLACEHOLDER)) throw new Error('index.html에서 승소사례 자리를 찾지 못했습니다.');
    index = index.replace(PLACEHOLDER, listRows(cases));
    const pages = Object.fromEntries(cases.map((c) => [nid(c.id), c.url]));
    const lite = cases.map(({ id, title, categories, category, date, summary, result }) => ({ id, title, categories, category, date, summary, result }));
    const dataScript = `<script>window.__CASE_PAGES__=${jsonForScript(pages)};window.__CASES__=${jsonForScript(lite)};</script>\n`;
    const marker = '<script>\n/* NAV 스크롤 효과 */';
    if (!index.includes(marker)) throw new Error('index.html에서 스크립트 위치를 찾지 못했습니다.');
    index = index.replace(marker, dataScript + marker);
  }
  index = index.split('<!--COLUMN_NAV-->').join(columns.length ? '<li><a href="/column/">칼럼</a></li>' : '');
  index = index.split('<!--COLUMN_NAV_M-->').join(columns.length ? '<a href="/column/">칼럼</a>' : '');
  await fs.writeFile(path.join(OUT, 'index.html'), index);

  // RSS (네이버 서치어드바이저 제출용): 공개된 칼럼과 승소사례 전체
  const feed = [
    // 칼럼은 게시 날짜를 공개하지 않으므로 날짜 없이 맨 앞에 둔다
    ...columns.map((c) => ({ title: c.title, url: c.url, desc: c.summary || c.title })),
    ...cases.map((c) => ({ title: `${c.title} - ${c.result}`, url: c.url, date: c.date, desc: c.summary || c.title })).sort((a, b) => (b.date || '').localeCompare(a.date || '')),
  ];
  await fs.writeFile(path.join(OUT, 'rss.xml'), rssXml(feed));

  // sitemap.xml
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${SITE}/`, lastmod: today, priority: '1.0' },
    { loc: `${SITE}/lawyer/`, lastmod: today, priority: '0.9' },
    ...AREAS.map((a) => ({ loc: `${SITE}/practice/${a.key}/`, lastmod: today, priority: '0.9' })),
    ...(columns.length ? [{ loc: `${SITE}/column/`, priority: '0.8' }] : []),
    ...columns.map((c) => ({ loc: `${SITE}${c.url}`, priority: '0.8' })),
    ...cases.map((c) => ({ loc: `${SITE}${c.url}`, lastmod: (c.lastEdited || c.date || today).slice(0, 10), priority: '0.7' })),
    { loc: `${SITE}/privacy/`, lastmod: PRIVACY_DATE, priority: '0.3' },
  ];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}<priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
  await fs.writeFile(path.join(OUT, 'sitemap.xml'), sitemap);
  console.log(`[build] sitemap.xml ${urls.length}개 주소`);
}

main().catch((e) => { console.error('[build] 실패:', e.message); process.exit(1); });
