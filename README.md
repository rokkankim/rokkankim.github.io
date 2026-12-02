# ROKKAN KIM — 공식 홈페이지

로칸킴(Rokkan Kim, 본명 김종혁) 공식 홈페이지의 정적 사이트입니다.
`index.html`을 브라우저로 열면 바로 확인할 수 있습니다(별도 서버·빌드 불필요).
라이브: <https://rokkankim.github.io/>

---

## 1. 폴더 구성

```
documents/rokkankim-homepage/
├─ index.html            모든 콘텐츠(국·영문 텍스트 포함)
├─ styles.css            디자인·레이아웃·반응형
├─ script.js             언어 전환 · 작품 탭 · 라이트박스 · 모바일 메뉴
├─ assets/
│  ├─ img/               대표 이미지·전시 전경
│  │  └─ works/          포트폴리오 PDF·드라이브 원본에서 작품별로 모은 이미지 89장
│  ├─ fonts/             Inter Tight(라틴) · Instrument Serif(인용) 웹폰트
│  └─ favicon.svg
└─ screenshots/          렌더링 확인용 스크린샷 (live-2026-12-02-v2/ = 01–05 라벨·페인팅 크기순 개편 라이브 화면)
```

## 2. 구성

| # | 섹션 | 내용 |
|---|------|------|
| — | Hero | `ROKKAN KIM` / 《SEA THE WALL》, 한 줄 소개, 대표 비주얼(Sea the Wall 20) |
| 01 | Artist Statement & Practice | 작가 노트(영문 CV 원문 / 국문 포트폴리오 원문) + 프로필 사진 + 매체 태그 |
| 02 | Residency | 진행 중인 《CHASE PROJECT VII : BEYOND BOUNDARIES》 (The Bank Art Foundation, Middletown, NY, 2026–2027) — 작가노트 바로 다음. 작품 페이지 링크(`https://bankartfoundation.org/exhibitions/?bmode=view&idx=174944366`) |
| 03 | Series | 《SEA THE WALL》 연작 해설 + 메타 정보 + 전시 전경(DISSOLVE, 갤러리위 2025) |
| 04 | Works | 작품 전체 79점을 세 탭으로 구분: **Media Art 49 · Painting 26 · Object 4** |
| 05 | CV & Exhibitions | 개인전·단체전·아트페어·수상/프로젝트·소장 5개 목록 + 전시 전경 5장 |
| 06 | Contact | 이메일·인스타그램·거점 |

### 04 Works — 세 갈래

**Media Art (49)**
- *Public Media & Commissions* 11점 — 서울역(2026), 광화문 해치마당(2026), G-STAR, 신라모노그램, BeComing Art × FuturaCanvas, 김포공항, VIDO 《SKYLINE TIDE》, COEX 파르나스, 더현대서울, 런던 아우터넷, 서울로미디어캔버스
- *SEA THE WALL* 38점 — LED 작품 전체를 포트폴리오 순서(최신 우선)로. 하위 연작 THE WALL(2점)·LUMINWAVE(4점) 포함. 2023–2025

**Painting (26)** — 《Place》 연작. 큰 캔버스부터 작은 캔버스 순(면적 내림차순)으로 나열하고, 크기대별로 열 수를 달리했습니다.
- *Large* 5점 — 80P(145.5×112) 1점, 50F(116.8×90~91) 4점 → 데스크톱 2열
- *Medium* 8점 — 50P·50S·30P·30S·20F → 데스크톱 3열
- *Small* 13점 — 20S·10F·8F·6P → 데스크톱 5열(모바일 3열)

**Object (4)**
- *pure encounter* 1–4 (2025) — 콘크리트·레진 오브제

> 2026-12-02: 조형(Object) 파트의 *Light objects — SPACE ODDITY* 10점은 작가 요청으로 제거했습니다(이미지 파일은 `assets/img/works/light-*.jpg`에 남아 있음). 따라서 전체 작품 수는 85점 → 75점입니다.
>
> 2026-12-02 (2차): 페인팅에 빠져 있던 《Place》 #11–#14(2024, 45.5×53.0cm, mixed media on canvas)를 작가 구글드라이브 `로칸킴/7월 업비트 원화 작품` 폴더의 원본 이미지에서 복원해 추가했습니다(22 → 26점, 전체 75 → 79점). 같은 폴더에 #15–#18 이미지는 없었습니다. 또 페인팅 탭을 크기순(대→소) 3그룹 그리드로 개편하고, 01–06 섹션 라벨을 2배 크기·블루로 바꿨습니다.

## 3. 기능

