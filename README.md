# 정해숙 포트폴리오 웹사이트

외부 라이브러리 없이 순수 HTML, CSS, JavaScript만으로 만드는 반응형 포트폴리오 웹사이트입니다.
"사용자 이벤트 → 상태 변경 → 화면 업데이트"라는 웹의 동작 원리를 익히는 것이 목적입니다.

- **배포 URL**: https://본인아이디.github.io/portfolio/
- **저장소 URL**: https://github.com/본인아이디/portfolio

## 1. 사용 기술

| 기술 | 이 프로젝트에서 맡은 일 |
|---|---|
| HTML | 페이지의 구조 (시맨틱 태그) |
| CSS | 디자인, 반응형 레이아웃, 다크 모드 색상 |
| JavaScript | 버튼, 스크롤, 폼, GitHub API 동작 |
| Git / GitHub Pages | 변경 기록 저장과 배포 |
| VS Code + Live Server | 개발 환경 |
| Google Fonts | 영어 Poppins, 한글 Noto Sans KR 글꼴 |

## 2. 폴더 구조

```
portfolio/
├── index.html      페이지의 내용과 구조
├── README.md       이 문서
├── css/style.css   디자인
├── js/main.js      동작
└── images/         이미지
```

## 3. 실행 방법

1. 저장소를 내려받아 VS Code로 연다.
2. `index.html`을 우클릭하고 **Open with Live Server**를 누른다.

## 4. 구현 현황

- [x] 1단계: 폴더 구조와 개발 환경
- [x] 2단계: HTML 시맨틱 구조
- [x] 3단계: CSS 레이아웃과 반응형
- [x] 4단계: JavaScript 기초 (DOM, 이벤트)
- [x] 5단계: 인터랙션 6개
- [ ] 6단계: 폼 유효성 검사
- [ ] 7단계: ES6+ 문법 정리
- [ ] 8단계: GitHub API 연동
- [ ] 배포된 주소에서 최종 점검

## 5. 동작 기준값

5단계에서 구현할 때 사용할 값입니다. 코드에서 값을 바꾸면 이 표도 함께 고칩니다.

| 기능 | 기준값 |
|---|---|
| 스크롤 탑 버튼 표시 | 300px 이상 |
| 네비게이션 배경색 변경 | 60px 이상 |
| 스크롤 애니메이션 (Intersection Observer threshold) | 0.2 |
| 반응형 브레이크포인트 | 768px (태블릿), 1024px (데스크톱) |

## 6. 스크린샷

작업이 끝나면 데스크톱, 모바일, 다크 모드 화면을 넣습니다.

---

## 7. 학습 기록

### 1단계. 폴더 구조와 개발 환경

**한 일**: HTML, CSS, JS, 이미지를 역할별로 나누고 `index.html`에 연결했다.

```html
<link rel="stylesheet" href="css/style.css">
<script src="js/main.js" defer></script>
```

**이해한 것**
- `href="css/style.css"`는 `index.html`과 같은 위치에 있는 `css` 폴더 안의 `style.css`를 뜻한다. 위치가 다르면 연결되지 않는다.
- `defer`는 HTML을 다 읽은 뒤에 JS를 실행하라는 뜻이다. 없으면 버튼이 만들어지기 전에 JS가 버튼을 찾아 오류가 날 수 있다.

**확인 방법**: `F12` → Console에 `JS 연결 성공`이 나오는지 본다.

**내 말로 정리**:

### 2단계. HTML 시맨틱 구조

**한 일**: Hero, About, Skills, Projects, Contact, Footer를 의미에 맞는 태그로 만들었다.

| 태그 | 뜻 | 사용한 곳 |
|---|---|---|
| `header` | 머리 부분 | 로고와 메뉴 |
| `nav` | 길 안내 | 섹션으로 가는 메뉴 |
| `main` | 핵심 내용 | 섹션 전체 |
| `section` | 주제별 구역 | Hero, About 등 |
| `article` | 따로 떼어도 뜻이 통하는 내용 | 프로젝트 카드 1개 |
| `footer` | 바닥 부분 | 저작권, 링크 |

**이해한 것**
- `div`는 뜻이 없는 상자이고, 시맨틱 태그는 이름표가 붙은 상자다. 사람, 검색엔진, 화면 낭독기가 구조를 알 수 있다.
- `<a href="#about">`을 누르면 `id="about"`인 곳으로 이동한다.
- `<label for="name">`과 `<input id="name">`은 값이 같아서 연결된다. 글자를 눌러도 입력칸이 선택된다.
- `alt`는 이미지를 볼 수 없을 때 대신 전달되는 설명이다.

