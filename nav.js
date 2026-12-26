// Shared button bar and full-width layout for every HRMS page
(() => {
  const here = location.pathname.split('/').pop() || 'index.html';
  const pages = [['dashboard.html', '🏠 Home'], ['attendance.html', '🕘 Attendance'], ['leave.html', '🌴 Leave'], ['index.html', '👥 Employees']];
  const style = document.createElement('style');
  style.textContent = 'main{max-width:1600px!important;padding:20px 24px!important}'
    + '#topnav{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:12px 24px;background:#173f5f}'
    + '#topnav b{color:#fff;font-size:18px;margin-right:18px}'
    + '#topnav a{color:#fff;text-decoration:none;font-weight:600;padding:8px 18px;border:1px solid #ffffff66;border-radius:6px}'
    + '#topnav a.on{background:#fff;color:#173f5f}';
  const nav = document.createElement('nav');
  nav.id = 'topnav';
  nav.innerHTML = '<b>PISPL HRMS</b>' + pages.map(([u, t]) => `<a href="${u}" class="${u === here ? 'on' : ''}">${t}</a>`).join('');
  document.head.append(style);
  document.body.prepend(nav);
})();
