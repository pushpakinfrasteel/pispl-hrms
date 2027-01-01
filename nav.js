// Shared button bar and full-width layout for every HRMS page
(() => {
  const here = location.pathname.split('/').pop() || 'index.html';
  const pages = [['dashboard.html', '🏠 Home'], ['attendance.html', '🕘 Attendance'], ['leave.html', '🌴 Leave'], ['missed.html', '✍️ Attendance Requests'], ['salary.html', '💰 Salary'], ['payslips.html', '🧾 Payslips'], ['index.html', '👥 Employees'], ['former.html', '🚪 Former Employees'], ['requisition.html', '📝 Recruitment'], ['logins.html', '🔑 Logins'], ['resign.html', '📤 Resignation'], ['guide.html', '📘 Guide'], ['cleanup.html', '🗑 Delete Records'], ['password.html', '🔒 Password']];
  // A temporary password must be changed before using any page
  if (here !== 'password.html') setInterval(() => {
    try {
      const s = JSON.parse(localStorage.getItem('sb-gyeimlwyfcqtukkwbjtf-auth-token'));
      if (s?.user?.app_metadata?.must_change) location.replace('password.html');
    } catch {}
  }, 500);
  const style = document.createElement('style');
  style.textContent = 'main{max-width:100%!important;padding:20px 24px!important}'
    + 'body{background:#f5f7fa!important;color:#1c2533!important;box-sizing:border-box}body.side{padding-left:188px!important}'
    + '#topnav{position:fixed;top:0;bottom:0;left:0;width:188px;overflow:auto;display:flex;flex-direction:column;gap:4px;padding:18px 12px;background:#14213d;z-index:5}'
    + '#topnav b{color:#fff;font-size:19px;padding:0 10px 10px}'
    + '#topnav small{color:#93b4de;font-weight:700;text-transform:uppercase;font-size:11px;letter-spacing:.08em;padding:12px 10px 2px}'
    + '#topnav a{color:#e3ebf6;text-decoration:none;font-weight:600;padding:9px 12px;border-radius:8px}'
    + '#topnav a:hover{background:#22355e}#topnav a.on{background:#1a73c9;color:#fff}'
    + '#topnav button{margin-top:auto;padding:9px}'
    + 'button{background:#fff!important;color:#14508c!important;border:1px solid #1a73c9!important;border-radius:6px!important;font-weight:700!important}'
    + 'button:hover{background:#e9f1fb!important}#loginForm a{color:#14508c}'
    + ':root{--acc:#14508c!important;--accink:#fff!important;color-scheme:light!important;--bg:#f5f7fa!important;--card:#fff!important;--ink:#1c2533!important;--mut:#5d6878!important;--line:#dde3ec!important}'
    + 'h1,h2{color:#14508c}'
    + '@media (max-width:760px){body.side{padding-left:0!important}#topnav{position:static;width:auto;flex-direction:row;flex-wrap:wrap;padding:10px}#topnav small{display:none}#topnav button{margin:0 0 0 auto}}';
  const nav = document.createElement('nav');
  nav.id = 'topnav';
  nav.innerHTML = '<b>PISPL HRMS</b>' + pages.map(([u, t]) => `<a href="${u}" class="${u === here ? 'on' : ''}">${t}</a>`).join('');
  // Group headings in the side menu; a heading hides when none of its pages are allowed
  [['attendance.html', 'Time'], ['salary.html', 'Payroll'], ['index.html', 'People'], ['password.html', 'Account']].forEach(([u, t]) => {
    const h = document.createElement('small');
    h.textContent = t; h.dataset.for = t;
    nav.querySelector(`a[href="${u}"]`).before(h);
  });
  const tidy = () => {
    const signedIn = !!localStorage.getItem('sb-gyeimlwyfcqtukkwbjtf-auth-token');
    document.body.classList.toggle('side', signedIn);
    nav.style.display = signedIn ? '' : 'none';
    nav.querySelectorAll('small').forEach(h => {
      let x = h.nextElementSibling, any = false;
      while (x && x.tagName === 'A') { if (x.style.display !== 'none') any = true; x = x.nextElementSibling; }
      h.style.display = any ? '' : 'none';
    });
  };
  setInterval(tidy, 400);
  // Compact sizes for computers, and a fold-out menu for phones
  style.textContent += 'body{font-size:13.5px!important;line-height:1.45!important}h1{font-size:19px!important}h2{font-size:17px!important;margin:14px 0 8px}h3{font-size:14px}'
    + 'main{padding:12px 16px!important}input,select,button{font-size:13px!important;box-sizing:border-box;max-width:100%}button{padding:6px 12px!important}input,select{padding:6px 9px!important}'
    + 'th,td{padding:6px 10px!important}.stats b{font-size:19px!important}.stats div{padding:8px 14px!important;min-width:110px!important}'
    + '#topnav{padding:12px 8px;gap:1px}#topnav b{font-size:16px}#topnav a{padding:7px 10px}#topnav small{padding:8px 10px 1px}#topnav .burger{display:none}.bar{flex-wrap:wrap}'
    + '@media (max-width:760px){main{padding:10px!important}'
    + '#topnav{flex-direction:column;flex-wrap:nowrap;padding:8px 10px;position:sticky;top:0;max-height:100vh}'
    + '#topnav b{padding:6px 0}#topnav .burger{display:block;position:absolute;right:10px;top:8px;margin:0}'
    + '#topnav:not(.open) a,#topnav:not(.open) button:not(.burger){display:none}#topnav a{padding:11px 10px}#topnav button:not(.burger){margin:8px 0 0}'
    + 'input,select{font-size:16px!important}form input:not([type=checkbox]),form select,.bar input{width:100%}label{display:block}'
    + 'main table{display:block;overflow-x:auto;white-space:nowrap}.wrap table{min-width:0!important}.stats div{flex:1}.panel{min-width:100%!important}}';
  const burger = document.createElement('button');
  burger.type = 'button'; burger.className = 'burger'; burger.textContent = '☰ Menu';
  burger.onclick = () => nav.classList.toggle('open');
  nav.querySelector('b').after(burger);
  style.textContent += '@media (max-width:760px){.bar input[type=search]{flex:1 0 100%}}#topnav img,.logo{background:#fff;border-radius:8px;padding:4px;display:block;margin:0 auto 6px;width:110px}@media (max-width:760px){#topnav img{width:64px;margin:0}}';
  // Company logo (logo.png in the repository) on the menu and the sign-in card
  const logo = () => { const i = new Image(); i.src = 'logo.png'; i.alt = 'Pushpak Infra Steel'; i.onerror = () => i.remove(); return i; };
  nav.prepend(logo());
  const card = document.querySelector('#login .card');
  if (card) { const i = logo(); i.className = 'logo'; card.prepend(i); }
  // Show password
  setTimeout(() => document.querySelectorAll('input[type=password]').forEach(p => {
    const l = document.createElement('label'), c = document.createElement('input');
    c.type = 'checkbox'; c.style.width = 'auto';
    c.onchange = () => p.type = c.checked ? 'text' : 'password';
    l.style.cssText = 'display:block;font-weight:400;margin:6px 0';
    l.append(c, ' Show password'); p.after(l);
  }), 0);
  // Faint logo watermark behind the page content
  style.textContent += 'body::after{content:"";position:fixed;inset:0;background:url(logo.png) center/min(60vmin,460px) no-repeat;opacity:.06;pointer-events:none;z-index:4}body.side::after{left:188px}@media (max-width:760px){body.side::after{left:0}}';
  // Light blue menu (Excel "Blue, Accent 5, Lighter 80%") with a large logo
  style.textContent += '#topnav{background:#ddebf7;border-right:1px solid #bdd7ee}#topnav b,#topnav a{color:#14213d}#topnav small{color:#3f6491}#topnav a:hover{background:#c6ddf1}#topnav a.on{background:#14508c;color:#fff}'
    + '#topnav img{width:100%!important;box-sizing:border-box;flex:none;padding:6px}@media (max-width:760px){#topnav img{width:140px!important}}';
  style.textContent += 'body.side main{padding-left:28px!important;padding-right:28px!important}@media (max-width:760px){body.side main{padding-left:14px!important;padding-right:14px!important}#signout-top{top:14px!important;right:12px!important}#topnav .burger{top:150px!important}}';
  style.textContent += 'body,input,select,button,table,#topnav{font-family:Georgia,serif!important}'
    + 'th,td{padding:4px 10px!important}td button{padding:1px 8px!important;font-size:12px!important;margin:0!important}'
    + '#signout-top{background:#7b0f14!important;border-color:#7b0f14!important;color:#fff!important;font-family:Rockwell,Georgia,serif!important;font-weight:700!important}';
  style.textContent += '#topnav a{white-space:nowrap;font-size:13px}'
    + '#signout-top{background:#002060!important;border-color:#002060!important;color:#fff!important;font-size:16px!important}'
    + '@media (min-width:761px){input[type=search]{flex:0 1 360px!important;width:360px!important}}'
    + 'tr.filters th{padding:2px 6px!important}tr.filters input{width:100%!important;min-width:60px;font-size:12px!important;font-weight:400;padding:2px 6px!important}';
  // A filter box under every column heading, on every page
  const cellText = td => [...td.querySelectorAll('input,select')].map(x => x.tagName === 'SELECT' ? x.selectedOptions[0]?.text : x.value).join(' ') || td.textContent;
  setInterval(() => document.querySelectorAll('main table').forEach(t => {
    const head = t.tHead, body = t.tBodies[0];
    if (!head || !body || t.closest('#slip')) return;
    let row = head.querySelector('tr.filters');
    if (!row) {
      row = head.insertRow();
      row.className = 'filters';
      [...head.rows[0].cells].forEach(c => {
        const th = document.createElement('th'), i = document.createElement('input');
        i.type = 'text'; i.placeholder = 'Filter'; i.setAttribute('aria-label', 'Filter ' + c.textContent);
        th.append(i); row.append(th);
      });
    }
    const want = [...row.querySelectorAll('input')].map(i => i.value.trim().toLowerCase());
    [...body.rows].forEach(r => r.style.display = want.every((w, k) => !w || (r.cells[k] && cellText(r.cells[k]).toLowerCase().includes(w))) ? '' : 'none');
  }), 500);
  document.head.append(style);
  document.body.prepend(nav);
  tidy();

  // Show only the buttons this person's role allows. The database rules still protect the data.
  const link = u => nav.querySelector(`a[href="${u}"]`);
  const staffOnly = ['attendance.html', 'index.html', 'former.html', 'logins.html', 'cleanup.html'];
  staffOnly.forEach(u => link(u).style.display = 'none');
  const URL_ = 'https://gyeimlwyfcqtukkwbjtf.supabase.co', KEY = 'sb_publishable_PbDithTya9QsSs3Ze4By9g_3htpeTvL';
  const TOKEN = 'sb-gyeimlwyfcqtukkwbjtf-auth-token';
  const session = () => { try { return JSON.parse(localStorage.getItem(TOKEN)); } catch { return null; } };
  const out = document.createElement('button');
  out.textContent = 'Sign out';
  out.onclick = async () => {
    const s = session();
    try { await fetch(URL_ + '/auth/v1/logout?scope=local', { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + s.access_token } }); } catch {}
    localStorage.removeItem(TOKEN);
    location.replace('./');
  };
  // Sign out sits at the top right of every page
  out.id = 'signout-top';
  style.textContent += '#signout-top{position:fixed;top:8px;right:14px;z-index:20}body.side main{padding-top:46px!important}body.side header{padding-right:120px}'
    + '@media (max-width:760px){#signout-top{right:100px;top:10px}body.side main{padding-top:10px!important}body.side header{padding-right:12px}}';
  document.body.append(out);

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

  // Short instructions for Admin and HR on each page
  const HELP = {
    'resign.html': ['Enter working-from date, last working day and reason, then Submit.', 'You can Take back with a reason while it is submitted or on hold.', 'Manager, HR or MD: Accept, Hold or Reject.'],
    'dashboard.html': ['See your in and out times, hours and status. Change From and To for older days.', 'HR, MD and Admin: click a number under Company today to see those employees.'],
    'missed.html': ['Choose the type, date, times or expected arrival, reason and who it goes to (Manager or HR).', 'Click Send request. Check Status on this page.', 'Approver: open this page and click Approve or Reject. You cannot approve your own.'],
    'requisition.html': ['Managers: fill all sections and click Review and Submit. Replacement Details opens only for a replacement.', 'MD: open Details, then Approve, Hold or Reject. Hold and Reject need a reason.'],
    'password.html': ['Type a new password twice (at least 10 characters) and click Save.'],
    'payslips.html': ['First, once: save each person’s monthly CTC on the Salary page, and add holidays on the Leave page.', '1. Choose the salary month. December means 21 November to 20 December.', '2. Click Prepare / refresh drafts. Employees cannot see drafts.', '3. Check Unpaid days and the Check column. Type any incentive, bonus, reimbursement or advance.', '4. Click View to check a slip.', '5. After salary is paid, click Release all drafts. Released slips cannot be changed.'],
    'index.html': ['Add: click Add employee. The code must be the machine User ID.', 'Edit: click a row, change the details, then Save employee. Set Reports to here.', 'Many at once: Export CSV, correct it in Excel, then Import CSV.', 'When someone leaves, use Former Employees.'],
    'attendance.html': ['Pick a date to see in and out times. Search by name, ID or status.', 'Export CSV downloads what is shown. Times come from the machine and cannot be edited.'],
    'leave.html': ['Apply: choose From, To, Day and Type, write the reason and click Apply. Check Status below.', 'Decide: choose the leave type, write a reason for Hold or Reject, then click the button.', 'Add holidays in Holiday list. Fill missing gender and joining date at the bottom.'],
    'salary.html': ['Select the employee, enter monthly gross, check the figures, then Save structure.', 'To update, select the same employee, change and save again.'],
    'former.html': ['Select the employee, exit type and last working day, then Mark as exited. Their sign-in is blocked.', 'Edit corrects a record. Rejoined makes the person active again.', 'Never give a former employee’s ID to someone new.']
  };
  function help() {
    const main = document.querySelector('main');
    if (!HELP[here] || !main || document.getElementById('help')) return;
    const d = document.createElement('details');
    d.id = 'help';
    d.style.cssText = 'background:#fff;border:1px solid #dde3ec;border-left:4px solid #1a73c9;border-radius:8px;padding:8px 14px;margin-bottom:12px;max-width:760px';
    d.innerHTML = '<summary><b>How to use this page</b></summary><ul>' + HELP[here].map(t => `<li>${t}</li>`).join('') + '</ul>';
    main.prepend(d);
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
        const allow = { 'attendance.html': has('hr', 'md', 'admin'), 'index.html': has('hr', 'md', 'admin'), 'former.html': has('hr', 'md', 'admin'), 'logins.html': has('hr', 'admin'), 'cleanup.html': has('admin') };
        help();
        const c = await fetch(URL_ + '/rest/v1/rpc/can_recruit', { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + s.access_token, 'Content-Type': 'application/json' }, body: '{}' });
        link('requisition.html').style.display = has('hr', 'md') || (c.ok && await c.json()) ? '' : 'none';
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