**확인 방법**: 메뉴를 눌러 이동하는지, "이름" 글자를 눌렀을 때 입력칸에 커서가 생기는지 본다.

**내 말로 정리**:

### 3단계. CSS 레이아웃과 반응형

**한 일**: 색상을 변수로 정의하고, Flexbox와 Grid로 배치하고, 화면 폭에 따라 모양이 바뀌게 했다.

```css
:root { --color-bg: #fbf8f1; }
[data-theme="dark"] { --color-bg: #1e2024; }
body { background-color: var(--color-bg); }
```

**이해한 것**
- 색상을 변수로 두면 `data-theme="dark"`가 붙을 때 변수 값만 바뀌고, 그 변수를 쓰는 화면 전체의 색이 바뀐다.
- 모바일 퍼스트는 작은 화면용 CSS를 먼저 쓰고, `@media (min-width: 768px)`로 큰 화면용을 더하는 방식이다.
- `transition`은 색이나 위치가 바뀔 때 부드럽게 변하게 한다.

| | Flexbox | Grid |
|---|---|---|
| 배치 | 한 방향 (한 줄) | 가로와 세로 (격자) |
| 사용한 곳 | 네비게이션 | 프로젝트 카드 |
| 선택한 이유 | 로고와 메뉴를 한 줄에 놓으면 된다 | 화면 폭에 따라 칸 수가 바뀌어야 한다 |

`repeat(auto-fit, minmax(240px, 1fr))`는 "한 칸을 최소 240px로 하고, 들어가는 만큼 칸을 만들어 남는 폭을 똑같이 나눠라"라는 뜻이다.

**확인 방법**: `F12` → `Ctrl + Shift + M`에서 폭을 768px보다 줄이면 메뉴가 숨고 ☰가 나타난다.

**내 말로 정리**:

---

### 4단계. JavaScript 기초 (DOM, 이벤트)

**한 일**: 다크 모드 버튼과 햄버거 메뉴를 동작하게 만들었다.

**이해한 것**
- `querySelector`는 요소 1개를, `querySelectorAll`은 여러 개를 찾는다.
- `addEventListener('click', 함수)`는 클릭할 때 함수를 실행한다.
- `const`는 다시 대입하지 않는 값, `let`은 바뀌는 값에 쓴다. `theme`은 바뀌므로 `let`이다.
- `classList.toggle('active')`는 클래스가 없으면 붙이고 있으면 뗀다.
- `localStorage`는 브라우저에 값을 저장해서 새로고침해도 남는다.
- 흐름: 클릭(이벤트) → `theme` 변경(상태) → `renderTheme()`(화면)

**확인 방법**: 다크 모드를 켜고 새로고침해도 유지되는지, 모바일에서 ☰로 메뉴가 열리고 닫히는지 본다.

**내 말로 정리**:
다크 모드 상태를 브라우저의 localStorage에 저장해 두기 때문에, 새로고침해도 저장된 값을 다시 읽어서 어두운 화면이 유지된다.

---

### 5단계. 인터랙션

**한 일**: 스크롤 위치에 따라 메뉴 색을 바꾸고, 맨 위로 버튼과 등장 애니메이션을 만들었다.

**스크롤하면 일어나는 일**
1. 스크롤을 알아챈다. (이벤트)
2. 얼마나 내려왔는지 확인한다. (상태, `window.scrollY`)
3. 60px 이상이면 메뉴 색을 바꾸고, 300px 이상이면 ↑ 버튼을 보여 준다. (화면 업데이트)

**등장 애니메이션**: `IntersectionObserver`가 섹션이 20% 보이는 순간을 알려 주면 `visible` 클래스를 붙인다.

**내 말로 정리**:

---

## 8. 문제 해결 기록

| 문제 | 원인 | 해결 |
|---|---|---|
| Console에 `favicon.ico` 404가 나옴 | 브라우저 탭 아이콘 파일이 없음 | 기능에는 영향이 없음. `<link rel="icon">`을 넣으면 사라짐 |
| 저장소가 private으로 올라감 | 게시할 때 private이 선택됨 | GitHub의 Settings → General → Danger Zone에서 public으로 변경 |