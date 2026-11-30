# 강한수 프로필 홈페이지 (2606010)

HTML + CSS + JavaScript (외부 라이브러리 없음)

## 파일 구조
```
index.html        자기소개
photo.html        사진
interests.html    관심사
department.html   학과소개
career.html       하는 일 · 경력
timetable.html    시간표
signup.html       회원가입·댓글 (방명록)
css/style.css     스타일 (디자인은 이 파일만 바꾸면 됨)
js/common.js      모든 페이지 공통 기능
js/*.js           페이지별 기능
images/           사진 파일 (profile.jpg, photo1~3.jpg)
```

## 디자인 작업 시 지켜야 할 규칙 (기능이 깨지지 않게)
아래 **id / class 이름은 JS가 사용하므로 바꾸거나 지우지 마세요.**
HTML 구조를 바꿔도 되지만 이 이름들은 그대로 남겨 두세요.

**공통 (모든 페이지)**
- id: `menu-toggle`, `main-nav`, `theme-toggle`, `top-btn`, `today-date`
- `<body data-page="...">`, 메뉴 링크의 `data-key`
- JS가 붙이는 class: `.active`(현재 메뉴), `.open`(모바일 메뉴), `.dark`(body, 다크 모드), `.show`(맨 위로 버튼), `.hidden`(숨기기)

**자기소개** id: `greeting`, `typing`, `more-btn`, `more-text`, `hero-photo` / class `.no-image`

**사진** class: `.photo-item`(안에 img와 `data-caption`) / id: `modal`, `modal-img`, `modal-caption`, `modal-close` / JS class: `.hover`, `.no-image`

**관심사** class: `.interest-card`, `.detail`, `.interest-imgs`, `.interest-img`(`data-src`), `.interest-img-msg`, `.like-btn`, `.like-count` / JS class: `.open`, `.hover`, `.liked`

**학과소개** class: `.acc-item`, `.acc-title`, `.acc-body` / JS class: `.open`

**하는 일** class: `.timeline-item`(`data-start`, `data-end`), `.tl-period`, `.tl-detail` / JS class: `.open`

**시간표** id: `timetable`, `day-filter`, `total-credits`, `class-info` / JS가 만드는 class: `.class-cell`, `.period`, `.today`, `.dim`, `.hover`
- 시간표 내용은 `js/timetable.js` 맨 위 `classes` 배열에서 수정

**회원가입·댓글** id: `comment-form`, `comment-list`, `comment-count`, `empty-msg`, `sort-order`
- 입력칸 id: `name`, `password`, `best-page`, `rating`, `rating-value`, `color`, `content`, `content-count`, `tag-count`
- 메시지 id: `form-msg`, `name-msg`, `password-msg`, `visitor-msg`, `content-msg`
- name: `visitor`(라디오), `tag`(체크박스)
- JS가 만드는 댓글 class: `.comment`, `.comment-top`, `.visitor`, `.rating`, `.time`, `.comment-text`, `.best-page`, `.tags`, `.tag`, `.comment-actions`, `.like-btn`, `.delete-btn`, `.delete-box`, `.delete-pw`, `.delete-ok`, `.delete-msg`
- JS class: `.msg`, `.ok`, `.error`, `.focused`
- 댓글은 브라우저 localStorage에 저장 (방문자마다 각자 브라우저에 저장됨)

## 내용 채우기
- `[여기에 작성]`처럼 대괄호로 표시된 곳을 본인 내용으로 바꾸기
- 관심사 사진 (게임·산책 2장, 드럼 3장): `images/interest-game-1.jpg`, `-2.jpg` / `interest-drum-1·2·3.jpg` / `interest-walk-1·2.jpg`
- 사진은 `images/` 폴더에 같은 파일명으로 넣기 (사진이 없으면 회색 박스로 표시됨)
- 경력 기간은 `data-start`/`data-end`만 고치면 자동 계산
