# 미디어출판 온라인전시 2026

Wix 사이트(202302343.wixsite.com/mediapub2026)를 직접 코딩한 정적 웹사이트로 옮긴 것.
빌드 과정 없이 이 폴더를 그대로 아무 정적 호스팅(GitHub Pages, Netlify, Cloudflare Pages 등)에 올리면 된다.

## 미리보기

```
node serve.mjs
```
→ http://localhost:8080

`index.html`을 더블클릭해도 대부분 보이지만, **책만사(PDF 뷰어)는 웹 서버에서 열어야** 보인다.

## 파일

| 파일 | 내용 |
| --- | --- |
| `index.html` | 머리글·바닥글 틀 |
| `style.css` | 디자인 |
| `app.js` | 페이지 그리기(주소 `#/project/tlog` 같은 해시 방식) |
| `data.js` | 내용 데이터 — 작품, 학생, 포트폴리오, 이미지 이름 |
| `assets/img/` | 이미지(WebP) |
| `assets/video/` | 포트폴리오 영상 |
| `assets/book.pdf` | 책만사 졸업작품집 PDF |
| `serve.mjs` | 미리보기용 작은 서버 |

## 내용 고치기

- 학생 소개 문구, 이메일, 분야 → `data.js`의 `students`
- 작품 이름·참여 학생 → `data.js`의 `projects`
- 방명록 → `data.js`의 `guestbookSeed`가 기본 글.
  방문자가 쓴 글은 **그 사람의 브라우저에만** 저장된다(서버가 없기 때문).
  모두가 같이 보는 방명록이 필요하면 Firebase, Supabase, Google Forms 같은 저장소를 붙여야 한다.

## v3 (현재 버전)

- 메인은 원본 Wix와 같은 이미지·배치·간격을 쓴다(PC와 휴대폰 모두. 휴대폰은 Wix 모바일 전용 이미지를 쓴다).
- 메인 타이틀은 스티커처럼 반응한다: 마우스 쪽으로 살짝 기울며 빛이 스치고, 누르면 꾹 눌렸다가 통 하고 돌아온다.
  코드는 `hero.js` (기울기 각도는 `MAX_X`, `MAX_Y`).
- 글자 하나하나가 움직이던 이전 메인은 `v2.html`로 볼 수 있다.
- EXHIBITION의 전시장 배치도에서 구역 표시를 누르면 그 구역의 실사 이미지가 뜬다(좌우 화살표로 구역 넘기기).
  구역 이름·이미지·표시 위치는 `data.js`의 `exhibition.zones` — `x`, `y`는 배치도 이미지 기준 %.
  원본 Wix에서 A-2, D-1, D-2 구역은 실사 이미지가 없어서 표시를 달지 않았다.
- 기기에서 '동작 줄이기'를 켠 사람에게는 움직임 없이 그대로 보인다.
- 이전 버전은 `v1.html`로 볼 수 있다.