- **KR / EN 토글** — 상단 우측. 모든 텍스트가 `data-lang` 기준으로 전환되고 선택값은 브라우저에 저장됩니다. 영문 기본.
- **작품 탭** — Media Art / Painting / Object. 키보드 ←/→ 로도 전환됩니다. 연작 섹션의 "연작의 LED 작품 전체 보기" 링크는 미디어아트 탭을 엽니다.
- **작품 라이트박스** — 작품 클릭 → 확대. 작품명·연도·매체·규격·설명·인스타/유튜브 링크. ←/→ 키 이동, ESC 닫기. 같은 탭 안에서만 이동합니다.
- **규격 표기** — 국문은 cm, 영문은 `cm (in)` 병기. 예: `90 × 60 cm (35.4 × 23.6 in)`. 캔버스 호수(50F·30P 등)는 규격 뒤에 표기.
- **이미지 비율** — 각 이미지는 원본 비율 그대로(가로 이미지는 가로로) 표시됩니다. 서울역 미디어 아트는 35,740 × 2,160 px 파노라마 비율.
- **반응형** — 1440(데스크톱 3열) → 1180(2열) → 900(모바일 메뉴) → 640(1열).
- **페인팅 크기순 그리드** — 큰 작품부터 면적 순으로 나열하고 크기대별로 열 수를 달리해(데스크톱 2 / 3 / 5열, 모바일 1 / 2 / 3열) 썸네일만 보고도 크기를 가늠할 수 있습니다. 각 묶음 앞에 Large / Medium / Small 라벨. 캔버스는 4:5 판 위에 원본 비율 그대로 놓아 한 줄의 캡션이 같은 높이에 맞습니다.
- **섹션 라벨 01–06** — 2배 크기(0.6875rem → 1.375rem), 블루(`--blue: #5b8dff`). 06 Contact까지 같은 규칙을 적용했습니다.
- 접근성: 이미지 alt, 키보드 포커스, `prefers-reduced-motion` 대응.

## 4. 사실 근거

모든 문장과 수치는 아래 자료에서만 가져왔습니다.

- `downloads/rokkankim_SEA_THE_WALL_compressed.pdf` (84p) — 작품 이미지·규격·매체·전시 전경·국문 작가노트
- `downloads/rokkankim_SEA_THE_WALL_portfolio.pdf` (78p) — Place #26, Sea the Wall 44 등 보완
- `downloads/rokkankim_SPACE_ODDITY_portfolio.pdf` (62p) — 라이트 오브제 규격, BeComing Art 작품 이미지
- `downloads/Kim_jonghyuk_CV.pdf` (10p, 2026-09-23) — 영문 작가노트·전시/수상/소장 이력·인치 병기 표기

작품 이미지는 PDF 페이지에 놓인 그대로(회전 포함) 잘라내어 추출했습니다. 영문 텍스트는 CV의 공식 영문 표기를, 국문 텍스트는 포트폴리오 PDF 원문을 사용했습니다.

**의도적으로 넣지 않은 것** — 휴대폰 번호, 숙소·자택 주소, 작품 가격(포트폴리오 PDF에 원화·USD 가격이 있으나 비공개 유지).

## 5. 확인이 필요한 항목

1. **Sea the Wall 48 규격** — 포트폴리오 PDF는 `90 × 60 cm`, CV는 `75 × 60 cm`로 서로 다릅니다. 이미지 비율과 가격대가 PDF와 맞아 **90 × 60 cm**로 표기했습니다.
2. **Sea the Wall 20 (2024)** — 포트폴리오 PDF에는 같은 작품이 `Sea the Wall 23, 90 × 60 cm, 2024`로 실려 있어 번호 중복을 피해 **23**으로 표기했습니다.
3. **Place 규격 방향** — 원본 PDF의 숫자 순서와 이미지 방향이 일부 달라(예: Place #29·#30), 이미지 방향에 맞춰 가로×세로로 정리했습니다.
4. **Place #26** — 압축 포트폴리오에는 없고 별도 포트폴리오에만 있어 규격을 `116.8 × 90.3 cm (50F)`로 추정 표기했습니다.
5. **작품 설명(각 카드 1문장)** — 이미지에 보이는 장면을 서술한 것입니다. 작가 의도와 다르면 알려주세요.
6. **SPACE ODDITY 영상 연작(2021–2026, 약 33점)** — 이번 개편 범위(SEA THE WALL·Place·오브제)에 넣지 않았습니다. 필요하면 Media Art 안에 연작으로 추가할 수 있습니다.

## 6. 수정 방법

- 텍스트: `index.html`에서 `<span class="en">…</span>` / `<span class="ko">…</span>` 쌍을 고치면 됩니다.
- 작품 추가/교체: `assets/img/works/`에 이미지를 넣고 `<button class="work" …>` 블록을 복사해 `data-*` 값만 바꾸면 탭·라이트박스까지 자동 연결됩니다.
- 색·타이포: `styles.css` 상단 `:root` 변수(`--bg`, `--fg`, `--accent` 등).
