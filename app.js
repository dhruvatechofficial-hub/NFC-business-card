/* Dhruva Tech contact cards: shared rendering used by index.html and editor.html */
const DT = (() => {
  const DRAFT_KEY = 'dt-links-draft';

  const STAR_PATHS =
    '<path fill="var(--star)" d="M48.3 48.15L40.95 31.66L57.68 4L61.71 36.07Z"/>' +
    '<path fill="currentColor" d="M52.56 56.48L63.17 41.87L95.48 42.53L69.73 62.06Z"/>' +
    '<path fill="currentColor" d="M51.58 59.49L68.75 65.06L78.11 96L51.58 77.54Z"/>' +
    '<path fill="currentColor" d="M48.42 59.49L48.42 77.54L21.89 96L31.25 65.06Z"/>' +
    '<path fill="currentColor" d="M47.44 56.48L30.27 62.06L4.52 42.53L36.83 41.87Z"/>';

  // f: filled icon, otherwise stroked
  const ICONS = {
    linkedin: { f: 1, d: '<path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>' },
    github: { f: 1, d: '<path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"/>' },
    x: { f: 1, d: '<path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3zm-1.08 16.18h1.7L7.4 4.73H5.58l11.1 14.45z"/>' },
    instagram: { d: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>' },
    facebook: { d: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>' },
    youtube: { d: '<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><path d="m9.75 15.02 5.75-3.27-5.75-3.27v6.54z"/>' },
    website: { d: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>' },
    link: { d: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>' },
    email: { d: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>' },
    phone: { d: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>' },
    whatsapp: { d: '<path d="M3 21l1.65-4.6A8.5 8.5 0 1 1 7.8 19.6L3 21z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-1.9-.9-.8.8c-1.1-.5-2-1.4-2.5-2.5l.8-.8-.9-1.9L9 9.5z"/>' },
    location: { d: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>' },
    arrow: { d: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>' },
    chevron: { d: '<path d="m9 18 6-6-6-6"/>' },
    userplus: { d: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>' },
    share: { d: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>' },
    check: { d: '<path d="M20 6 9 17l-5-5"/>' },
    dhruva: { vb: '0 0 100 100', f: 1, d: STAR_PATHS },
  };

  const LINK_TYPES = {
    website: 'Website',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    instagram: 'Instagram',
    facebook: 'Facebook',
    x: 'X (Twitter)',
    youtube: 'YouTube',
    dhruva: 'Dhruva Tech',
    link: 'Other link',
  };

  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat(Infinity)) {
      if (c == null || c === false || c === '') continue;
      el.append(c.nodeType ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  function icon(name, cls = 'ic') {
    const i = ICONS[name] || ICONS.link;
    const paint = i.f
      ? 'fill="currentColor"'
      : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
    const span = h('span', { class: cls, 'aria-hidden': 'true' });
    span.innerHTML = `<svg viewBox="${i.vb || '0 0 24 24'}" ${paint}>${i.d}</svg>`;
    return span;
  }

  /* Only let through web, mail and phone links. Bare domains get https://. */
  function safeUrl(raw) {
    let u = String(raw || '').trim();
    if (!u) return null;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) u = 'https://' + u.replace(/^\/+/, '');
    try {
      const url = new URL(u);
      return ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol) ? url.href : null;
    } catch {
      return null;
    }
  }

  /* Photos may be relative paths (images/x.jpg) or http(s) URLs. */
  function photoUrl(raw) {
    const u = String(raw || '').trim();
    if (!u) return null;
    if (/^https?:\/\//i.test(u) || /^data:image\//i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return null;
    return u;
  }

  const isWeb = (href) => /^https?:/i.test(href);
  const ext = (href) => (isWeb(href) ? { target: '_blank', rel: 'noopener' } : {});

  function slugify(s) {
    return String(s || '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function profileUrl(slug) {
    const base = location.origin && location.origin !== 'null' ? location.href : 'https://example.com/';
    return new URL('./?p=' + encodeURIComponent(slug || ''), base).href;
  }

  function avatar(p, cls) {
    const initials = (p.name || '?')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');
    const wrap = h('div', { class: cls }, h('span', { class: 'initials', 'aria-hidden': 'true' }, initials || '?'));
    const src = photoUrl(p.photo);
    if (src) {
      const img = h('img', { src, alt: '', decoding: 'async' });
      img.addEventListener('error', () => img.remove());
      wrap.append(img);
    }
    return wrap;
  }

  function quickContacts(c = {}) {
    const out = [];
    if (c.phone) out.push(['phone', 'Call ' + c.phone, 'tel:' + c.phone.replace(/[^\d+]/g, '')]);
    if (c.email) out.push(['email', 'Email ' + c.email, 'mailto:' + c.email.trim()]);
    if (c.whatsapp) out.push(['whatsapp', 'WhatsApp', 'https://wa.me/' + c.whatsapp.replace(/\D/g, '')]);
    return out;
  }

  function renderProfile(p) {
    const quick = quickContacts(p.contact);
    const links = (p.links || [])
      .map((l) => ({ ...l, href: safeUrl(l.url) }))
      .filter((l) => l.href);
    const subtitle = [p.role, p.org].filter(Boolean).join(' · ');

    const shareBtn = h('button', { class: 'btn', type: 'button' }, icon('share'), h('span', {}, 'Share'));
    shareBtn.addEventListener('click', () => share(p, shareBtn));

    return h(
      'article',
      { class: 'profile' },
      avatar(p, 'avatar avatar--lg'),
      h('h1', { class: 'name' }, p.name || 'Unnamed'),
      subtitle && h('p', { class: 'role' }, subtitle),
      p.location && h('p', { class: 'location' }, icon('location'), p.location),
      p.bio && h('p', { class: 'bio' }, p.bio),
      quick.length > 0 &&
        h(
          'div',
          { class: 'quick' },
          quick.map(([i, label, href]) =>
            h('a', { class: 'quick-btn', href, 'aria-label': label, title: label, ...ext(href) }, icon(i))
          )
        ),
      links.length > 0 &&
        h(
          'ul',
          { class: 'links' },
          links.map((l, i) =>
            h(
              'li',
              { style: `--i:${i}` },
              h(
                'a',
                { class: 'link-btn', href: l.href, ...ext(l.href) },
                icon(l.type, 'ic ic-type'),
                h('span', { class: 'link-label' }, l.label || LINK_TYPES[l.type] || l.url),
                icon('arrow', 'ic ic-end')
              )
            )
          )
        ),
      h(
        'div',
        { class: 'actions' },
        h(
          'button',
          { class: 'btn btn-primary', type: 'button', onclick: () => downloadVCard(p) },
          icon('userplus'),
          h('span', {}, 'Save contact')
        ),
        shareBtn
      )
    );
  }

  function renderDirectory(people, query = '') {
    return h(
      'section',
      { class: 'directory' },
      h(
        'header',
        { class: 'dir-head' },
        h('h1', { class: 'dir-title' }, 'Contacts'),
        h('p', { class: 'dir-sub' }, 'Select a person to see their website, social profiles and contact details.')
      ),
      people.length
        ? h(
            'ul',
            { class: 'people' },
            people.map((p, i) =>
              h(
                'li',
                { style: `--i:${i}` },
                h(
                  'a',
                  { class: 'person-row', href: '?p=' + encodeURIComponent(p.slug) + query },
                  avatar(p, 'avatar avatar--sm'),
                  h(
                    'span',
                    { class: 'person-meta' },
                    h('span', { class: 'person-name' }, p.name),
                    p.role && h('span', { class: 'person-role' }, p.role)
                  ),
                  icon('chevron', 'ic ic-end')
                )
              )
            )
          )
        : h('p', { class: 'empty' }, 'No contacts yet. Add people in the editor.')
    );
  }

  function message(title, body, linkText, href) {
    return h(
      'section',
      { class: 'message' },
      h('h1', { class: 'dir-title' }, title),
      h('p', { class: 'dir-sub' }, body),
      linkText && h('a', { class: 'btn btn-primary', href }, linkText)
    );
  }

  function wordmark() {
    const w = h('span', { class: 'wordmark' });
    w.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${STAR_PATHS}</svg><span class="wm-text">Dhruva<span class="wm-tech"> Tech</span></span>`;
    return w;
  }

  function footer() {
    return h(
      'footer',
      { class: 'site-footer' },
      h(
        'a',
        { class: 'made-by', href: 'https://www.dhruvatech.com.np/', target: '_blank', rel: 'noopener' },
        h('span', {}, 'Made by'),
        wordmark()
      )
    );
  }

  async function share(p, btn) {
    const url = profileUrl(p.slug);
    const label = btn.querySelector('span:last-child');
    try {
      if (navigator.share) {
        await navigator.share({ title: p.name, text: `${p.name}, ${p.role || 'contact'}`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      label.textContent = 'Link copied';
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      label.textContent = 'Copy failed';
    }
    setTimeout(() => (label.textContent = 'Share'), 2000);
  }

  function vEsc(s) {
    return String(s).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
  }

  function downloadVCard(p) {
    const parts = (p.name || '').trim().split(/\s+/);
    const last = parts.length > 1 ? parts.pop() : '';
    const first = parts.join(' ');
    const c = p.contact || {};
    const lines = ['BEGIN:VCARD', 'VERSION:3.0', `N:${vEsc(last)};${vEsc(first)};;;`, `FN:${vEsc(p.name || '')}`];
    if (p.org) lines.push('ORG:' + vEsc(p.org));
    if (p.role) lines.push('TITLE:' + vEsc(p.role));
    if (c.phone) lines.push('TEL;TYPE=CELL:' + c.phone.replace(/[^\d+]/g, ''));
    if (c.email) lines.push('EMAIL;TYPE=INTERNET:' + c.email.trim());
    for (const l of p.links || []) {
      const u = safeUrl(l.url);
      if (u && isWeb(u)) lines.push('URL:' + u);
    }
    if (p.location) lines.push('ADR;TYPE=WORK:;;;' + vEsc(p.location) + ';;;');
    if (p.bio) lines.push('NOTE:' + vEsc(p.bio));
    lines.push('END:VCARD');
    const blob = new Blob([lines.join('\r\n')], { type: 'text/vcard' });
    const a = h('a', { href: URL.createObjectURL(blob), download: (p.slug || 'contact') + '.vcf' });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  async function loadPublished() {
    const r = await fetch('people.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error('Could not load people.json (' + r.status + ')');
    return r.json();
  }

  async function loadPeople() {
    if (new URLSearchParams(location.search).has('draft')) {
      try {
        const d = JSON.parse(localStorage.getItem(DRAFT_KEY));
        if (d && Array.isArray(d.people)) return { data: d, draft: true };
      } catch {}
    }
    return { data: await loadPublished(), draft: false };
  }

  return {
    DRAFT_KEY, LINK_TYPES, h, icon, safeUrl, slugify, profileUrl,
    renderProfile, renderDirectory, message, footer, wordmark, loadPeople, loadPublished,
  };
})();
