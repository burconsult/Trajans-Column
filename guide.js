// Both guides remain readable without JavaScript.
(() => {
  const chapters = [...document.querySelectorAll('nav a[href^="#"]')]
    .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(({ section }) => section);

  let current, pending = false;
  function markChapter() {
    pending = false;
    const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let next = chapters[0];
    for (const chapter of chapters) {
      if (!bottom && chapter.section.getBoundingClientRect().top > window.innerHeight / 3) break;
      next = chapter;
    }
    if (!next || next === current) return;
    current?.link.removeAttribute('aria-current');
    next.link.setAttribute('aria-current', 'location');
    current = next;
  }

  function schedule() {
    if (!pending) requestAnimationFrame(markChapter);
    pending = true;
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  addEventListener('load', schedule);
  markChapter();

  const catalogue = document.getElementById('catalogue');
  if (!catalogue) return;
  const lookup = catalogue.querySelector('.lookup');
  const input = lookup.querySelector('input');
  const result = lookup.querySelector('[role="status"]');
  const reset = lookup.querySelector('button');
  const items = [...catalogue.querySelectorAll('[data-plate]')];
  lookup.hidden = false;

  function filter() {
    const value = input.value.trim().toUpperCase();
    const arabic = /^\d+$/.test(value);
    let matches = 0;
    for (const item of items) {
      const matched = !value || (arabic ? +item.dataset.plate === +value : item.dataset.roman === value);
      item.hidden = !matched;
      if (matched) matches++;
    }
    result.textContent = !matches ? 'No matching plate. Try 57 or LVII.'
      : value ? 'One source record.' : 'Showing all ' + matches + ' records.';
  }
  input.addEventListener('input', filter);
  reset.addEventListener('click', () => {
    input.value = '';
    filter();
    input.focus();
  });
  filter();

  function revealIndex() {
    if (location.hash !== '#catalogue') return;
    catalogue.open = true;
    catalogue.scrollIntoView({ block: 'start' });
  }
  addEventListener('hashchange', revealIndex);
  // Reopen a collapsed catalogue even when its fragment is already in the URL.
  for (const link of document.querySelectorAll('a[href="#catalogue"]')) {
    link.addEventListener('click', () => { catalogue.open = true; });
  }
  revealIndex();
})();

// A timestamp may be opened in a new tab or reached by browser Back.
(() => {
  function revealNote() {
    if (!/^#film-\d+$/.test(location.hash)) return;
    const note = document.getElementById(location.hash.slice(1));
    const list = note?.closest('.filmNotes');
    if (!list) return;
    list.open = true;
    requestAnimationFrame(() => {
      note.focus({preventScroll:true});
      note.scrollIntoView({block:'start'});
    });
  }
  window.addEventListener('hashchange', revealNote);
  revealNote();
})();
