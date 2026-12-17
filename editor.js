/* Editor: edits a draft of people.json in localStorage and exports it. */
(() => {
  const { h, slugify, LINK_TYPES, DRAFT_KEY } = DT;
  const $ = (s) => document.querySelector(s);

  const listEl = $('#people-list');
  const formEl = $('#person-form');
  const previewEl = $('#preview');

  let state = { people: [] };
  let published = '';
  let sel = 0;

  const cur = () => state.people[sel];

  function blankPerson() {
    return {
      slug: '', name: '', role: '', org: 'Dhruva Tech', photo: '', location: '', bio: '',
      contact: { phone: '', email: '', whatsapp: '' },
      links: [{ type: 'linkedin', label: 'LinkedIn', url: '' }],
    };
  }

  function normalise(p) {
    const b = blankPerson();
    return { ...b, ...p, contact: { ...b.contact, ...(p.contact || {}) }, links: Array.isArray(p.links) ? p.links : [] };
  }

  /* What gets published: trimmed, no empty fields or links. */
  function cleaned() {
    return {
      people: state.people.map((p) => {
        const out = { slug: slugify(p.slug || p.name), name: (p.name || '').trim() };
        for (const k of ['role', 'org', 'photo', 'location', 'bio']) if (p[k] && p[k].trim()) out[k] = p[k].trim();
        const c = {};
        for (const [k, v] of Object.entries(p.contact || {})) if (v && v.trim()) c[k] = v.trim();
        if (Object.keys(c).length) out.contact = c;
        out.links = (p.links || [])
          .filter((l) => l.url && l.url.trim())
          .map((l) => ({ type: l.type, label: (l.label || '').trim() || LINK_TYPES[l.type], url: l.url.trim() }));
        return out;
      }),
    };
  }

  function problems() {
    const out = [];
    const seen = new Map();
    state.people.forEach((p, i) => {
      const who = (p.name || '').trim() || `Person ${i + 1}`;
      if (!(p.name || '').trim()) out.push(`${who}: name is empty.`);
      const s = slugify(p.slug || p.name);
      if (!s) out.push(`${who}: page address is empty.`);
      else if (seen.has(s)) out.push(`${who} and ${seen.get(s)} have the same page address "${s}".`);
      else seen.set(s, who);
      (p.links || []).forEach((l) => {
        if ((l.url || '').trim() && !DT.safeUrl(l.url)) out.push(`${who}: "${l.url}" is not a valid link.`);
      });
    });
    return out;
  }

  /* ---------- persistence ---------- */
  function save() {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    $('#dirty').hidden = JSON.stringify(cleaned()) === published;
  }

  async function init() {
    let pub = { people: [] };
    try {
      pub = await DT.loadPublished();
    } catch (e) {
      toast('Could not load people.json. Starting empty.');
    }
    published = JSON.stringify(cleanedFrom(pub));

    let draft = null;
    try { draft = JSON.parse(localStorage.getItem(DRAFT_KEY)); } catch {}
    const src = draft && Array.isArray(draft.people) ? draft : pub;
    state = { people: (src.people || []).map(normalise) };
    if (!state.people.length) state.people.push(blankPerson());
    renderAll();
    save();
  }

  function cleanedFrom(data) {
    const keep = state;
    state = { people: (data.people || []).map(normalise) };
    const c = cleaned();
    state = keep;
    return c;
  }

  /* ---------- rendering ---------- */
  function renderAll() {
    renderList();
    renderForm();
    renderPreview();
  }

  function renderList() {
    listEl.replaceChildren(
      ...state.people.map((p, i) =>
        h(
          'li',
          {},
          h(
            'button',
            { type: 'button', class: 'ed-person' + (i === sel ? ' is-active' : ''), 'aria-current': i === sel ? 'true' : null, onclick: () => select(i) },
            h('span', { class: 'ed-person-name' }, p.name || 'New person'),
            h('span', { class: 'ed-person-role' }, p.role || '—')
          )
        )
      )
    );
  }

  function renderPreview() {
    const p = cur();
    previewEl.replaceChildren(p ? DT.renderProfile(cleaned().people[sel]) : '');
  }

  function field(label, path, opts = {}) {
    const id = 'f-' + path.replace('.', '-');
    const value = path.split('.').reduce((o, k) => (o ? o[k] : ''), cur()) || '';
    const attrs = { id, 'data-field': path, placeholder: opts.placeholder || '', type: opts.type || 'text', inputmode: opts.inputmode, maxlength: opts.max };
    const input = opts.textarea ? h('textarea', { ...attrs, rows: 3 }, value) : h('input', { ...attrs, value });
    return h(
      'div',
      { class: 'field' + (opts.wide ? ' field--wide' : '') },
      h('label', { for: id }, label),
      input,
      opts.hint && h('p', { class: 'hint', id: id + '-hint' }, opts.hint)
    );
  }

  function renderForm() {
    const p = cur();
    if (!p) return formEl.replaceChildren();
    formEl.replaceChildren(
      h('h2', { class: 'ed-h' }, 'Details'),
      h(
        'div',
        { class: 'fields' },
        field('Full name', 'name', { placeholder: 'e.g. Sita Sharma' }),
        field('Page address', 'slug', { placeholder: 'sita', hint: ' ' }),
        field('Role / title', 'role', { placeholder: 'e.g. Robotics Instructor' }),
        field('Organisation', 'org'),
        field('Photo URL', 'photo', { placeholder: 'https://… or images/sita.jpg', wide: true, hint: 'Leave empty to show initials.' }),
        field('Location', 'location', { placeholder: 'Pokhara, Nepal' }),
        field('Short bio', 'bio', { textarea: true, wide: true, max: 180, placeholder: 'One or two lines. Optional.' })
      ),
      h('h2', { class: 'ed-h' }, 'Contact'),
      h(
        'div',
        { class: 'fields' },
        field('Phone', 'contact.phone', { type: 'tel', placeholder: '+977 98XXXXXXXX' }),
        field('Email', 'contact.email', { type: 'email', placeholder: 'name@example.com' }),
        field('WhatsApp number', 'contact.whatsapp', { type: 'tel', placeholder: '+977 98XXXXXXXX', hint: 'With country code.' })
      ),
      h('h2', { class: 'ed-h' }, 'Links'),
      h('p', { class: 'hint' }, 'Add website, Facebook, Instagram or other profile URLs here. Email and WhatsApp number are in Contact above.'),
      h('ul', { id: 'links-list', class: 'link-rows' }),
      h('button', { type: 'button', class: 'btn btn-add', onclick: addLink }, '+ Add link'),
      h('hr', { class: 'ed-sep' }),
      h('button', { type: 'button', class: 'btn btn-danger', onclick: removePerson }, 'Remove this person')
    );
    renderLinks();
    updateSlugHint();
  }

  function renderLinks() {
    const p = cur();
    const ul = $('#links-list');
    const n = p.links.length;
    ul.replaceChildren(
      ...p.links.map((l, i) =>
        h(
          'li',
          { class: 'link-row', 'data-link': i },
          h(
            'select',
            { 'data-link-field': 'type', 'aria-label': 'Link type' },
            Object.entries(LINK_TYPES).map(([v, t]) => h('option', { value: v, selected: v === l.type }, t))
          ),
          h('input', { 'data-link-field': 'label', value: l.label || '', placeholder: 'Button text', 'aria-label': 'Button text' }),
          h('input', { 'data-link-field': 'url', value: l.url || '', placeholder: 'https://…', 'aria-label': 'Link address', class: 'link-url', inputmode: 'url' }),
          h(
            'span',
            { class: 'row-tools' },
            h('button', { type: 'button', class: 'icon-btn', title: 'Move up', 'aria-label': 'Move up', disabled: i === 0, onclick: () => moveLink(i, -1) }, '↑'),
            h('button', { type: 'button', class: 'icon-btn', title: 'Move down', 'aria-label': 'Move down', disabled: i === n - 1, onclick: () => moveLink(i, 1) }, '↓'),
            h('button', { type: 'button', class: 'icon-btn icon-btn--danger', title: 'Remove link', 'aria-label': 'Remove link', onclick: () => removeLink(i) }, '×')
          )
        )
      )
    );
    if (!n) ul.append(h('li', { class: 'hint' }, 'No links yet.'));
  }

  function updateSlugHint() {
    const hint = $('#f-slug-hint');
    const input = $('#f-slug');
    if (!hint) return;
    const s = slugify(cur().slug || cur().name);
    const clash = state.people.some((p, i) => i !== sel && slugify(p.slug || p.name) === s);
    hint.textContent = clash ? `Another person already uses “${s}”.` : 'Link: ' + DT.profileUrl(s);
    hint.classList.toggle('hint--error', clash);
    input.setAttribute('aria-invalid', clash ? 'true' : 'false');
  }

  /* ---------- actions ---------- */
  function changed() {
    save();
    renderPreview();
  }

  function select(i) {
    sel = i;
    renderAll();
  }

  function addPerson() {
    state.people.push(blankPerson());
    sel = state.people.length - 1;
    renderAll();
    save();
    $('#f-name').focus();
  }

  function removePerson() {
    const p = cur();
    if (!confirm(`Remove ${p.name || 'this person'} from the draft?`)) return;
    state.people.splice(sel, 1);
    if (!state.people.length) state.people.push(blankPerson());
    sel = Math.max(0, sel - 1);
    renderAll();
    save();
  }

  function addLink() {
    cur().links.push({ type: 'website', label: '', url: '' });
    renderLinks();
    changed();
    const urls = document.querySelectorAll('.link-url');
    urls[urls.length - 1].focus();
  }

  function moveLink(i, d) {
    const L = cur().links;
    [L[i], L[i + d]] = [L[i + d], L[i]];
    renderLinks();
    changed();
  }

  function removeLink(i) {
    cur().links.splice(i, 1);
    renderLinks();
    changed();
  }

  formEl.addEventListener('submit', (e) => e.preventDefault());

  formEl.addEventListener('input', (e) => {
    const t = e.target;
    const p = cur();
    if (t.dataset.field) {
      const f = t.dataset.field;
      if (f === 'name') {
        const auto = !p.slug || p.slug === slugify(p.name);
        p.name = t.value;
        if (auto) {
          p.slug = slugify(t.value);
          $('#f-slug').value = p.slug;
        }
        renderList();
      } else if (f === 'slug') {
        p.slug = t.value.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
        if (p.slug !== t.value) t.value = p.slug;
      } else if (f.startsWith('contact.')) {
        p.contact[f.slice(8)] = t.value;
      } else {
        p[f] = t.value;
        if (f === 'role') renderList();
      }
      if (f === 'name' || f === 'slug') updateSlugHint();
    } else if (t.dataset.linkField) {
      const i = +t.closest('[data-link]').dataset.link;
      const link = p.links[i];
      if (t.dataset.linkField === 'type') {
        const labelInput = t.parentElement.querySelector('[data-link-field=label]');
        if (!link.label || link.label === LINK_TYPES[link.type]) {
          link.label = t.value === 'link' ? '' : LINK_TYPES[t.value];
          labelInput.value = link.label;
        }
      }
      link[t.dataset.linkField] = t.value;
    }
    changed();
  });

  formEl.addEventListener('change', (e) => {
    if (e.target.dataset.field === 'slug') {
      cur().slug = slugify(e.target.value);
      e.target.value = cur().slug;
      updateSlugHint();
      changed();
    }
  });

  function exportJson() {
    const errs = problems();
    if (errs.length) {
      alert('Fix these first:\n\n• ' + errs.join('\n• '));
      return null;
    }
    return JSON.stringify(cleaned(), null, 2) + '\n';
  }

  $('#btn-add').addEventListener('click', addPerson);

  $('#btn-download').addEventListener('click', () => {
    const json = exportJson();
    if (!json) return;
    const a = h('a', { href: URL.createObjectURL(new Blob([json], { type: 'application/json' })), download: 'people.json' });
    document.body.append(a);
    a.click();
    a.remove();
    toast('Downloaded people.json. Replace the file in the site folder to publish.');
  });

  $('#btn-copy').addEventListener('click', async () => {
    const json = exportJson();
    if (!json) return;
    try {
      await navigator.clipboard.writeText(json);
      toast('JSON copied.');
    } catch {
      toast('Copy failed. Use Download instead.');
    }
  });

  $('#btn-open').addEventListener('click', () => {
    save();
    const s = slugify(cur().slug || cur().name);
    window.open('./?draft=1' + (s ? '&p=' + encodeURIComponent(s) : ''), '_blank', 'noopener');
  });

  $('#btn-discard').addEventListener('click', async () => {
    if (!confirm('Throw away your draft and go back to the published people.json?')) return;
    localStorage.removeItem(DRAFT_KEY);
    sel = 0;
    await init();
    toast('Draft discarded.');
  });

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 3200);
  }

  $('#brand').append(DT.wordmark());
  $('#preview-footer').append(DT.footer());
  init();
})();
