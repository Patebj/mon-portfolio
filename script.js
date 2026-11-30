(function () {
  var root = document.documentElement, KEY = 'a11y', $ = function (s) { return document.querySelector(s); };
  var st = {}; try { st = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  if (st.dark === undefined && matchMedia('(prefers-color-scheme: dark)').matches) st.dark = '1';
  var sizes = [100, 112, 128, 145, 165], si = st.size !== undefined && st.size !== '' ? +st.size : 1;
  function save() { st.size = si; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function apply() {
    root.style.setProperty('--fs', sizes[si] + '%');
    ['contrast', 'dark', 'dys', 'calm', 'links', 'cursor', 'guide', 'lh', 'cb'].forEach(function (k) {
      if (st[k]) root.dataset[k] = st[k]; else delete root.dataset[k];
    });
    document.querySelectorAll('.tog').forEach(function (b) { b.setAttribute('aria-pressed', st[b.dataset.key] ? 'true' : 'false'); });
    document.querySelectorAll('.opt').forEach(function (b) { b.setAttribute('aria-pressed', (st[b.dataset.key] || '') === b.dataset.val ? 'true' : 'false'); });
    $('#cb').value = st.cb || '';
  }
  document.querySelectorAll('.tog').forEach(function (b) { b.addEventListener('click', function () { st[b.dataset.key] = st[b.dataset.key] ? '' : '1'; save(); apply(); }); });
  document.querySelectorAll('.opt').forEach(function (b) { b.addEventListener('click', function () { st[b.dataset.key] = b.dataset.val; save(); apply(); }); });
  document.querySelectorAll('[data-size]').forEach(function (b) { b.addEventListener('click', function () { var d = +b.dataset.size; si = d === 0 ? 1 : Math.max(0, Math.min(sizes.length - 1, si + d)); save(); apply(); }); });
  $('#cb').addEventListener('change', function (e) { st.cb = e.target.value; save(); apply(); });
  $('#reset').addEventListener('click', function () { st = {}; si = 1; speechSynthesis.cancel(); $('#tts').setAttribute('aria-pressed', 'false'); try { localStorage.removeItem(KEY); } catch (e) {} apply(); });
  var btn = $('#a11y-btn'), panel = $('#a11y-panel');
  function toggle(o) { btn.setAttribute('aria-expanded', o); panel.hidden = !o; if (o) $('#a11y-title').focus(); }
  btn.addEventListener('click', function () { toggle(panel.hidden); });
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { toggle(false); btn.focus(); } });
  var tts = $('#tts');
  tts.addEventListener('click', function () {
    if (!('speechSynthesis' in window)) { tts.textContent = 'Lecture vocale indisponible'; return; }
    if (speechSynthesis.speaking) { speechSynthesis.cancel(); tts.setAttribute('aria-pressed', 'false'); return; }
    var u = new SpeechSynthesisUtterance($('#main-content').innerText); u.lang = 'fr-FR';
    u.onend = function () { tts.setAttribute('aria-pressed', 'false'); };
    speechSynthesis.speak(u); tts.setAttribute('aria-pressed', 'true');
  });
  addEventListener('mousemove', function (e) { $('#guide').style.top = (e.clientY - 24) + 'px'; });
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('#nom').value.trim(), m = $('#email').value.trim(), t = $('#msg').value.trim(), err = $('#err'), ok = $('#ok');
    ok.textContent = '';
    if (!n) { err.textContent = 'Erreur : indiquez votre nom.'; $('#nom').focus(); return; }
    if (!/^\S+@\S+\.\S+$/.test(m)) { err.textContent = 'Erreur : indiquez une adresse email valide.'; $('#email').focus(); return; }
    if (!t) { err.textContent = 'Erreur : écrivez votre message.'; $('#msg').focus(); return; }
    err.textContent = '';
    location.href = 'mailto:narimanehamiche4@gmail.com?subject=' + encodeURIComponent('Contact portfolio : ' + n) + '&body=' + encodeURIComponent(t + '\n\n' + n + ' (' + m + ')');
    ok.textContent = 'Votre messagerie va s’ouvrir : il ne reste qu’à envoyer le message.';
  });
  var top = $('#totop');
  addEventListener('scroll', function () { top.hidden = scrollY < 600; }, { passive: true });
  top.addEventListener('click', function () { scrollTo({ top: 0 }); $('#accueil').focus({ preventScroll: true }); });
  var links = document.querySelectorAll('.bar nav a'), crumb = $('#crumb');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) {
        crumb.textContent = e.target.dataset.name;
        links.forEach(function (a) { if (a.getAttribute('href') === '#' + (e.target.id)) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      } });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main > section[data-name]').forEach(function (s) { io.observe(s); });
  }
  apply();
})();
