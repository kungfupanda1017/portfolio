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