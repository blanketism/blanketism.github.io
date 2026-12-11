// Palette picker for the PDF.js viewer in this folder.
//
// URL: /viewer/?book=dummit&palette=charcoal (an optional #page=N works too).
// Each manual is published once per palette; switching reloads that palette's
// PDF at the same page, zoom and scroll position. The last palette chosen is
// remembered in localStorage and used when the URL doesn't name one.
//
// Loaded as a classic script before viewer.mjs so it can set the viewer's
// options on "webviewerloaded", before the viewer starts.
(function () {
  'use strict';

  var BOOKS = {
    dummit: 'Dummit-Foote-Solutions/dummit-foote-aa-solutions',
    axler: 'Axler-Solutions/axler-ladr-solutions',
    folland: 'Folland-Solutions/folland-ramtta-solutions'
  };
  var DEFAULT_BOOK = 'dummit';

  // Seeds from the blanketmanual class: paper, main, special, personal.
  var PALETTES = [
    { id: 'orchid',   label: 'orchid',          paper: '#FFFFFF', colors: ['#CC69E0', '#7C14E3', '#A6476F'] },
    { id: 'ocean',    label: 'ocean',           paper: '#FFFFFF', colors: ['#3A9BD9', '#1452A8', '#2E8B7A'] },
    { id: 'forest',   label: 'forest',          paper: '#FFFFFF', colors: ['#5FAE6E', '#1F6B3A', '#8A6A3B'] },
    { id: 'ember',    label: 'ember',           paper: '#FFFFFF', colors: ['#E07B4F', '#B3261E', '#7A4E8C'] },
    { id: 'charcoal', label: 'charcoal (dark)', paper: '#1E1F22', colors: ['#B4B8BF', '#E5484D', '#D4857A'] }
  ];
  var DEFAULT_PALETTE = 'orchid';
  var STORAGE_KEY = 'blanketism.viewer.palette';

  // On GitHub Pages the PDFs share this site's origin. Anywhere else (local
  // Jekyll) fetch them from Pages, which allows cross-origin reads.
  var PDF_ROOT = location.hostname === 'blanketism.github.io' ? '/' : 'https://blanketism.github.io/';

  function findPalette(id) {
    for (var i = 0; i < PALETTES.length; i++) {
      if (PALETTES[i].id === id) return PALETTES[i];
    }
    return null;
  }

  function loadStored() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function store(id) {
    try { localStorage.setItem(STORAGE_KEY, id); } catch (e) { /* private mode etc. */ }
  }

  var params = new URLSearchParams(location.search);
  var book = BOOKS.hasOwnProperty(params.get('book')) ? params.get('book') : DEFAULT_BOOK;
  var current = (findPalette(params.get('palette')) || findPalette(loadStored()) || findPalette(DEFAULT_PALETTE)).id;

  function pdfUrl(id) {
    return PDF_ROOT + BOOKS[book] + '-' + id + '.pdf';
  }

  // Keep the address bar in step, so the URL can be copied or bookmarked.
  // The viewer keeps its own data in history.state, so pass that through.
  function syncUrl() {
    var p = new URLSearchParams(location.search);
    p.set('book', book);
    p.set('palette', current);
    history.replaceState(history.state, '', '?' + p.toString() + location.hash);
  }

  // Only the viewer's code, styles and icons are kept under pdfjs/. Its data
  // files (CMaps, standard fonts, image decoders, color profiles) are only
  // needed for PDFs that don't embed everything, so they come from the CDN
  // copy of the same release. Keep this version in step with pdfjs/.
  var PDFJS_CDN = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/';

  // Viewer options: point it at those files and stop it from opening its
  // sample PDF; open() below loads the manual instead.
  document.addEventListener('webviewerloaded', function () {
    var options = window.PDFViewerApplicationOptions;
    options.set('disablePreferences', true);   // or stored preferences could override these
    options.set('defaultUrl', '');
    options.set('localeProperties', { lang: 'en-US' });   // built-in English text; no locale files
    options.set('workerSrc', 'pdfjs/build/pdf.worker.mjs');
    options.set('rendererSrc', 'pdfjs/build/pdf.renderer.mjs');
    options.set('imageResourcesPath', 'pdfjs/web/images/');
    options.set('cMapUrl', PDFJS_CDN + 'cmaps/');
    options.set('standardFontDataUrl', PDFJS_CDN + 'standard_fonts/');
    options.set('wasmUrl', PDFJS_CDN + 'wasm/');
    options.set('iccUrl', PDFJS_CDN + 'iccs/');
    options.set('enableScripting', false);

    window.PDFViewerApplication.initializedPromise.then(function () {
      buildMenu();
      syncUrl();
      window.PDFViewerApplication.open({ url: pdfUrl(current) });
    });
  });

  function choose(id) {
    closeMenu();
    if (id === current) return;
    var app = window.PDFViewerApplication;
    var loc = app.pdfViewer && app.pdfViewer._location;
    // Reopen at the same spot: "page=N&zoom=Z,left,top".
    if (loc && loc.pdfOpenParams) app.initialBookmark = loc.pdfOpenParams.replace(/^#/, '');
    current = id;
    store(id);
    syncUrl();
    updateMenu();
    app.open({ url: pdfUrl(id) });
  }

  // ---- Menu ---------------------------------------------------------------

  var button, menu, items = [];

  function swatch(p) {
    var s = document.createElement('span');
    s.className = 'paletteSwatch';
    s.setAttribute('aria-hidden', 'true');
    s.style.backgroundColor = p.paper;
    p.colors.forEach(function (c) {
      var dot = document.createElement('span');
      dot.style.backgroundColor = c;
      s.appendChild(dot);
    });
    return s;
  }

  function buildMenu() {
    var right = document.getElementById('toolbarViewerRight');
    if (!right) return;

    var wrap = document.createElement('div');
    wrap.id = 'palettePicker';
    wrap.className = 'toolbarButtonWithContainer';

    button = document.createElement('button');
    button.id = 'paletteButton';
    button.className = 'toolbarButton';
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', 'paletteMenu');
    button.addEventListener('click', function (e) {
      e.stopPropagation();
      if (menu.classList.contains('hidden')) openMenu(); else closeMenu();
    });

    menu = document.createElement('div');
    menu.id = 'paletteMenu';
    menu.className = 'doorHangerRight menu hidden';
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', 'Color palette');
    var list = document.createElement('div');
    list.className = 'menuContainer';
    menu.appendChild(list);

    PALETTES.forEach(function (p) {
      var item = document.createElement('button');
      item.type = 'button';
      item.className = 'toolbarButton labeled paletteOption';
      item.setAttribute('role', 'option');
      item.dataset.palette = p.id;
      item.appendChild(swatch(p));
      var name = document.createElement('span');
      name.textContent = p.label;
      item.appendChild(name);
      item.addEventListener('click', function () { choose(p.id); button.focus(); });
      list.appendChild(item);
      items.push(item);
    });

    menu.addEventListener('keydown', function (e) {
      var i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        var step = e.key === 'ArrowDown' ? 1 : -1;
        items[(i + step + items.length) % items.length].focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        button.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) closeMenu();
    });

    wrap.appendChild(button);
    wrap.appendChild(menu);
    var sep = document.createElement('div');
    sep.className = 'verticalToolbarSeparator';
    right.insertBefore(sep, right.firstChild);
    right.insertBefore(wrap, sep);
    updateMenu();
  }

  function updateMenu() {
    var p = findPalette(current);
    button.textContent = '';
    button.appendChild(swatch(p));
    button.title = 'Color palette: ' + p.label;
    button.setAttribute('aria-label', 'Color palette: ' + p.label);
    items.forEach(function (item) {
      var on = item.dataset.palette === current;
      item.setAttribute('aria-selected', on ? 'true' : 'false');
      item.classList.toggle('toggled', on);
    });
  }

  function openMenu() {
    menu.classList.remove('hidden');
    button.setAttribute('aria-expanded', 'true');
    button.classList.add('toggled');
    var sel = items.filter(function (i) { return i.dataset.palette === current; })[0];
    (sel || items[0]).focus();
  }

  function closeMenu() {
    if (!menu || menu.classList.contains('hidden')) return;
    menu.classList.add('hidden');
    button.setAttribute('aria-expanded', 'false');
    button.classList.remove('toggled');
  }
})();
