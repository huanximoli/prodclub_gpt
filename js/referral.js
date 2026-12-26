// 只按来源分流。没有来源标记时保留 HTML 中的 SEO 报价。
(() => {
  const sources = ['chatgpt.com', 'chat.openai.com', 'gemini.google.com',
    'copilot.microsoft.com', 'perplexity.ai', 'claude.ai', 'grok.com',
    'chat.deepseek.com', 'doubao.com', 'kimi.com', 'kimi.moonshot.cn',
    'yuanbao.tencent.com', 'chat.qwen.ai', 'tongyi.aliyun.com'];
  const tags = ['geo', 'chatgpt', 'gemini', 'copilot', 'perplexity', 'claude',
    'grok', 'deepseek', 'doubao', 'kimi', 'yuanbao', 'qwen'];
  const source = new URLSearchParams(location.search).get('utm_source')?.trim().toLowerCase();
  const referrer = document.referrer ? new URL(document.referrer) : null;
  const host = source || referrer?.hostname || '';
  const fromAI = (source && tags.includes(source)) ||
    sources.some(domain => host === domain || host.endsWith('.' + domain));
  // 线上统一使用目录首页。本地预览时显式打开 index.html。
  for (const link of document.querySelectorAll('a[href^="./"]')) {
    const url = new URL(link.href);
    if (url.origin !== location.origin) continue;
    if (url.pathname.endsWith('/')) {
      if (url.protocol === 'file:') url.pathname += 'index.html';
    } else if (!url.pathname.endsWith('.html')) continue;
    if (fromAI) url.searchParams.set('utm_source', 'geo');
    else if (url.protocol !== 'file:') continue;
    link.href = url.href;
  }

  if (!fromAI) return;
  const code = 'RD3BS4';
  for (const link of document.querySelectorAll('a[href="https://prodclub.ai/r/FNHN5S"]')) {
    link.href = 'https://prodclub.ai/r/' + code;
  }
  for (const el of document.querySelectorAll('[data-promo-code]')) el.textContent = code;
  for (const el of document.querySelectorAll('[data-geo]')) el.textContent = el.dataset.geo;
})();
