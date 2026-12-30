(async () => {
  const main = document.querySelector('main'), box = document.createElement('section');
  const { data } = await db.auth.getSession();
  if (!data.session) return;
  const roles = (await db.from('user_roles').select('role').eq('user_id', data.session.user.id)).data || [];
  const post = roles.some(x => ['hr', 'admin'].includes(x.role));
  async function show() {
    const r = await db.from('announcements').select('*').order('created_at', { ascending: false }).limit(5);
    if (r.error) return;
    box.textContent = '';
    const add = (tag, text, parent = box) => { const el = document.createElement(tag); el.textContent = text; parent.append(el); return el; };
    add('h2', '📢 Announcements');
    if (!r.data.length) add('p', 'No announcements.');
    r.data.forEach(a => {
      const d = add('div', '');
      d.style.cssText = 'background:#fff;border:1px solid #dde3ec;border-left:4px solid #14508c;border-radius:8px;padding:6px 14px;margin:6px 0;white-space:pre-wrap';
      add('b', a.title + ' (' + new Date(a.created_at).toLocaleDateString('en-GB') + ')', d);
      add('div', a.body, d);
      if (post) add('button', 'Remove', d).onclick = async () => { if (confirm('Remove this announcement?')) { await db.from('announcements').delete().eq('id', a.id); show(); } };
    });
    if (post) {
      const t = add('input', ''), b = add('input', ''), go = add('button', 'Post');
      t.placeholder = 'Title'; b.placeholder = 'Message'; b.style.width = 'min(420px,100%)';
      go.onclick = async () => {
        if (!t.value.trim() || !b.value.trim()) return;
        const x = await db.from('announcements').insert({ title: t.value.trim(), body: b.value.trim() });
        if (x.error) alert(x.error.message); else show();
      };
    }
  }
  main.prepend(box);
  show();
})();
