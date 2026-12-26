// Search and categories for RFCish Notes.
//
// Search: the table of notes is filtered when the reader presses Enter.
// Nothing is searched or redrawn while typing or erasing, not even when the
// field becomes empty: Enter on an empty field, Escape or the clear button
// end the search.
//
// Categories: the page only holds the notes of the categories checked by
// default. Checking another one adds its notes, built from the search index;
// the search only looks in the checked categories, and says how many notes
// match in the others. The boxes checked are kept in the address
// (?cat=windows-events,other), so a link or the Back button shows the same
// notes; the address has no "cat" when the default boxes are checked.
//
// While the default boxes are checked and no search is active, the table
// rendered by Hugo is shown as it is. Otherwise it is put aside with
// content-visibility: hidden, which keeps its layout, so it comes back at no
// cost, and the notes are shown in a second table.
//
// The field and boxes are shown at once by a one-line script in <head>; the
// index is fetched here, and anything asked before it arrives is honoured as
// soon as it does. Readers without JavaScript see the default table and
// links to the category pages.
//
// Matching is literal: every word typed must appear in the title, a tag or
// (if enabled) the description, ignoring case and accents. Notes whose title
// matches come first. Fuzzy matching is only a fallback, used when nothing
// matches literally, to forgive a typo.
import Fuse from './vendor/fuse.basic.min.mjs';

const input = document.getElementById('search');
const body = document.getElementById('index-body');
const status = document.getElementById('search-status');
const fieldset = document.getElementById('categories');
// The whole table (frame and header) is put aside
const table = body && body.closest('.table-wrap');

