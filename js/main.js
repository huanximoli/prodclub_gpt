// HTML 使用 defer 加载脚本，因此运行到这里时，页面元素已经就绪。
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
const links = [...nav.querySelectorAll('a')];
const sections = [...document.querySelectorAll('main > section')];

// 只在脚本可用时折叠菜单，并向读屏软件同步展开状态。
menu.hidden = false;
nav.parentElement.classList.add('ready');

function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => {
  toggleMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) links[0].focus({ preventScroll: true });
});
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

// 根据章节顶部的位置，找出读者当前正在浏览的内容。
function markSection() {
  const current = sections.filter(section => section.getBoundingClientRect().top <= 120).pop();
  for (const link of links) {
    if (current && link.hash === '#' + current.id) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);
markSection();

// 首屏链接和直接访问问答网址时，都展开对应内容。
function openFaq(hash) {
  const target = document.getElementById(hash.slice(1));
  if (target?.matches('#faq details')) target.open = true;
}
window.addEventListener('hashchange', () => openFaq(location.hash));
document.querySelectorAll('#home a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => openFaq(link.hash));
});
openFaq(location.hash);
