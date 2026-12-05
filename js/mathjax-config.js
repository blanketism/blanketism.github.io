// MathJax configuration. Load this BEFORE MathJax itself, on pages that have math:
//
//   <script src="/js/mathjax-config.js"></script>
//   <script src="https://cdn.jsdelivr.net/npm/mathjax@4.1.3/tex-svg.js" defer></script>
//   <script src="/js/site.js" defer></script>
//
// Math syntax: $...$ or \(...\) inline; $$...$$ or \[...\] display;
// \begin{equation}/\begin{align} are numbered; \label + \eqref work.
// Write \$ for a literal dollar sign.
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
    enableAssistiveMml: true,
    menuOptions: {
      settings: { enrich: false, speech: false, braille: false, assistiveMml: true, inTabOrder: false, help: false }
    }
  },
  // site.js starts typesetting once the page fonts have loaded.
  startup: { typeset: false }
};
