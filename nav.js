// Shared button bar and full-width layout for every HRMS page
(() => {
  const here = location.pathname.split('/').pop() || 'index.html';
  const pages = [['dashboard.html', '🏠 Home'], ['attendance.html', '🕘 Attendance'], ['leave.html', '🌴 Leave'], ['index.html', '👥 Employees'], ['logins.html', '🔑 Logins'], ['password.html', '🔒 Password']];
  // A temporary password must be changed before using any page
  if (here !== 'password.html') setInterval(() => {
    try {
      const s = JSON.parse(localStorage.getItem('sb-gyeimlwyfcqtukkwbjtf-auth-token'));
      if (s?.user?.app_metadata?.must_change) location.replace('password.html');
    } catch {}
  }, 500);
  const style = document.createElement('style');
  style.textContent = 'main{max-width:100%!important;padding:20px 24px!important}'
    + '#topnav{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:12px 24px;background:#d4a017}'
    + '#topnav b{color:#5c0a0c;font-size:18px;margin-right:18px}'
    + '#topnav a{color:#5c0a0c;text-decoration:none;font-weight:700;padding:8px 18px;border:1px solid #5c0a0c;border-radius:6px}'
    + '#topnav a.on{background:#ffe9a8;color:#5c0a0c;border:3px solid #5c0a0c}'
    + 'button{background:#d4a017!important;color:#5c0a0c!important;border-color:#5c0a0c!important;font-weight:700!important}'
    + ':root{--acc:#7b1113!important;--accink:#fff!important}h1,h2{color:var(--acc)}'
    + '@media (prefers-color-scheme:dark){:root{--acc:#e5b840!important;--accink:#1b1200!important}}';
  const nav = document.createElement('nav');
  nav.id = 'topnav';
  nav.innerHTML = '<b>PISPL HRMS</b>' + pages.map(([u, t]) => `<a href="${u}" class="${u === here ? 'on' : ''}">${t}</a>`).join('');
  document.head.append(style);
  document.body.prepend(nav);
})();
