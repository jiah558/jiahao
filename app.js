(function () {
  const root = document.documentElement;
  const toastEl = document.getElementById('toast');
  const langBtns = document.querySelectorAll('[data-lang-set]');
  const PAGE_URL = 'https://jiah558.github.io/jiahao/';

  function currentLang() {
    return root.getAttribute('data-lang') === 'en' ? 'en' : 'zh';
  }

  function setLang(lang) {
    const en = lang === 'en';
    if (en) {
      root.lang = 'en';
      root.setAttribute('data-lang', 'en');
    } else {
      root.lang = 'zh-CN';
      root.removeAttribute('data-lang');
    }
    try { localStorage.setItem('jiahao-lang', en ? 'en' : 'zh'); } catch (e) {}
    langBtns.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang-set') === (en ? 'en' : 'zh') ? 'true' : 'false');
    });
    document.title = en ? 'Liu Jiahao · 刘嘉豪' : '刘嘉豪 · Liu Jiahao';
  }

  try {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'zh') setLang(q);
    else setLang(currentLang());
  } catch (e) { setLang(currentLang()); }
  langBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLang(btn.getAttribute('data-lang-set'));
    });
  });

  const topbar = document.getElementById('topbar');
  function onScroll() {
    if (!topbar) return;
    topbar.classList.toggle('is-stuck', window.scrollY > 2);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { toastEl.classList.remove('show'); }, 1800);
  }

  function copyLink() {
    const url = PAGE_URL;
    const ok = currentLang() === 'en' ? 'Link copied' : '链接已复制';
    const fail = currentLang() === 'en' ? 'Copy failed — please copy the address bar' : '复制失败，请手动复制地址栏';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast(ok); }).catch(function () { fallback(); });
    } else {
      fallback();
    }
    function fallback() {
      try {
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        input.remove();
        toast(ok);
      } catch (e) {
        toast(fail);
      }
    }
  }

  ['copy-link', 'copy-link-2'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', copyLink);
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
