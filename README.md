# 30초 두뇌 리그 — 독립 웹 (무료 배포 + 실시간 랭킹)

미니앱 **「30초 두뇌 리그」**를 누구나 링크만 열면 바로 즐길 수 있는 **비용 0원 독립 웹**으로 옮긴 버전입니다.
게임 본체(3라운드 6문제 · 시드 기반 무한 출제 · BGM · 스트릭/칭호/업적 · 하루 3판 제한 · 100dvh 무스크롤)는 그대로이고,
여기에 **실시간 랭킹(오늘 TOP 20 · 역대 최고 TOP 20 · 내 순위/상위 %)** 과 **점수 공유** 를 더했습니다.

- 배포 주소: **https://newuser221003.github.io/30-Sec/**
- GitHub 저장소: https://github.com/newuser221003/30-Sec (공개 · GitHub Pages)
- 관리자 페이지: https://newuser221003.github.io/30-Sec/admin.html

---

## 1. 파일 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 게임 + 실시간 랭킹 + 공유 (단일 파일, 외부 라이브러리 0개) |
| `config.js` | **유일하게 손대는 설정 파일** — Supabase URL·anon key·siteUrl·광고 토글 |
| `supabase/schema.sql` | Supabase SQL Editor에 한 번 붙여넣고 실행하는 스키마 (테이블 · RLS · RPC) |
| `admin.html` | 관리자 페이지 (숨기기 · 복원 · 기기 차단 · 차단 해제) |
| `og-image.png` | 카카오톡·스레드·인스타그램 링크 미리보기 이미지 (1200×630) |
| `.nojekyll` | GitHub Pages가 Jekyll 처리 없이 파일을 그대로 서빙하도록 함 |

---

## 2. Supabase 무료 플랜 설정 (5분)

> 이미 프로젝트 URL `https://ogxozcfgrgthjydxfbua.supabase.co` 이 `config.js` 에 들어가 있습니다.
> 남은 것은 **anon(publishable) key 입력**과 **SQL 실행** 두 가지입니다.

1. https://supabase.com/dashboard 접속 → 프로젝트 선택 (`ogxozcfgrgthjydxfbua`)
2. 왼쪽 **SQL Editor** → **New query** → `supabase/schema.sql` 파일 **전체**를 붙여넣고 **RUN**
   - `scores`, `admins`, `banned_devices`, `nickname_blocklist` 테이블
   - 공개 읽기 전용 뷰 2개(`leaderboard_daily`, `leaderboard_alltime` — `device_hash` 없음)
   - RPC: `submit_score`, `get_daily_leaderboard`, `get_all_time_leaderboard`, `get_user_rank`
   - 관리자 RPC: `admin_list_scores`, `admin_hide_score`, `admin_restore_score`, `admin_ban_device`, `admin_unban_device`, `admin_list_banned`, `admin_summary`
3. **Project Settings → API** 에서
   - **Project URL** → `config.js` 의 `supabaseUrl`
   - **anon public** (또는 publishable) key → `config.js` 의 `supabaseAnonKey`
4. `config.js` 를 수정해 저장소에 다시 올리면(`git push`) 실시간 랭킹이 자동으로 켜집니다.
   - 두 값 중 하나라도 비어 있으면 게임은 **로컬 기록 모드**(이 기기의 내 기록만 표시 · 가짜 참가자 없음)로 정상 동작합니다.

```js
// config.js
window.BRAIN_LEAGUE_CONFIG = {
  supabaseUrl: "https://ogxozcfgrgthjydxfbua.supabase.co",
  supabaseAnonKey: "",   // ← 여기에 anon(publishable) key
  siteUrl: "https://newuser221003.github.io/30-Sec/",
  adsEnabled: false
};
```

### 관리자 계정 만들기 (선택 — 부적절한 닉네임 숨기기 · 기기 차단)

1. Supabase Dashboard → **Authentication → Users → Add user → Create new user**
   - 관리자용 이메일·비밀번호 입력, **Auto Confirm User** 체크
2. **SQL Editor** 에서 아래 한 줄 실행 (이메일만 본인 것으로):

```sql
insert into public.admins (user_id, email)
select id, email from auth.users where email = 'you@example.com'
on conflict (user_id) do nothing;
```

3. https://newuser221003.github.io/30-Sec/admin.html 접속 → 위 계정으로 로그인
   - **숨기기**: 그 기록만 랭킹에서 제외 (복원 가능)
   - **기기 차단**: 해당 기기(`device_hash`)의 모든 기록이 랭킹에서 빠지고 새 점수 제출도 거절
   - `admins` 에 없는 계정은 `ADMIN_ONLY` 로 거절됩니다.

---

## 3. 배포 — GitHub Pages (현재 방식 · 공개 저장소 · 무료)

