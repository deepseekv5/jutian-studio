/* ============================================================
   Apple Design · 交互
   主题 / 风格 / 菜单 / 滚动渐入 / 导航高亮 / 时钟
   ============================================================ */
(function () {
  'use strict';
  document.documentElement.classList.add('js-ready');

  var root = document.documentElement;
  var THEME_KEY = 'jt-theme';
  var MODE_KEY = 'jt-mode';

  /* ---------- 主题 ---------- */
  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
  if (saved) root.dataset.theme = saved;

  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#fbfbfd' : '#000000');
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
      title: '让每间工作室<em class="grad">喵</em>，都不再孤军奋战。',
      sub: '独立创造，一起进化喵。',
      foot: '本站纯静态 · 没有统计 · 安心浏览喵'
    },
    funny: {
      title: '让每间工作室，<em class="grad">都不再孤军奋战</em>（大概）。',
      sub: '独立创造，一起进化。可能吧。',
      foot: '本站纯静态 · 没有追踪 · 连我自己都不知道有多少人看过'
    },
    terminal: {
      title: 'fluxion@studio:~$ <em class="grad">evolve</em> --together',
      sub: '$ make something useful',
      foot: '-- end of file --'
    },
    paper: {
      title: '让每间工作室，都不再孤军奋战。',
      sub: '独立创造，共同治理。',
      foot: '本报为纯静态页面 · 无广告 · 无追踪'
    },
    blueprint: {
      title: 'ALLIANCE SPEC / <em class="grad">REV. 1.2</em>',
      sub: '技术参数与交付状态，见下。',
      foot: 'DRAFT · 参数可能变更'
    },
    note: {
      title: '让每间工作室，<em class="grad">都不再孤军奋战</em>。',
      sub: '独立创造，一起进化。写在小本子上。',
      foot: '写完啦，谢谢看到这里'
    },
    pixel: {
      title: 'EVOLVE TOGETHER<em class="grad">.</em> PRESS START',
      sub: 'PLAYER 1 READY. INSERT COIN.',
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
  var navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- 滚动渐入 ---------- */
  var reveals = [].slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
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

  /* ---------- 标题逐词入场 ---------- */
  function splitWords() {
    var h1s = [].slice.call(document.querySelectorAll('h1'));
    h1s.forEach(function (h) {
      if (h.dataset.split) return;
      h.dataset.split = '1';
      var walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, null);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        var text = node.textContent;
        if (!text.trim()) return;
        var frag = document.createDocumentFragment();
        text.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            var span = document.createElement('span');
            span.className = 'word';
            span.textContent = part;
            frag.appendChild(span);
          }
        });
        node.parentNode.replaceChild(frag, node);
      });
      var words = [].slice.call(h.querySelectorAll('.word'));
      words.forEach(function (w, i) {
        setTimeout(function () { w.classList.add('in'); }, 90 + i * 70);
      });
    });
  }
  splitWords();

  /* ---------- 小说页逐词动画 ---------- */
  function novelSplit() {
    var titles = [].slice.call(document.querySelectorAll('.hero-title'));
    titles.forEach(function (h) {
      if (h.dataset.split) return;
      h.dataset.split = '1';
      var walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, null);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        var text = node.textContent;
        if (!text.trim()) return;
        var frag = document.createDocumentFragment();
        text.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            var span = document.createElement('span');
            span.className = 'word';
            span.textContent = part;
            frag.appendChild(span);
          }
        });
        node.parentNode.replaceChild(frag, node);
      });
      var words = [].slice.call(h.querySelectorAll('.word'));
      words.forEach(function (w, i) {
        setTimeout(function () { w.classList.add('in'); }, 80 + i * 65);
      });
    });
  }
  novelSplit();

  /* ---------- 数字滚动动画 ---------- */
  function animateNumbers() {
    var nums = [].slice.call(document.querySelectorAll('.stat-num'));
    if (!nums.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var raw = el.textContent.trim();
        var m = raw.match(/^(\d+)/);
        if (!m) { io2.unobserve(el); return; }
        var target = parseInt(m[1], 10);
        var suffix = raw.slice(m[1].length);
        var dur = 1100, t0 = null;
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1);
          var eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        io2.unobserve(el);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (el) { io2.observe(el); });
  }
  animateNumbers();

  /* ---------- Hero 鼠标视差 ---------- */
  var heroContent = document.querySelector('.hero-content');
  if (heroContent && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var raf = null;
    document.addEventListener('mousemove', function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = null;
        var x = (e.clientX / window.innerWidth - .5) * 8;
        var y = (e.clientY / window.innerHeight - .5) * 6;
        heroContent.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      });
    }, { passive: true });
  }

  /* ---------- Hero 滚动视差 ---------- */
  var heroBg = document.querySelector('.hero-bg');
  if (heroBg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var rafP = null;
    function onParallax() {
      if (rafP) return;
      rafP = requestAnimationFrame(function () {
        rafP = null;
        heroBg.style.setProperty('--parallax-y', (window.scrollY * .28) + 'px');
      });
    }
    window.addEventListener('scroll', onParallax, { passive: true });
    onParallax();
  }

  /* ---------- 导航高亮 ---------- */
  var links = [].slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  function onScroll() {
    var pos = window.scrollY + 120, cur = -1;
    links.forEach(function (a, i) {
      var sec = document.querySelector(a.getAttribute('href'));
      if (sec && sec.offsetTop <= pos) cur = i;
    });
    links.forEach(function (a, i) { a.classList.toggle('cur', i === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