if (input && body && table) {
  const withDescription = input.dataset.description === 'true';

  // ---------- Second table, for results and other categories ----------
  const results = table.cloneNode(false);
  const resultsTable = table.querySelector('table').cloneNode(false);
  const head = table.querySelector('thead');
  if (head) resultsTable.appendChild(head.cloneNode(true));
  const resultsBody = document.createElement('tbody');
  resultsTable.appendChild(resultsBody);
  results.appendChild(resultsTable);
  results.classList.add('search-results');
  results.hidden = true;
  table.after(results);

  // Rows rendered by Hugo, reused (cloned) when they are shown again
  const rowByUrl = new Map();
  for (const tr of body.children) {
    const a = tr.querySelector('a');
    if (a) rowByUrl.set(a.getAttribute('href'), tr);
  }

  const el = (tag, cls) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    return node;
  };
  // Same markup as table-list.html, with text only (no HTML from the index)
  const buildRow = (d) => {
    const tr = el('tr');
    const title = el('td');
    const a = el('a');
    a.setAttribute('href', d.permalink);
    a.textContent = d.title;
    a.setAttribute('title', d.title);
    title.appendChild(a);
    const second = el('td');
    if (withDescription) {
      const desc = el('span', 'desc');
      desc.textContent = d.description || '';
      second.appendChild(desc);
    } else if (d.tags && d.tags.length) {
      const ul = el('ul', 'tags');
      for (const t of d.tags) {
        const li = el('li');
        const link = el('a');
        link.setAttribute('href', t.permalink);
        link.textContent = '#' + t.title;
        li.appendChild(link);
        ul.appendChild(li);
      }
      second.appendChild(ul);
    }
    tr.append(title, second);
    return tr;
  };
  const rows = new Map();   // url -> row for the second table, made on first use
  const rowOf = (e) => {
    if (!rows.has(e.url)) {
      const tr = rowByUrl.get(e.url);
      rows.set(e.url, tr ? tr.cloneNode(true) : buildRow(e.data));
    }
    return rows.get(e.url);
  };

  // ---------- Categories ----------
  const boxes = fieldset ? [...fieldset.querySelectorAll('input[type="checkbox"]:not(.all)')] : [];
  // "All": checks or clears every box; "[-]" (indeterminate) when only some are
  const allBox = fieldset && fieldset.querySelector('input.all');
  const syncAll = () => {
    if (!allBox) return;
    const n = boxes.filter((b) => b.checked).length;
    allBox.checked = n === boxes.length;
    allBox.indeterminate = n > 0 && n < boxes.length;
  };
  const defaults = new Set(((fieldset && fieldset.dataset.default) || '').split(' ').filter(Boolean));
  const checkedSet = () => new Set(boxes.filter((b) => b.checked).map((b) => b.value));
  const sameAsDefault = (set) => set.size === defaults.size && [...set].every((k) => defaults.has(k));
  // The line of the folded box: "Shell, Other (2/15)", as categories-summary.html
  const summary = document.getElementById('categories-summary');
  const updateSummary = () => {
    if (!summary) return;
    const on = boxes.filter((b) => b.checked);
    let names;
    if (on.length === boxes.length) names = summary.dataset.all;
    else if (on.length === 0) names = summary.dataset.none;
    else names = on.slice(0, 3).map((b) => b.dataset.name).join(', ') + (on.length > 3 ? '…' : '');
    summary.textContent = `${names} (${on.length}/${boxes.length})`;
  };
  const nameOf = (key) => {
    const box = boxes.find((b) => b.value === key);
    return box ? box.dataset.name : key;
  };

  // Boxes from the address: ?cat=a,b (?cat= alone: none)
  const params = new URLSearchParams(location.search);
  const fromUrl = params.has('cat');
  if (fromUrl && boxes.length) {
    const wanted = new Set(params.get('cat').split(',').filter(Boolean));
    for (const b of boxes) b.checked = wanted.has(b.value);
  }
  updateSummary();
  syncAll();
  const saveToUrl = () => {
    updateSummary();
    syncAll();
    const url = new URL(location.href);
    const set = checkedSet();
    if (sameAsDefault(set)) url.searchParams.delete('cat');
    else url.searchParams.set('cat', [...set].join(','));
    // Keep the commas readable
    history.replaceState(history.state, '', url.toString().replace(/%2C/g, ','));
  };

  // ---------- Index ----------
  let fuse = null;
  let entries = null;   // [{ url, title, text, cats, data }] with normalised strings
  let byUrl = null;

  // Lower case, accents removed: "Événement" -> "evenement"
  const norm = (str) => (str || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  const literal = (query, list) => {
    const words = norm(query).split(/\s+/).filter(Boolean);
    const inTitle = [];
    const elsewhere = [];
    for (const e of list) {
      if (!words.every((w) => e.text.includes(w))) continue;
      (words.every((w) => e.title.includes(w)) ? inTitle : elsewhere).push(e);
    }
    return inTitle.concat(elsewhere);
  };

  // ---------- Display ----------
  let activeQuery = '';   // the query of the last Enter, '' when none
  let pending = false;    // something asked before the index arrived
  let aside = false;
  let shownKey = null;

  const setAside = (on) => {
    if (on === aside) return;
    aside = on;
    table.classList.toggle('is-aside', on);
  };

  const show = (list) => {
    setAside(true);
    const key = list.map((e) => e.url).join('\n');
    // Nothing to redraw when the list has not changed ("kerb" -> "kerbe")
    if (key !== shownKey) {
      resultsBody.replaceChildren(...list.map(rowOf));
      shownKey = key;
    }
    results.hidden = list.length === 0;
  };

  const setStatus = (text, elsewhere) => {
    status.replaceChildren();
    if (text) status.append(text);
    if (elsewhere && elsewhere.size) {
      if (text) status.append(' ');
      status.append(input.dataset.elsewhere);
      let first = true;
      for (const [key, count] of elsewhere) {
        status.append(first ? ' ' : ', ');
        first = false;
        // A button that checks the category
        const button = el('button', 'link');
        button.type = 'button';
        button.textContent = `${nameOf(key)} (${count})`;
        button.addEventListener('click', () => {
          const box = boxes.find((b) => b.value === key);
          if (box) { box.checked = true; saveToUrl(); update(); }
        });
        status.append(button);
      }
      status.append('.');
    }
    status.hidden = !status.childNodes.length;
  };

  const update = () => {
    const cats = checkedSet();
    const filtered = boxes.length > 0;
    // Default boxes and no search: the table of the page, as it is
    if (!activeQuery && (!filtered || sameAsDefault(cats))) {
      setAside(false);
      results.hidden = true;
      shownKey = null;
      setStatus('');
      return;
    }
    if (!entries) { pending = true; return; }
    const inCats = (e) => !filtered || e.cats.some((c) => cats.has(c));
    if (filtered && cats.size === 0) {
      show([]);
      setStatus(input.dataset.noCategory);
      return;
    }
    if (!activeQuery) {
      show(entries.filter(inCats));
      setStatus('');
      return;
    }
    let found = literal(activeQuery, entries);
    // Nothing literal: try a strict fuzzy match, for typos ("kerberso")
    if (found.length === 0 && activeQuery.length >= 4) {
      found = fuse.search(activeQuery).map((r) => byUrl.get(r.item.permalink)).filter(Boolean);
    }
    const here = found.filter(inCats);
    // Matches in the unchecked categories, by category
    const elsewhere = new Map();
    for (const e of found) {
      if (inCats(e)) continue;
      for (const c of e.cats) if (!cats.has(c)) elsewhere.set(c, (elsewhere.get(c) || 0) + 1);
    }
    show(here);
    setStatus(here.length ? '' : input.dataset.none, elsewhere);
  };

  fetch(input.dataset.index)
    .then((res) => res.json())
    .then((data) => {
      entries = data.map((d) => {
        const parts = [d.title, ...(d.tags || []).map((t) => t.title)];
        if (withDescription) parts.push(d.description);
        return {
          url: d.permalink,
          title: norm(d.title),
          text: norm(parts.join(' \n ')),
          cats: d.categories || ['other'],
          data: d,
        };
      });
      byUrl = new Map(entries.map((e) => [e.url, e]));
      const keys = ['title', 'tags.title'];
      if (withDescription) keys.push('description');
      fuse = new Fuse(data, { keys, threshold: 0.2, ignoreLocation: true, minMatchCharLength: 3 });
      if (pending) { pending = false; update(); }
    })
    .catch(() => { /* no index: the table of the page stays */ });

  // Enter searches (if the index is not loaded yet, as soon as it is)
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      activeQuery = input.value.trim();
      update();
    } else if (e.key === 'Escape') {
      input.value = '';
      activeQuery = '';
      update();
    }
  });
  // The clear button (x) of the search field fires "search" with an empty value
  input.addEventListener('search', () => {
    if (!input.value) { activeQuery = ''; update(); }
  });

  for (const b of boxes) {
    b.addEventListener('change', () => { saveToUrl(); update(); });
  }
  if (allBox) {
    allBox.addEventListener('change', () => {
      for (const b of boxes) b.checked = allBox.checked;
      saveToUrl();
      update();
    });
  }
  // Boxes from the address, or restored by the browser on Back
  if (fromUrl || (boxes.length && !sameAsDefault(checkedSet()))) update();
}
