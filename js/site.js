// Site script, loaded on every page with:
//   <script src="/js/site.js" defer></script>
//
// Math: if the page contains TeX, this loads MathJax from the CDN and
// typesets the page once the text fonts have loaded, so the math is scaled
// to match the text. Pages without math never download MathJax.
//
// Math syntax: $...$ or \(...\) inline; $$...$$ or \[...\] display;
// \begin{equation}/\begin{align} are numbered; \label + \eqref work.
// Write \$ for a literal dollar sign.
(function () {
  var MATHJAX_SRC = 'https://cdn.jsdelivr.net/npm/mathjax@4.1.3/tex-svg.js';

  // MathJax reads this object when it loads, then replaces it with itself.
  window.MathJax = {
    loader: { load: ['[tex]/mathtools'] },
    tex: {
      inlineMath: [['$', '$'], ['\\(', '\\)']],
      displayMath: [['$$', '$$'], ['\\[', '\\]']],
      processEscapes: true,
      tags: 'ams',
      packages: { '[+]': ['mathtools'] }
    },
    output: { font: 'mathjax-pagella', displayOverflow: 'scroll' },
    svg: { fontCache: 'local', mtextInheritFont: true, merrorInheritFont: true },
    options: {
      enableEnrichment: false,
      enableComplexity: false,
      enableSpeech: false,
      enableBraille: false,
      enableExplorer: false,
      enableExplorerHelp: false,
      menuOptions: {
        settings: { enrich: false, speech: false, braille: false, assistiveMml: true, inTabOrder: false, help: false }
      }
    },
    startup: { typeset: false }   // typeset() below does it, after fonts load
  };

  // Anything that looks like TeX: $, \(, \[ or \begin{.
  var MATH_RE = /\$|\\\(|\\\[|\\begin\{/;

  var loading = null;
  function loadMathJax() {
    if (!loading) {
      loading = new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = MATHJAX_SRC;
        s.async = true;
        s.onload = resolve;
        s.onerror = function () { reject(new Error('could not load ' + MATHJAX_SRC)); };
        document.head.appendChild(s);
      });
    }
    return loading;
  }

  function typeset(root) {
    root = root || document.body;
    if (!MATH_RE.test(root.textContent)) return Promise.resolve();
    var fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    return loadMathJax()
      .then(function () { return fontsReady; })
      .then(function () {
        var MJ = window.MathJax;
        MJ.startup.promise = MJ.startup.promise.then(function () {
          return MJ.typesetPromise([root]);
        });
        return MJ.startup.promise;
      })
      .catch(function (err) { console.warn('MathJax:', err); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { typeset(); });
  } else {
    typeset();
  }

  // After adding content to the page dynamically: window.typesetMath(element).
  window.typesetMath = typeset;
})();
