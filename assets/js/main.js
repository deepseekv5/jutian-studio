/* ============================================================
   交互：时钟 / 主题 / 风格 / 菜单 / 导航高亮 / 滚动头
   ============================================================ */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'jt-theme';
  var MODE_KEY = 'jt-mode';

  /* ---------- 主题 ---------- */
  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
  if (saved) root.dataset.theme = saved;

  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#121211' : '#ECE9E2');
  });

  /* ---------- 时钟 ---------- */
  var clock = document.getElementById('clock');
  function tickClock() {
    if (!clock) return;
    var d = new Date();
    var p = function (n) { return n < 10 ? '0' + n : String(n); };
    clock.textContent = p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }
  tickClock();
  setInterval(tickClock, 1000);

  /* ---------- 风格切换（文案） ---------- */
  var MODES = {
    neko: {
      title: '把复杂的系统，做成<em>顺手的</em>工具*',
      foot: '本站纯静态 · 没有统计 · 安心浏览喵'
    },
    funny: {
      title: '把复杂的系统，做成<em>能跑的</em>丑东西*',
      foot: '本站纯静态 · 没有追踪 · 连我自己都不知道有多少人看过'
    },
    terminal: {
      title: 'jutian@studio:~$ make <em>it</em> work*',
      foot: '-- end of file --'
    },
    paper: {
      title: '把复杂的系统，做成<em>趁手的</em>工具*',
      foot: '本报为纯静态页面 · 无广告 · 无追踪'
    },
    blueprint: {
      title: '把复杂的系统，做成<em>可交付的</em>工具*',
      foot: 'DRAFT · 尺寸与参数可能变更'
    },
    note: {
      title: '把复杂的系统，做成<em>想天天用的</em>工具*',
      foot: '写完啦，谢谢看到这里'
    },
    pixel: {
      title: 'MAKE IT USEFUL<em>.</em> PRESS START',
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

  /* ---------- 头部滚动态 ---------- */
  var head = document.querySelector('.head');
  function onScroll() {
    if (head) head.classList.toggle('scrolled', window.scrollY > 12);
    var links = [].slice.call(document.querySelectorAll('.nav a[href^="#"]'));
    var pos = window.scrollY + 130, cur = -1;
    links.forEach(function (a, i) {
      var sec = document.querySelector(a.getAttribute('href'));
      if (sec && sec.offsetTop <= pos) cur = i;
    });
    links.forEach(function (a, i) { a.classList.toggle('cur', i === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
