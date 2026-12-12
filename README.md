# KOCO LABS 홈페이지

> 다음 교육은, 배우는 사람이 설계한다.

코코랩스(KOCO LABS) 회사 홈페이지 코드예요. 처음 들어오면 교실 장면 인트로가 나오고, 이어서 회사 소개가 나와요. 앞으로 여러 페이지를 가진 회사 홈페이지로 키울 예정이에요.

## 바로 열어보기

`index.html`을 브라우저로 열면 돼요. 서버나 설치는 필요 없어요.

- `index.html`: 홈페이지 전체 (인트로 + 본문)
- `logo-sheet.html`: 로고 시트

## 인트로 순서

`index.html` 맨 위 `<section id="top">`이 인트로예요. 장면 타이밍과 하단 문구는 맨 아래 `<script>`의 `steps`에서 바꿔요.

| 시간 | 장면 | 파일 (`media/intro/`) | 하단 문구 |
|---|---|---|---|
| 0초 | 교복 입은 학생들, 수식이 빽빽한 칠판 | `bbanana-013-720.mp4` | 12년 동안, 받아 적었다. |
| 3초 | 칠판 앞 선생님, 고개 숙인 학생들 | `bbanana-015-720.mp4` | 그리고 시험을 봤다. |
| 5.8초 | 안경을 든 학생 + AI 글래스 화면 테두리 | `bbanana-018.jpg` | AI 글래스를 썼다. |
| 7.3초 | 책상 위 빈 종이에 모의고사 문제가 찍히고 스캔 | `bbanana-019.jpg` | 정답 하나를 찾기 위해. |
| 9초 | ③번에 빨간 동그라미 | `bbanana-019.jpg` | 정답 체크 완료. 0.3초. |
| 10.8초 | 빈 교실 영상 위 로고와 한 줄 소개 (영상 반복) | `bbanana-014-720.mp4` | |

- 들어올 때마다 처음부터 자동 재생돼요. 주소에 `#products` 같은 바로가기가 붙어 있거나, 새로고침했을 때 이미 아래로 내려가 있으면 마지막 화면부터 보여 줘요.
- 스크롤(휠, 터치, 키보드, 스크롤바)하거나 **건너뛰기**를 누르면 마지막 화면으로, **↺**는 처음부터 다시예요.
- 동작 줄이기 설정을 켠 사용자에게는 마지막 화면을 바로 보여 줘요.
- 시험지 문제 글자는 019 이미지의 종이 위치(가로 32.6–67.2%, 세로 11.5–91.1%)에 맞춰져 있어요. 이미지를 바꾸면 `.kc-sheet` 위치도 다시 맞춰야 해요.

## 본문 순서

인트로 → 메뉴 → 왜 시작했나 → 제품 (경험스택 · 이거노!!! 캘린더 · 딸깍공모전 · SNS Studio · Clubhouse) → 만든 사람 → 연혁 → 연구원 모집 → 연락

## 폴더 구조

```
index.html              홈페이지
logo-sheet.html         로고 시트
privacy.html            개인정보처리방침 (사전신청 동의가 가리킴)
waitlist/               사전신청 폼과 Apps Script (waitlist/README.md)
assets/                 로고 이미지
media/
  intro/                인트로 영상(720p)과 사진(JPG)
  photos/               본문 사진 (강의실 011)
  products/             제품 카드 이미지
  og-image.jpg          링크 미리보기 이미지 (1200×630)
```

빠나나 AI 원본(영상·이미지 22개, 141MB)과 예전 캔버스 원본(`design-source/`)은 저장소에서 빼서 `창업 아이디어 상자/KOCO 미디어 원본/`에 보관해요. 페이지에 쓰는 파일은 거기서 압축하거나 잘라 낸 것들이에요.

## 미디어 만드는 법

- 영상: 1280×720, H.264 평균 2.2Mbps, 오디오 제거. ffmpeg로는 `ffmpeg -i in.mp4 -vf scale=1280:720 -c:v libx264 -b:v 2200k -an -movflags +faststart out.mp4`
- 사진: 가로 2000px, JPG 품질 80 (`sips -s format jpeg -s formatOptions 80 -Z 2000 in.png --out out.jpg`)
- 제품 이미지: 전시 포스터에서 해당 부분을 4:5로 잘라 냄 (캘린더 잠금화면, 공모전 워커 손·마우스)
- 첫 방문 전송량은 약 6MB예요. 원본 그대로 쓰던 때는 19.8MB였어요.