- 저장소: `newuser221003/30-Sec` (**Public**)
- `main` 브랜치 루트(`/`)에 이 폴더의 내용물이 그대로 올라가 있고, **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`** 로 서빙됩니다.
- 주소: **https://newuser221003.github.io/30-Sec/** (HTTPS 자동 · 대역폭 무료)
- 수정 후 재배포:

```bash
cd web/brain-league
git add -A && git commit -m "update" && git push
```

- Pages 설정이 꺼져 있다면 저장소 **Settings → Pages → Source: Deploy from a branch → `main` → `/ (root)` → Save** 한 번만 눌러 주세요. 1~2분 뒤 위 주소가 열립니다.

### 비공개(Private) 저장소로 가고 싶다면 — Cloudflare Pages / Vercel (둘 다 무료)

> Private 저장소는 GitHub Pages(유료 플랜)로 공개 서빙할 수 없으므로 아래 중 하나를 씁니다.
> 어느 쪽이든 저장소 루트에 파일이 있으면 설정이 거의 없습니다.

- **Cloudflare Pages**: dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git → 저장소 선택 → Framework preset `None` · Build command 비움 · Build output directory `/` → Deploy. (`*.pages.dev` 도메인, 대역폭 무제한)
- **Vercel**: vercel.com → Add New → Project → Import Git Repository → Framework Preset `Other` · Build Command 없음 · Output Directory `.` → Deploy. (`*.vercel.app` 도메인)

### 도메인을 바꾸면 (커스텀 도메인 · `*.pages.dev` 등)

1. `config.js` 의 `siteUrl` 을 새 주소로
2. `index.html` 의 `og:url` · `og:image` · `twitter:image` 을 새 주소 기준 **절대 URL** 로
   (카카오톡·스레드 등은 상대 경로 `./og-image.png` 를 읽지 못합니다)
3. `admin.html` 은 `config.js` 를 그대로 쓰므로 추가 수정 없음

---

## 4. 개인정보 · 보안 메모

- **공개되는 것**: 닉네임(사용자가 직접 정한 1~12자) · 점수 · 티어 · 칭호 · 날짜뿐입니다.
  실명·이메일·전화번호·IP·계정은 수집하지도, 저장하지도 않습니다.
- **기기 식별**: 브라우저가 무작위 ID(`localStorage: bl_device_id`)를 만들고 그 **SHA-256 해시**만 `device_hash` 로 제출합니다.
  하루 3판 제한과 기기 차단에만 쓰이며, 공개 뷰·RPC 응답에는 **해시가 절대 나오지 않습니다**(본인 행 표시는 `is_me` 불리언).
- **anon key** 는 원래 브라우저에 공개되는 키입니다. RLS 로 `scores` 테이블 직접 접근을 막고 RPC로만 쓰기·읽기를 허용합니다.
  ⚠️ **`service_role` key 는 절대 `config.js` 나 저장소에 넣지 마세요.**
- 클라이언트 게임 특성상 봇/매크로 제출을 100% 막을 수는 없습니다. 점수 범위(0~1000) · 날짜(KST 오늘) · 기기당 3판 · 금칙어 · 차단 기기 검사를 서버에서 하고, 의심 기록은 `admin.html` 에서 숨기거나 기기 차단하세요.
- 신고·문의용 연락처가 필요하면 `index.html` 꼬리말에 한 줄 추가하는 것을 권장합니다.

---

## 5. 광고 자리는 미리 준비되어 있습니다

- `index.html` 로비에 `#ad-slot-lobby` (`<!-- Google AdSense / Kakao AdFit slot -->`) 자리가 **숨김 상태**로 들어 있습니다.
- `config.js` 의 `adsEnabled: true` 로 바꾸면 자리가 보이고, 그 안에 AdSense/AdFit 광고 단위 코드를 붙이면 됩니다. (v1은 꺼 둔 상태)

---

## 6. 로컬에서 미리 보기

```bash
cd web/brain-league
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

- Supabase 키가 비어 있으면 **로컬 기록 모드** 배지가 표시되고 내 기록만 보입니다.
- 키를 넣으면 상단에 **🌐 실시간 랭킹** 배지가 뜨고, 판이 끝날 때마다 `submit_score` 가 호출됩니다.
- 랭킹 화면은 30초마다 자동 새로고침되며, 🔄 새로고침 버튼으로 즉시 갱신할 수 있습니다.

---

## 7. 문제 해결

| 증상 | 확인할 것 |
| --- | --- |
| 랭킹에 "로컬 기록 모드"만 보임 | `config.js` 의 `supabaseUrl`·`supabaseAnonKey` 가 둘 다 채워졌는지, 저장소에 push 됐는지 |
| "연결 지연" / "확인할 수 없음" | Supabase 프로젝트가 일시정지되지 않았는지, `schema.sql` 을 실행했는지, anon key가 맞는지 |
| 점수는 뜨는데 랭킹이 비어 있음 | `get_daily_leaderboard` RPC 권한 확인 — `schema.sql` 재실행(멱등) |
| 판이 끝나도 "서버 반영에 실패" | `submit_score` 가 있는지, 닉네임이 금칙어/URL 규칙에 걸리지 않았는지(토스트로 안내됨) |
| 카톡·스레드 미리보기 이미지가 안 뜸 | `og:image` 가 절대 URL 인지, `og-image.png` 이 배포 주소에서 200으로 열리는지 |
| 관리자 로그인이 안 됨 | Authentication 사용자 이메일 인증(Auto Confirm) 여부, `admins` 테이블 등록 여부 |

---

## 8. 다음 후보 (v1 이후)

- 광고 슬롯 활성화(AdSense 승인 또는 AdFit) · 추가 도전권(광고 시청 후 1판)
- 친구 랭킹(친구 코드/초대 링크로 친구끼리만 겨루기)
- 주간·월간 랭킹, 시즌 칭호
