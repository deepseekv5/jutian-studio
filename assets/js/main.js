/* ============================================================
   Fluxion 风 · 交互
   渐入 / 时钟 / 主题 / 风格 / 菜单 / 标签页 / 导航高亮
   ============================================================ */
(function () {
  'use strict';
  document.documentElement.classList.add('js-ready');

  var root = document.documentElement;
  var THEME_KEY = 'jt-theme';
  var MODE_KEY = 'jt-mode';

  /* ---------- 主题（fluxion 默认黑，可切亮） ---------- */
  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
  if (saved) root.dataset.theme = saved;

  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  });

  /* ---------- 时钟 ---------- */
  var clock = document.getElementById('clock');
  function tickClock() {
    if (!clock) return;
    var d = new Date();
    var p = function (n) { return n < 10 ? '0' + n : String(n); };
    clock.textContent = p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }
  if (clock) { tickClock(); setInterval(tickClock, 1000); }

  /* ---------- 风格切换（文案） ---------- */
  var MODES = {
    neko: {
      title: '让每间工作室<em>喵</em>，都不再孤军奋战。',
      foot: '本站纯静态 · 没有统计 · 安心浏览喵'
    },
    funny: {
      title: '让每间工作室，<em>都不再孤军奋战</em>（大概）。',
      foot: '本站纯静态 · 没有追踪 · 连我自己都不知道有多少人看过'
    },
    terminal: {
      title: 'fluxion@studio:~$ <em>evolve</em> --together',
      foot: '-- end of file --'
    },
    paper: {
      title: '让每间工作室，都不再孤军奋战。',
      foot: '本报为纯静态页面 · 无广告 · 无追踪'
    },
    blueprint: {
      title: 'ALLIANCE SPEC / REV. <em>1.2</em>',
      foot: 'DRAFT · 参数可能变更'
    },
    note: {
      title: '让每间工作室，<em>都不再孤军奋战</em>。',
      foot: '写完啦，谢谢看到这里'
    },
    pixel: {
      title: 'EVOLVE TOGETHER<em>.</em> PRESS START',
      foot: 'INSERT COIN TO CONTINUE'
    }
  };

  var vEls = [].slice.call(document.querySelectorAll('[data-v]'));
  vEls.forEach(function (el) { el.setAttribute('data-orig', el.innerHTML); });

  function applyMode(m) {
    if (!m || m === 'normal') m = 'normal';
    root.dataset.mode = m;
    vEls.forEach(function (el) {
      var pack = MODES[m] || {};
      el.innerHTML = pack[el.getAttribute('data-v')] || el.getAttribute('data-orig');
    });
    var sel = document.getElementById('modeSelect');
    if (sel) sel.value = m;
    try { localStorage.setItem(MODE_KEY, m); } catch (e) {}
  }
  var selBox = document.getElementById('modeSelect');
  if (selBox) selBox.addEventListener('change', function () { applyMode(selBox.value); });
  var savedMode = null;
  try { savedMode = localStorage.getItem(MODE_KEY); } catch (e) {}
  if (savedMode && MODES[savedMode]) applyMode(savedMode);

  /* ---------- 菜单 ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('navLinks');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Tabs ---------- */
  [].slice.call(document.querySelectorAll('.tabs')).forEach(function (tabs) {
    var btns = [].slice.call(tabs.querySelectorAll('button'));
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
        b.setAttribute('aria-selected', 'true');
        var id = b.getAttribute('data-tab');
        [].slice.call(tabs.parentNode.querySelectorAll('.tab-panel')).forEach(function (p) {
          p.classList.toggle('on', p.id === id);
        });
      });
    });
  });

  /* ---------- Motion 渐入 ---------- */
  var motion = [].slice.call(document.querySelectorAll('.motion-pending'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('motion-in');
          en.target.classList.remove('motion-pending');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    motion.forEach(function (el, i) {
      el.style.transitionDelay = (i % 6) * 60 + 'ms';
      io.observe(el);
    });
  } else {
    motion.forEach(function (el) { el.classList.add('motion-in'); el.classList.remove('motion-pending'); });
  }

  /* ---------- 滚动进度条 ---------- */
  var prog = document.getElementById('scrollProgress');
  function onProgress() {
    if (!prog) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.transform = 'scaleX(' + (h > 0 ? window.scrollY / h : 0) + ')';
  }
  window.addEventListener('scroll', onProgress, { passive: true });
  onProgress();

  /* ---------- 导航高亮 ---------- */
  var links = [].slice.call(document.querySelectorAll('.nav-pill a[href^="#"]'));
  function onScroll() {
    var pos = window.scrollY + 140, cur = -1;
    links.forEach(function (a, i) {
      var sec = document.querySelector(a.getAttribute('href'));
      if (sec && sec.offsetTop <= pos) cur = i;
    });
    links.forEach(function (a, i) {
      if (i === cur) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
