// عناصر عامة
const sidebar = document.getElementById('sidebar');
const toggleTheme = document.getElementById('theme-toggle');
const collapseBtn = document.querySelector('.toggle-sidebar');
const collapseIcon = document.getElementById('collapse-icon');

const menuItems = document.querySelectorAll('.menu .menu-item');
const pages = document.querySelectorAll('.main-content .page');

// عناصر الموبايل
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const backdrop = document.getElementById('backdrop');

// ===== حفظ/استرجاع الثيم من localStorage =====
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  sidebar.classList.add('dark');
  document.body.classList.add('dark');
  if (toggleTheme) toggleTheme.checked = true;
}
if (toggleTheme) {
  toggleTheme.addEventListener('change', () => {
    sidebar.classList.toggle('dark');
    document.body.classList.toggle('dark');
    const mode = document.body.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', mode);
  });
}

// ===== تصغير/تكبير السايدبار (ديسكتوب) =====
if (collapseBtn && collapseIcon) {
  const toggleCollapse = () => {
    sidebar.classList.toggle('collapsed');
    if (sidebar.classList.contains('collapsed')) {
      collapseIcon.classList.replace('fa-angle-double-left','fa-angle-double-right');
    } else {
      collapseIcon.classList.replace('fa-angle-double-right','fa-angle-double-left');
    }
  };
  collapseBtn.addEventListener('click', toggleCollapse);
  collapseBtn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') toggleCollapse(); });
}

// ===== تنقّل الصفحات =====
function showSection(target) {
  pages.forEach(p => p.classList.toggle('visible', p.id === target));
  menuItems.forEach(mi => mi.classList.remove('active'));
  const active = Array.from(menuItems).find(mi => mi.dataset.section === target);
  if (active) active.classList.add('active');
}
menuItems.forEach(item => {
  const act = () => {
    const target = item.dataset.section; // home | projects
    if (!target) return;
    showSection(target);
    if (window.innerWidth <= 768) closeSidebarMobile(); // اغلق السايدبار بالموبايل
  };
  item.addEventListener('click', act);
  item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') act(); });
});

// ===== أوف-كانفس موبايل =====
function openSidebarMobile() {
  sidebar.classList.add('open');
  backdrop.classList.add('show');
  document.body.classList.add('no-scroll');
  mobileMenuBtn?.setAttribute('aria-expanded','true');
}
function closeSidebarMobile() {
  sidebar.classList.remove('open');
  backdrop.classList.remove('show');
  document.body.classList.remove('no-scroll');
  mobileMenuBtn?.setAttribute('aria-expanded','false');
}

mobileMenuBtn?.addEventListener('click', () => {
  const isOpen = sidebar.classList.contains('open');
  isOpen ? closeSidebarMobile() : openSidebarMobile();
});
backdrop?.addEventListener('click', closeSidebarMobile);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSidebarMobile(); });
window.addEventListener('resize', () => { if (window.innerWidth > 768) closeSidebarMobile(); });

// ===== زر تسجيل خروج (مثال) =====
const logoutBtn = document.getElementById('logout-btn');
logoutBtn?.addEventListener('click', () => {
  alert('تم تسجيل الخروج (مثال تجريبي).');
});
logoutBtn?.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') logoutBtn.click(); });
