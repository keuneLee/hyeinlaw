// 노션 API 키는 코드에 두지 않고 Netlify 환경변수(NOTION_API_KEY)에서 읽습니다.
// Netlify → Project configuration → Environment variables 에서 설정하세요.
const NOTION_API_KEY = process.env.NOTION_API_KEY;
const NOTION_DB_ID   = '3c3033e5a59780d9841bfd8a6f57fc75';
const NOTION_VERSION = '2022-06-28';

const headers = {
  'Content-Type': 'application/json',
  'Cache-Control': 'public, max-age=60',
};

const notion = (url, options = {}) =>
  fetch(url, {
    ...options,
    headers: {
      'Authorization': `Bearer ${NOTION_API_KEY}`,
      'Notion-Version': NOTION_VERSION,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

const normalizeId = (id) => String(id || '').replace(/-/g, '').toLowerCase();

// 공개 사례 목록 (100건 넘어도 전부 가져옴)
async function queryCases() {
  const results = [];
  let cursor;
  do {
    const res = await notion(`https://api.notion.com/v1/databases/${NOTION_DB_ID}/query`, {
      method: 'POST',
      body: JSON.stringify({
        filter: { property: '공개여부', checkbox: { equals: true } },
        sorts: [{ property: '날짜', direction: 'descending' }],
        page_size: 100,
        ...(cursor ? { start_cursor: cursor } : {}),
      }),
    });
    if (!res.ok) throw new Error(`notion query ${res.status}`);
    const data = await res.json();
    results.push(...data.results);
    cursor = data.has_more ? data.next_cursor : undefined;
  } while (cursor);
  return results;
}

// 사례 DB에 속하고 '공개여부'가 체크된 페이지만 본문을 내줌
async function isPublicCase(pageId) {
  const res = await notion(`https://api.notion.com/v1/pages/${pageId}`, { method: 'GET' });
  if (!res.ok) return false;
  const page = await res.json();
  const inDb = normalizeId(page.parent?.database_id) === normalizeId(NOTION_DB_ID);
  const visible = page.properties?.['공개여부']?.checkbox === true;
  return inDb && visible && !page.archived;
}

async function getBlocks(pageId) {
  const results = [];
  let cursor;
  do {
    const qs = `page_size=100${cursor ? `&start_cursor=${cursor}` : ''}`;
    const res = await notion(`https://api.notion.com/v1/blocks/${pageId}/children?${qs}`, { method: 'GET' });
    if (!res.ok) throw new Error(`notion blocks ${res.status}`);
    const data = await res.json();
    results.push(...data.results);
    cursor = data.has_more ? data.next_cursor : undefined;
  } while (cursor);
  return results;
}

exports.handler = async (event) => {
  if (!NOTION_API_KEY) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: 'NOTION_API_KEY not set' }) };
  }

  const path = event.queryStringParameters?.path || 'db';
  const pageId = event.queryStringParameters?.pageId;

  try {
    if (path === 'blocks') {
      if (!/^[0-9a-fA-F-]{32,36}$/.test(pageId || '') || !(await isPublicCase(pageId))) {
        return { statusCode: 404, headers, body: JSON.stringify({ error: 'not found' }) };
      }
      const results = await getBlocks(pageId);
      return { statusCode: 200, headers, body: JSON.stringify({ results }) };
    }

    const results = await queryCases();
    return { statusCode: 200, headers, body: JSON.stringify({ results }) };
  } catch (e) {
    return { statusCode: 502, headers, body: JSON.stringify({ error: 'upstream error' }) };
  }
};
