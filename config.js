/* ============================================================================
   30초 두뇌 리그 · 배포 설정 (config.js)
   ----------------------------------------------------------------------------
   이 파일만 고치면 실시간 랭킹과 공유 링크가 켜집니다.

   1) supabaseUrl / supabaseAnonKey
      - Supabase Dashboard > Project Settings > API 에서 복사한 값을 붙여넣으세요.
      - 두 값이 모두 비어 있으면 게임은 그대로 동작하지만, 랭킹은
        "로컬 기록 모드"(이 기기에 저장된 내 기록만 표시)로만 실행됩니다.
      - anon key 는 브라우저에 공개되는 공개 키입니다. (RLS 로 보호)
        ⚠️ service_role key 는 절대 여기에 넣지 마세요.

   2) siteUrl
      - 배포된 주소. 공유 문구·도전장 링크에 사용됩니다.
      - 비워 두면 지금 보고 있는 페이지 주소를 자동으로 사용합니다.
   ========================================================================== */
window.BRAIN_LEAGUE_CONFIG = {
  /* 30초 두뇌 리그 전용 Supabase 프로젝트 주소 */
  supabaseUrl: "https://ogxozcfgrgthjydxfbua.supabase.co",

  /* 예: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." (anon public key) */
  supabaseAnonKey: "sb_publishable_45uCnPpaj1qZ_t1ZQ2mihw_EeEK9lFw",

  /* GitHub Pages 주소 (끝에 / 는 있어도 없어도 됩니다) */
  siteUrl: "https://newuser221003.github.io/30-Sec/",

  /* 광고 슬롯 표시 여부 (v1은 false · AdSense/AdFit 코드를 넣은 뒤 true) */
  adsEnabled: false
};
