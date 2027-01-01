(async () => {
  const main = document.querySelector('main'), box = document.createElement('section');
  const { data } = await db.auth.getSession();
  if (!data.session) return;
  const roles = (await db.from('user_roles').select('role').eq('user_id', data.session.user.id)).data || [];
  const post = roles.some(x => ['hr', 'admin'].includes(x.role));
  const K = { Notice: ['📢', '#14508c', '#eef5fc'], Birthday: ['🎂', '#a3195b', '#fdeef5'], Festival: ['🪔', '#a85a00', '#fff4e3'],
    Congratulations: ['🏆', '#1e6b3a', '#ecf8f0'], Welcome: ['🤝', '#5b2a9d', '#f3eefc'] };
  const el = (tag, text, parent, css) => { const e = document.createElement(tag); e.textContent = text; if (css) e.style.cssText = css; parent?.append(e); return e; };
  const shrink = file => new Promise((ok, no) => { const i = new Image(); i.onerror = no; i.onload = () => {
    const s = Math.min(1, 900 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = i.width * s; c.height = i.height * s;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .75)); };
    i.src = URL.createObjectURL(file); });
  async function show() {
    const r = await db.from('announcements').select('*').order('created_at', { ascending: false }).limit(6);
    if (r.error) return;
    box.textContent = '';
    el('h2', 'Announcements', box);
    const grid = el('div', '', box, 'display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px');
    if (!r.data.length) el('p', 'No announcements.', grid);
    r.data.forEach(a => {
      const [icon, colour, soft] = K[a.category] || K.Notice;
      const card = el('article', '', grid, `background:${soft};border:1px solid ${colour}33;border-top:5px solid ${colour};border-radius:12px;overflow:hidden;padding:12px 14px`);
      el('div', `${icon} ${a.category} · ${new Date(a.created_at).toLocaleDateString('en-GB')}`, card, `color:${colour};font-size:12px;font-weight:700`);
      el('h3', a.title, card, 'margin:6px 0;font-size:17px');
      if (a.image?.startsWith('data:image/')) { const i = el('img', '', card, 'width:100%;max-height:260px;object-fit:contain;border-radius:8px'); i.src = a.image; i.alt = a.title; }
      el('p', a.body, card, 'white-space:pre-wrap;margin:6px 0');
      if (post) el('button', 'Remove', card).onclick = async () => { if (confirm('Remove this announcement?')) { await db.from('announcements').delete().eq('id', a.id); show(); } };
    });
    if (!post) return;
    const f = el('details', '', box, 'background:#fff;border:1px solid #dde3ec;border-radius:10px;padding:10px 14px;margin-top:12px;max-width:620px');
    el('summary', '➕ New announcement', f, 'font-weight:700;cursor:pointer');
    const wide = 'display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:8px';
    const cat = el('select', '', f, wide); Object.keys(K).forEach(k => cat.add(new Option(K[k][0] + ' ' + k, k)));
    const title = el('input', '', f, wide); title.placeholder = 'Title, e.g. Happy New Year!';
    const msg = el('textarea', '', f, wide); msg.rows = 5; msg.placeholder = 'Your greeting or message';
    const pic = el('input', '', f, wide); pic.type = 'file'; pic.accept = 'image/*';
    el('button', 'Post', f).onclick = async () => {
      if (!title.value.trim() || !msg.value.trim()) return alert('Enter a title and a message.');
      try {
        const x = await db.from('announcements').insert({ category: cat.value, title: title.value.trim(), body: msg.value.trim(), image: pic.files[0] ? await shrink(pic.files[0]) : null });
        if (x.error) alert(x.error.message); else show();
      } catch { alert('That image could not be read. Use a JPG or PNG.'); }
    };
  }
  main.prepend(box);
  show();
})();
