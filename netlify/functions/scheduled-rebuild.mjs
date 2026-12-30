// 일주일에 한 번(한국시간 월요일 낮 12시) 사이트를 다시 빌드해서
// (Netlify 무료 요금제: 실제 반영 1회 = 15크레딧, 월 300크레딧 한도 → 하루 2회는 초과)
// 노션에 새로 쓴 승소사례의 개별 페이지와 sitemap을 자동으로 만든다.
// 필요: Netlify 환경변수 BUILD_HOOK_URL (Deploy settings → Build hooks에서 만든 주소)
export default async () => {
  const hook = process.env.BUILD_HOOK_URL;
  if (!hook) return new Response('BUILD_HOOK_URL not set', { status: 200 });
  const res = await fetch(hook, { method: 'POST' });
  return new Response(`rebuild requested: ${res.status}`, { status: 200 });
};

export const config = { schedule: '0 3 * * 1' };
