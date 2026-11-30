# 프로필 홈페이지 (기말과제)

HTML + CSS + JavaScript로 만든 여러 페이지 프로필 홈페이지입니다.

## 페이지 구성

| 파일 | 메뉴 | 주요 기능 |
|---|---|---|
| `index.html` | 자기소개 | 타이핑 효과, 기본 정보, 사진 더블클릭 인사 |
| `photo.html` | 사진 | 갤러리, 클릭 시 크게 보기, 키보드 ← → / Esc |
| `interests.html` | 관심사 | 카테고리 필터, 카드 호버, 좋아요 버튼 |
| `major.html` | 학과소개 | 아코디언, 숫자 카운트업, 학과 홈페이지 링크 |
| `career.html` | 하는 일·경력 | 스크롤하면 나타나는 타임라인, 기술 게이지 |
| `timetable.html` | 시간표 | 같은 과목 강조, 클릭 시 상세 정보, 총 학점 계산 |
| `signup.html` | 회원가입 | 실시간 유효성 검사, 비밀번호 강도, 결과 출력 |
| `links.html` | 학교 링크 | 학교/학과 홈페이지, 우클릭 시 주소 복사 |

공통: 다크 모드, 모바일 햄버거 메뉴, 맨 위로 버튼, 실시간 시계

## ✏️ 내 정보로 바꾸기

1. **`js/main.js` 맨 위 `PROFILE`** — 이름, 학번, 학교, 학과, 학교/학과 홈페이지 주소를 실제 정보로 바꿉니다. 모든 페이지에 자동 반영됩니다.
2. **본인 사진** — `images/profile.jpg` 이름으로 넣으면 됩니다(없으면 기본 이미지가 나옵니다).
3. **갤러리 사진** — `images/photo1.svg` ~ `photo6.svg`를 본인 사진으로 바꾸고 `photo.html`의 파일명을 수정합니다.
4. 자기소개, 관심사, 학과소개, 경력, 시간표의 본문은 각 HTML 파일에서 직접 수정합니다.

## 폼 입력 요소 (회원가입, 12종)

`text`, `password`, `email`, `tel`, `date`, **`radio`**(성별), **`checkbox`**(관심 분야·약관 동의), `select`(학년), `range`(코딩 실력), `color`(좋아하는 색), `file`(프로필 사진), `textarea`(자기소개), `submit` / `reset` 버튼

## 사용한 이벤트 (16종)

| 이벤트 | 사용 위치 / 동작 |
|---|---|
| `DOMContentLoaded` | 모든 페이지: 준비되면 내 정보 채우기·기능 초기화 |
| `click` | 메뉴 토글, 다크 모드, 필터, 좋아요, 아코디언, 갤러리, 시간표 상세 |
| `dblclick` | 자기소개: 프로필 사진 더블클릭 시 인사 메시지 |
| `mouseenter` / `mouseleave` | 관심사: 카드 강조 |
| `mouseover` / `mouseout` | 시간표: 같은 과목 칸 함께 강조 |
| `keydown` | 사진: ← → 로 넘기기, Esc로 닫기 |
| `scroll` | 맨 위로 버튼 표시, 경력 타임라인이 나타나는 효과 |
| `resize` | 화면이 넓어지면 모바일 메뉴 자동 닫기 |
| `error` | 사진 파일이 없으면 기본 이미지로 대체 |
| `focus` / `blur` | 회원가입: 라벨 강조 / 칸을 벗어나면 유효성 검사 |
| `input` | 비밀번호 강도, 글자 수 표시, 전화번호 하이픈 자동 입력, range 값 표시 |
| `change` | 라디오·체크박스 검사, 학년 선택, 색상으로 테마 변경, 사진 미리보기 |
| `submit` | 전체 검사 후 가입 정보 출력 (`preventDefault`) |
| `reset` | 메시지·스타일 초기화 |
| `contextmenu` | 링크: 우클릭 시 주소 복사 |

## 배포 (GitHub Pages)

저장소 **Settings → Pages → Build and deployment**에서 Source를 `Deploy from a branch`로 두고 이 브랜치와 `/ (root)`를 선택한 뒤 저장하면 됩니다.
