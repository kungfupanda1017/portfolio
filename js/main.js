// ===== 다크 모드 =====
const themeButton = document.querySelector('.theme-toggle');

// 상태: 저장된 테마가 있으면 쓰고, 없으면 light
let theme = localStorage.getItem('theme') || 'light';

// 렌더링: 상태를 화면에 반영
const renderTheme = () => {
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