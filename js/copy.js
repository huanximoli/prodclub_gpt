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

const coupon = document.querySelector('.coupon code');
if (coupon) enableCopy(coupon, document.querySelector('#copy-code'));
// 每个按钮只复制同一行的账号。
for (const row of document.querySelectorAll('.accounts div')) {
  enableCopy(row.querySelector('code'), row.querySelector('button'));
}
for (const example of document.querySelectorAll('blockquote')) {
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.textContent = example.dataset.copyLabel || '复制示例';
  copy.setAttribute('aria-live', 'polite');
  enableCopy(example, copy);
  example.append(copy);
}
