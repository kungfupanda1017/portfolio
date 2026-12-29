// ===== 다크 모드 =====
const themeButton = document.querySelector('.theme-toggle');

// 상태: 저장된 테마가 있으면 쓰고, 없으면 light
let theme = localStorage.getItem('theme') || 'light';

// 렌더링: 상태에 따라 <html>에 dark class를 붙이거나 뗀다
const renderTheme = () => {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === 'dark' ? '☀️' : '🌙';
};

// 이벤트: 클릭 → 상태 변경 → 저장 → 렌더링
themeButton.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', theme);
  renderTheme();
});

renderTheme(); // 처음 열었을 때 한 번 실행

// ===== 햄버거 메뉴 =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// 메뉴를 고르면 닫기
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});
// ===== 스크롤: 네비게이션 배경색, 맨 위로 버튼 =====
const header = document.querySelector('.header');
const scrollTopButton = document.querySelector('.scroll-top');
const NAV_POINT = 60;
const TOP_BUTTON_POINT = 300;

const renderScroll = () => {
  header.classList.toggle('scrolled', window.scrollY >= NAV_POINT);
  scrollTopButton.classList.toggle('show', window.scrollY >= TOP_BUTTON_POINT);
};

window.addEventListener('scroll', renderScroll);
renderScroll();

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 스크롤 애니메이션 =====
const sections = document.querySelectorAll('main section');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // 한 번 나타나면 그만 지켜보기
    }
  });
}, { threshold: 0.2 });

sections.forEach((section) => {
  section.classList.add('reveal');
  observer.observe(section);
});
// ===== 문의 폼 =====
const form = document.querySelector('#contact-form');
const successMessage = document.querySelector('#success-message');
const fields = ['name', 'email', 'message'];
let errors = {}; // 상태

const getValues = () => Object.fromEntries(new FormData(form));

const validate = ({ name, email, message }) => {
  const result = {};
  if (!name.trim()) result.name = '이름을 입력해 주세요.';
  if (!email.trim()) result.email = '이메일을 입력해 주세요.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) result.email = '이메일 형식이 올바르지 않습니다.';
  if (!message.trim()) result.message = '메시지를 입력해 주세요.';
  return result;
};

const renderErrors = () => {
  fields.forEach((field) => {
    document.querySelector(`#${field}-error`).textContent = errors[field] || '';
  });
};

form.addEventListener('input', (event) => {
  const field = event.target.name;
  errors = { ...errors, [field]: validate(getValues())[field] };
  successMessage.textContent = '';
  renderErrors();
});

form.addEventListener('submit', (event) => {
  event.preventDefault(); // 새로고침 막기
  errors = validate(getValues());
  successMessage.textContent = '';
  renderErrors();
  if (Object.keys(errors).length === 0) {
    form.reset();
    successMessage.textContent = '입력이 확인되었습니다. 감사합니다!';
  }
});
// ===== GitHub 프로젝트 =====
const GITHUB_ID = 'kungfupanda1017';
const projectList = document.querySelector('#project-list');
// 상태를 한 객체로 모은 이유: 중앙 관리, status와 repos의 일관성, 리렌더 시점 제어
let projectState = { status: 'loading', repos: [] }; // 상태

const renderProjects = () => {
  const { status, repos } = projectState;

  if (status === 'loading') {
    projectList.innerHTML = '<div class="status"><div class="spinner"></div><p>로딩 중...</p></div>';
  } else if (status === 'error') {
    projectList.innerHTML = `
      <div class="status">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button type="button" class="btn retry">다시 시도</button>
      </div>`;
  } else if (repos.length === 0) {
    projectList.innerHTML = '<p class="status">표시할 프로젝트가 없습니다.</p>';
  } else {
    projectList.innerHTML = repos.map(({ name, description, html_url, language, stargazers_count }) => `
      <article class="card">
        <h3><a href="${html_url}" target="_blank" rel="noopener">${name}</a></h3>
        <p>${description || '설명이 없습니다.'}</p>
        <p>${language || '기타'} · ⭐ ${stargazers_count}</p>
      </article>`).join('');
  }
};

const loadProjects = async () => {
  projectState = { status: 'loading', repos: [] };
  renderProjects();
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_ID}/repos?sort=updated&per_page=100`);
    if (!response.ok) throw new Error(`요청 실패: ${response.status}`);
    const data = await response.json();
    // 남의 저장소를 복사한 것(fork)은 빼고 최근 6개만
    const repos = data.filter((repo) => !repo.fork).slice(0, 6);
    projectState = { status: 'success', repos };
  } catch (error) {
    console.error(error);
    projectState = { status: 'error', repos: [] };
  }
  renderProjects();
};

// 이벤트 위임: 다시 시도 버튼은 매번 새로 생기므로 부모에 한 번만 등록한다 (중복 등록 방지)
projectList.addEventListener('click', (event) => {
  if (event.target.matches('.retry')) loadProjects();
});

loadProjects();