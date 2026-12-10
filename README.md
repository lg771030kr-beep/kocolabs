# KOCO LABS 브랜드 페이지

> 다음 교육은, 배우는 사람이 설계한다.

KOCO LABS 브랜드 페이지의 코드예요. 처음 들어오면 교실 장면 로딩 인트로가 나오고, 이어서 브랜드 소개 페이지가 나와요.

## 바로 열어보기

`index.html`을 브라우저로 열면 돼요. 서버나 설치는 필요 없어요.

- `index.html`: 브랜드 페이지 전체 (로딩 인트로 + 본문)
- `logo-sheet.html`: 최종 로고 시트 (KOCO labs · 코코연구소)

## 로딩 인트로 순서

`index.html` 맨 위 `<section id="top">`이 인트로예요. 영상 파일이 아니라 HTML·CSS 애니메이션으로 만들었어요.

| 시간 | 장면 | 하단 문구 |
|---|---|---|
| 0초 | 칠판 "정답은 하나다. 외워라." + 학생 10명 | 12년 동안, 받아 적었다. |
| 2.8초 | 칠판 "시험 시작" + 고개 숙인 학생들 | 그리고 시험을 봤다. |
| 5.4초 | 모의고사 시험지가 확대됨 | 정답 하나를 찾기 위해. |
| 6.9초 | AI 글래스가 떨어지고 시험지 스캔 | AI 글래스 착용. |
| 8.4초 | ③번에 빨간 동그라미, ANSWER ③ · 0.3s | 정답 체크 완료. 0.3초. |
| 9.4초 | "이런 게 무슨 의미가 있어?" 글씨가 떨어짐 | |
| 11.8초 | KOCO labs 로고 + 테이프 두 줄 | |

장면 타이밍은 `index.html` 맨 아래 `<script>`의 `steps`에서, 하단 문구는 `captions`에서 바꿀 수 있어요. 오른쪽 아래 **건너뛰기**는 바로 로고 장면으로 넘어가고, **↺**는 인트로를 처음부터 다시 틀어요.

## 폴더 구조

```
index.html            브랜드 페이지 (브라우저에서 바로 열림)
logo-sheet.html       로고 시트 (브라우저에서 바로 열림)
assets/
  logo-sheet.webp         로고 시트 이미지
  logo-kocolabs-white.png KOCO labs 로고 (어두운 배경용)
  logo-yeonguso-white.png 코코연구소 로고 (어두운 배경용)
design-source/        Claude 디자인 캔버스 원본 파일
  Main.dc.html            브랜드 페이지 원본
  LogoSheet.dc.html       로고 시트 원본
  Artboard-6x74.dc.html   비어 있는 아트보드 (2페이지)
  canvas.json             캔버스 배치 정보
```

`design-source/`의 `.dc.html` 파일은 Claude 디자인 캔버스 형식이라 브라우저에서 바로 열면 제대로 보이지 않아요. 브라우저용은 위의 `index.html`, `logo-sheet.html`을 쓰면 돼요.

## 브랜드 색

| 이름 | 색 |
|---|---|
| Ink | `#15161A` |
| Classic Green | `#33925C` |
| White | `#FFFFFF` |
| Cream | `#F4F3EF` |
| 포인트 빨강 | `#FF3B1F` |

페이지의 포인트 색은 `index.html` 맨 위 `:root{--accent:#33925C}` 한 곳에서 바꿀 수 있어요.

## 아직 채워야 하는 부분

- 설립자 이름: `— [이름], KOCO LABS 설립자`
- 연락 이메일: `[YOUR EMAIL]` (`mailto:` 링크 포함 두 군데)
- 실험 기록 날짜: `[날짜]` 세 군데

## 글꼴

Google Fonts를 불러와 써요: Black Han Sans, Sora, Gowun Dodum, East Sea Dokdo, Noto Sans KR, Space Mono. 인터넷에 연결돼 있어야 원래 글꼴로 보여요.
