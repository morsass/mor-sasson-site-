/* סרגל נגישות קל, בלי תלות חיצונית. ההעדפות נשמרות בדפדפן (localStorage). */
(function () {
  var KEY = 'msA11y';
  var st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  var root = document.documentElement;
  var OPTS = [
    { k: 'contrast', label: 'ניגודיות גבוהה' },
    { k: 'links', label: 'הדגשת קישורים' },
    { k: 'readable', label: 'גופן קריא' },
    { k: 'spacing', label: 'ריווח שורות' },
    { k: 'motion', label: 'עצירת אנימציות' }
  ];
  function apply() {
    root.style.fontSize = (st.size ? 100 + st.size * 12.5 : 100) + '%';
    OPTS.forEach(function (o) { root.classList.toggle('a11y-' + o.k, !!st[o.k]); });
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
    var b = panel && panel.querySelectorAll('[data-k]');
    if (b) b.forEach(function (x) { x.setAttribute('aria-pressed', st[x.getAttribute('data-k')] ? 'true' : 'false'); });
  }
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'a11y-btn';
  btn.setAttribute('aria-label', 'פתיחת סרגל נגישות'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'a11y-panel');
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M4 8l8 1.5L20 8M12 9.5V15m0 0l-3 6m3-6l3 6"/></svg>';
  var panel = document.createElement('div');
  panel.id = 'a11y-panel'; panel.className = 'a11y-panel'; panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'סרגל נגישות');
  panel.innerHTML = '<div class="a11y-head"><b>נגישות</b><button type="button" class="a11y-x" aria-label="סגירת סרגל הנגישות">✕</button></div>' +
    '<div class="a11y-row"><span>גודל טקסט</span><button type="button" data-size="1" aria-label="הגדלת טקסט">א+</button><button type="button" data-size="-1" aria-label="הקטנת טקסט">א−</button></div>' +
    OPTS.map(function (o) { return '<button type="button" class="a11y-opt" data-k="' + o.k + '" aria-pressed="false">' + o.label + '</button>'; }).join('') +
    '<button type="button" class="a11y-reset">איפוס</button>';
  function toggle(open) {
    panel.hidden = !open; btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) panel.querySelector('button').focus(); else btn.focus();
  }
  btn.addEventListener('click', function () { toggle(panel.hidden); });
  panel.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    if (t.classList.contains('a11y-x')) return toggle(false);
    if (t.hasAttribute('data-size')) { st.size = Math.max(-1, Math.min(4, (st.size || 0) + (+t.getAttribute('data-size')))); }
    else if (t.hasAttribute('data-k')) { var k = t.getAttribute('data-k'); st[k] = !st[k]; }
    else if (t.classList.contains('a11y-reset')) { st = {}; }
    apply();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) toggle(false); });
  document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(btn); document.body.appendChild(panel); apply(); });
  apply();
})();
