// Shared button bar and full-width layout for every HRMS page
(() => {
  const here = location.pathname.split('/').pop() || 'index.html';
  const pages = [['dashboard.html', '🏠 Home'], ['attendance.html', '🕘 Attendance'], ['leave.html', '🌴 Leave'], ['salary.html', '💰 Salary'], ['index.html', '👥 Employees'], ['logins.html', '🔑 Logins'], ['password.html', '🔒 Password']];
  // A temporary password must be changed before using any page
  if (here !== 'password.html') setInterval(() => {
    try {
      const s = JSON.parse(localStorage.getItem('sb-gyeimlwyfcqtukkwbjtf-auth-token'));
      if (s?.user?.app_metadata?.must_change) location.replace('password.html');
    } catch {}
  }, 500);
  const style = document.createElement('style');
  style.textContent = 'main{max-width:100%!important;padding:20px 24px!important}'
    + 'body{background:#faf8f5!important}'
    + '#topnav{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:0 24px;background:#fff;border-bottom:2px solid #b8934a;box-shadow:0 1px 6px #0001}'
    + '#topnav b{color:#6e1215;font-size:18px;margin-right:24px}'
    + '#topnav a{color:#4a3b3b;text-decoration:none;font-weight:700;padding:14px 16px;border-bottom:3px solid transparent}'
    + '#topnav a:hover{color:#6e1215}#topnav a.on{color:#6e1215;border-bottom-color:#6e1215}'
    + 'button{background:#fff!important;color:#6e1215!important;border:1px solid #b8934a!important;border-radius:6px!important;font-weight:700!important}'
    + 'button:hover{background:#f7f0e1!important}'
    + ':root{--acc:#6e1215!important;--accink:#fff!important;color-scheme:light!important;--bg:#faf8f5!important;--card:#fff!important;--ink:#241c1c!important;--mut:#6f6262!important;--line:#e6ded2!important}'
    + 'body{color:#241c1c!important}h1,h2{color:#6e1215}';
  const nav = document.createElement('nav');
  nav.id = 'topnav';
  nav.innerHTML = '<b>PISPL HRMS</b>' + pages.map(([u, t]) => `<a href="${u}" class="${u === here ? 'on' : ''}">${t}</a>`).join('');
  document.head.append(style);
  document.body.prepend(nav);

  // Show only the buttons this person's role allows. The database rules still protect the data.
  const link = u => nav.querySelector(`a[href="${u}"]`);
  const staffOnly = ['attendance.html', 'index.html', 'logins.html'];
  staffOnly.forEach(u => link(u).style.display = 'none');
  const URL_ = 'https://gyeimlwyfcqtukkwbjtf.supabase.co', KEY = 'sb_publishable_PbDithTya9QsSs3Ze4By9g_3htpeTvL';
  const TOKEN = 'sb-gyeimlwyfcqtukkwbjtf-auth-token';
  const session = () => { try { return JSON.parse(localStorage.getItem(TOKEN)); } catch { return null; } };
  const out = document.createElement('button');
  out.textContent = 'Sign out';
  out.style.marginLeft = 'auto';
  out.onclick = async () => {
    const s = session();
    try { await fetch(URL_ + '/auth/v1/logout?scope=local', { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + s.access_token } }); } catch {}
    localStorage.removeItem(TOKEN);
    location.replace('./');
  };
  nav.append(out);

  // Forgot password: emails a link that opens the Password page
  const form = document.getElementById('loginForm');
  if (form) {
    const f = document.createElement('a'), note = document.createElement('p');
    f.href = '#'; f.textContent = 'Forgot password?';
    f.style.cssText = 'display:block;text-align:center;margin-top:12px';
    note.setAttribute('role', 'status');
    form.append(f, note);
    f.onclick = async e => {
      e.preventDefault();
      const email = form.querySelector('#email').value.trim();
      if (!email) { note.textContent = 'Type your email above first.'; return; }
      note.textContent = 'Sending…';
      const back = encodeURIComponent(new URL('password.html', location.href).href);
      try {
        const r = await fetch(URL_ + '/auth/v1/recover?redirect_to=' + back, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
        note.textContent = r.ok ? 'If this email has a login, a reset link has been sent. Check your inbox and spam.'
          : r.status === 429 ? 'Too many requests. Please try again later.' : 'The email could not be sent. Please ask HR or Admin to reset it.';
      } catch { note.textContent = 'No connection. Please try again.'; }
    };
  }

  let seen = null, busy = false;
  async function roles() {
    const s = session();
    out.hidden = !s;
    nav.querySelectorAll('a').forEach(x => x.style.visibility = s ? '' : 'hidden');
    if (!s) { seen = null; staffOnly.forEach(u => link(u).style.display = 'none'); return; }
    if (busy || seen === s.user.id) return;
    busy = true;
    try {
      const r = await fetch(URL_ + '/rest/v1/user_roles?select=role&user_id=eq.' + s.user.id, { headers: { apikey: KEY, Authorization: 'Bearer ' + s.access_token } });
      if (r.ok) {
        const list = (await r.json()).map(x => x.role);
        const has = (...a) => a.some(x => list.includes(x));
        const allow = { 'attendance.html': has('hr', 'md', 'admin'), 'index.html': has('hr', 'md', 'admin'), 'logins.html': has('hr', 'admin') };
        staffOnly.forEach(u => link(u).style.display = allow[u] ? '' : 'none');
        seen = s.user.id;
        if (here in allow && !allow[here] && !s.user.app_metadata?.must_change) location.replace('dashboard.html');
      }
    } catch {}
    busy = false;
  }
  roles();
  setInterval(roles, 700);
})();