## 주소

| 주소 | 내용 |
|---|---|
| kocolabs.kr | 코코랩스 홈페이지 (이 저장소) |
| exstack.kocolabs.kr | 경험스택 랜딩 |
| app.exstack.kocolabs.kr | 경험스택 앱 |
| igeonocal.kocolabs.kr | 이거노!!! 캘린더 랜딩 |
| dkcontest.kocolabs.kr | 딸깍공모전 랜딩 |
| snss.kocolabs.kr | SNS Studio 랜딩 |
| clubhouse.kocolabs.kr | Clubhouse 랜딩 |
| founder.kocolabs.kr | 이건호 포트폴리오 |

흐름은 코코랩스 → 제품 랜딩 → 앱이에요.

- 도메인은 가비아에서 사고, 네임서버를 Cloudflare로 옮겨 DNS는 Cloudflare에서 관리해요.
- 홈페이지, 랜딩 5개, 포트폴리오는 Cloudflare Pages에 올려요. 저장소마다 Pages 프로젝트를 하나씩 만들고 하위 도메인을 붙여요.
- 앱은 앱마다 맞는 곳에 따로 올리고, Cloudflare DNS에서 CNAME만 걸어요.

## 브랜드

| 이름 | 색 |
|---|---|
| Ink | `#15161A` |
| Green | `#33925C` (글자용 밝은 초록 `#5BC285`) |
| Cream | `#F4F3EF` |
| 빨강 (시험지 동그라미) | `#E8341A` |
| HUD | `#00E5FF` |

회사 이름은 KOCO LABS(코코랩스) 하나로 써요. 코코연구소 로고는 홈페이지에 쓰지 않아요.

## 본문 규칙

- 모든 섹션은 제목이 1–4열, 내용이 5–12열에서 시작해요 (12열, 최대 폭 1200px).
- 제목 28px 하나, 본문 17px, 보조 15·14px. 버튼은 모서리 6px.
- 문구는 합니다체, 꾸밈 없는 평서문으로 써요.
- 900px 아래에서는 한 열, 640px 아래에서는 표 형태 줄도 위아래로 쌓여요.

## 글꼴

- 본문: [Pretendard](https://github.com/orioncactus/pretendard) (SIL OFL), jsDelivr CDN
- 로고 `labs`: Sora · 인트로 시험지: Noto Serif KR · AI 글래스 표시: Space Mono (Google Fonts)
- Google Fonts는 `text=`로 실제로 쓰는 글자만 받아 와요. 인트로 문구나 시험지 글자를 바꾸면 `<head>`의 글꼴 주소도 다시 만들어야 해요.

## 공개 전에 할 일

- 제품 랜딩 페이지 만들기: 카드의 "자세히 보기"가 아래 하위 도메인을 가리켜요. 도메인을 연결하기 전에는 링크가 열리지 않아요.
- 사업자 등록 후 바닥글에 사업자 정보 추가

## 공개 저장소 주의

이 저장소는 누구나 볼 수 있어요. 올리기 전에 이것만 지켜요.

- 기획서, 사업계획, 내부 메모, 제품 코드는 비공개 저장소나 노션에 둬요. `.gitignore`가 `docs/`, `notes/`, `*기획*`, `*.pdf` 같은 파일을 막아 둬요.
- 페이지에 메일 주소를 그대로 적지 않아요. `index.html` 맨 아래 스크립트가 주소를 조립해서 `data-mail` 링크에 넣어요. 주소를 바꾸려면 그 한 줄만 고쳐요.
- 커밋 작성자 메일은 GitHub noreply 주소를 써요 (`git config user.email`).
- 이 폴더의 `.git/hooks/pre-commit`이 개인 메일, 키, 복구 코드가 든 커밋을 멈춰요. 훅은 저장소에 올라가지 않으니 새로 내려받으면 다시 만들어야 해요.
