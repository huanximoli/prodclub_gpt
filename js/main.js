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

// 从首屏或外部链接跳转到开票说明时，自动展开相应的问答。
function showServiceTerms() {
  if (location.hash === '#service') document.querySelector('#service').open = true;
}
window.addEventListener('hashchange', showServiceTerms);
document.querySelector('.benefits a').addEventListener('click', () => {
  document.querySelector('#service').open = true;
});
showServiceTerms();

// 示例和优惠码共用复制功能，点击后才写入剪贴板。
function enableCopy(source, copy) {
  const text = source.textContent;
  const label = copy.textContent;
  let timer;
  copy.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(text);
      copy.textContent = '已复制 ✓';
    } catch {
      // 浏览器禁用自动复制时，选中文字供用户手动复制。
      const range = document.createRange();
      range.selectNodeContents(source.firstChild);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = '请手动复制';
    }
    timer = setTimeout(() => { copy.textContent = label; }, 2500);
  });
}

enableCopy(document.querySelector('.coupon code'), document.querySelector('#copy-code'));
// 每个按钮只复制同一行的账号。
for (const row of document.querySelectorAll('.accounts div')) {
  enableCopy(row.querySelector('code'), row.querySelector('button'));
}
for (const example of document.querySelectorAll('blockquote')) {
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.textContent = '复制示例';
  copy.setAttribute('aria-live', 'polite');
  enableCopy(example, copy);
  example.append(copy);
}
