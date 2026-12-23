// Interaction only: mobile nav, project filters, enquiry form. Motion lives in motion.js.
(function () {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');

  function setNav(open) {
    nav.dataset.open = String(open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.querySelector('i').className = 'ph-light ' + (open ? 'ph-x' : 'ph-list');
  }
  toggle.addEventListener('click', () => setNav(nav.dataset.open !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('click', (e) => {
    if (nav.dataset.open === 'true' && !e.target.closest('#site-nav, #nav-toggle')) setNav(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.dataset.open === 'true') { setNav(false); toggle.focus(); }
  });

  // Project filter. Home dims non-matching cards (its bento stays put);
  // the projects page (#project-list) hides them.
  const buttons = [...document.querySelectorAll('[data-filter][aria-pressed]')];
  if (buttons.length) {
    const cards = [...document.querySelectorAll('.project')];
    const list = document.getElementById('project-list');
    const status = document.getElementById('filter-status');
    const apply = (type) => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === type)));
      cards.forEach((c) => {
        const off = type !== 'all' && c.dataset.category !== type;
        if (list) { c.hidden = off; return; }
        c.dataset.dim = String(off);
        c.toggleAttribute('inert', off);
      });
      if (list) {
        list.dataset.filter = type;
        status.textContent = cards.filter((c) => !c.hidden).length + ' projects shown';
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      }
    };
    buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter)));
    // projects.html?type=residential preselects a filter.
    const wanted = new URLSearchParams(location.search).get('type');
    if (list && buttons.some((b) => b.dataset.filter === wanted)) apply(wanted);
  }

  // Pickers: a styled listbox in front of a native select. Focus stays on the
  // button; aria-activedescendant points at the highlighted option.
  document.querySelectorAll('[data-picker]').forEach((root) => {
    const select = root.querySelector('select');
    const label = root.querySelector('label');
    const make = (tag, className, props) => Object.assign(document.createElement(tag), { className }, props);
    const icon = (name) => { const i = make('i', 'ph-light ph-' + name); i.setAttribute('aria-hidden', 'true'); return i; };
    const wrap = (className, child) => { const s = make('span', className); s.append(child); return s; };

    label.id = select.id + '-label';
    const button = make('button', 'picker-button', { type: 'button', id: select.id + '-button' });
    const list = make('div', 'picker-list', { id: select.id + '-list' });
    const text = make('span', 'min-w-0');
    const caption = make('span', 'picker-label', { textContent: label.textContent });
    const value = make('span', 'picker-value');
    caption.setAttribute('aria-hidden', 'true');
    const caret = icon('caret-down');
    caret.classList.add('picker-caret');
    text.append(caption, value);
    button.append(wrap('picker-icon', icon(root.dataset.icon)), text, caret);
    for (const [k, v] of Object.entries({ role: 'combobox', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'aria-controls': list.id, 'aria-labelledby': label.id })) button.setAttribute(k, v);
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-labelledby', label.id);

    const options = [...select.options].map((o, i) => {
      const el = make('div', 'picker-option', { id: `${list.id}-${i}` });
      el.setAttribute('role', 'option');
      el.append(wrap('', icon(o.dataset.icon)), make('span', '', { textContent: o.text }), icon('check'));
      el.addEventListener('pointermove', () => { if (active !== i) highlight(i); });
      el.addEventListener('click', () => { choose(i); setOpen(false); });
      return el;
    });
    list.append(...options);

    let active = 0;
    let typed = '';
    let typedAt = 0;
    const isOpen = () => list.dataset.open === 'true';
    const highlight = (i) => {
      active = Math.max(0, Math.min(options.length - 1, i));
      options.forEach((o, n) => { o.dataset.active = String(n === active); });
      button.setAttribute('aria-activedescendant', options[active].id);
    };
    const sync = () => {
      value.textContent = select.options[select.selectedIndex].text;
      options.forEach((o, n) => o.setAttribute('aria-selected', String(n === select.selectedIndex)));
    };
    const choose = (i) => { select.selectedIndex = i; sync(); };
    const setOpen = (open) => {
      list.dataset.open = String(open);
      button.setAttribute('aria-expanded', String(open));
      if (!open) { button.removeAttribute('aria-activedescendant'); return; }
      highlight(select.selectedIndex);
      const top = list.getBoundingClientRect().top;
      if (top < 12) window.scrollBy({ top: top - 24 });
    };

    button.addEventListener('click', () => setOpen(!isOpen()));
    button.addEventListener('blur', () => setOpen(false));
    list.addEventListener('mousedown', (e) => e.preventDefault()); // keep focus on the button
    button.addEventListener('keydown', (e) => {
      const { key } = e;
      if (key.length === 1 && key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        typed = (e.timeStamp - typedAt < 600 ? typed : '') + key.toLowerCase();
        typedAt = e.timeStamp;
        const hit = [...select.options].findIndex((o) => o.text.toLowerCase().startsWith(typed));
        if (!isOpen()) setOpen(true);
        if (hit >= 0) highlight(hit);
        return;
      }
      if (!isOpen()) {
        if (key === 'ArrowDown' || key === 'ArrowUp') { e.preventDefault(); setOpen(true); }
        return;
      }
      const moves = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: options.length - 1 };
      if (key in moves) { e.preventDefault(); highlight(moves[key]); }
      else if (key === 'Enter' || key === ' ') { e.preventDefault(); choose(active); setOpen(false); }
      else if (key === 'Tab') { choose(active); setOpen(false); }
      else if (key === 'Escape') { e.preventDefault(); setOpen(false); }
    });

    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    label.htmlFor = button.id;
    root.append(button, list);
    root.dataset.ready = '';
    sync();
    window.addEventListener('pageshow', sync); // the browser may restore the form on Back
  });

  const form = document.getElementById('enquiry');
  if (!form) return;

  // The home enquiry bar links here with ?type=…&space=…&start=…
  new URLSearchParams(location.search).forEach((value, name) => {
    const field = form.elements[name];
    if (field instanceof HTMLSelectElement && [...field.options].some((o) => o.value === value)) field.value = value;
  });

  const status = document.getElementById('form-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      status.textContent = 'Please fill in your name and an email or phone number.';
      form.reportValidity();
      return;
    }
    // TODO before launch: send the form. Nothing leaves the browser yet.
    status.textContent = 'Thank you. We will be in touch to arrange your consultation.';
    form.reset();
  });
})();
