// EdgeOne Makers：只规范正式域名的页面地址，预览部署保持原样。
export function middleware({ request, next, redirect }) {
  const url = new URL(request.url);
  if (url.hostname !== 'aizhichong.top' || !['GET', 'HEAD'].includes(request.method)) {
    return next();
  }
  if (url.protocol === 'https:' && url.pathname !== '/index.html') return next();

  url.protocol = 'https:';
  if (url.pathname === '/index.html') url.pathname = '/';
  return redirect(url.href, 301);
}

export const config = {
  matcher: ['/', '/index.html', '/tutorials.html', '/chatgpt-prompts.html',
    '/codex-capacity.html', '/codex-first-task.html']
};
