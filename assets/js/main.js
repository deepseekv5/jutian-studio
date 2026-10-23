/* ============================================================
   交互脚本：主题 / 风格切换 / 移动菜单 / 滚动渐显
   ============================================================ */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'jt-paper-theme';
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
  });

  /* ---------- 风格切换 ---------- */
  var MODES = {
    neko: {
      title: '巨天工作室喵', subtitle: 'Jutian Studio — 小小的，但是很认真喵',
      lede: '这里是巨天工作室喵。咱不做大平台，就安安静静做点顺手的小工具，希望客人用得开心喵。',
      foot: '本站纯静态 · 没有统计 · 安心浏览喵'
    },
    funny: {
      title: '巨天工作室（不是巨头）', subtitle: '一个人，一台电脑，一堆没写完的 README',
      lede: '我们主要做三件事：把麻烦事变简单、把简单事变自动化、以及假装自己知道在干什么。',
      foot: '本站纯静态 · 没有追踪 · 连我自己都不知道有多少人看过'
    },
    terminal: {
      title: 'jutian@studio:~$', subtitle: 'whoami → 独立开发者 · since 2026',
      lede: '# 目标：把麻烦的操作压缩成一次回车。',
      foot: '-- end of file --'
    },
    paper: {
      title: '巨天工作室', subtitle: '独立技术工作室 · 二〇二六年创立',
      lede: '本报讯：一间只有一名成员的技术工作室，近日公开其全部作品源码，称「能用就行」。',
      foot: '本报为纯静态页面 · 无广告 · 无追踪'
    },
    blueprint: {
      title: '巨天工作室', subtitle: 'SPEC SHEET / REV. 2026',
      lede: '项目构成、技术参数与交付状态，见下。',
      foot: 'DRAFT · 尺寸与参数可能变更'
    },
    note: {
      title: '巨天工作室', subtitle: '一个小本子',
      lede: '这里记着我们做过的东西，还有一些没做完的。',
      foot: '写完啦，谢谢看到这里'
    },
    pixel: {
      title: 'JUTIAN STUDIO', subtitle: 'PRESS START',
      lede: '1P 已加入。任务：把麻烦的操作变成一次双击。',
      foot: 'INSERT COIN TO CONTINUE'
    }
  };

  var vEls = [].slice.call(document.querySelectorAll('[data-v]'));
  vEls.forEach(function (el) { el.setAttribute('data-orig', el.textContent); });

  function applyMode(m) {
    if (!m || m === 'normal') m = 'normal';
    root.dataset.mode = m;
    vEls.forEach(function (el) {
      var pack = MODES[m] || {};
      el.textContent = pack[el.getAttribute('data-v')] || el.getAttribute('data-orig');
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

  /* ---------- 移动菜单 ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('navLinks');
  if (burger && nav) {
    burger.addEventListener('click', function () { nav.classList.toggle('open'); });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  /* ---------- 滚动渐显 ---------- */
  var revealed = [].slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    revealed.forEach(function (el) { io.observe(el); });
  } else {
    revealed.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 导航高亮 ---------- */
  var links = [].slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function onScroll() {
    var pos = window.scrollY + 140;
    var cur = -1;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i] && sections[i].offsetTop <= pos) cur = i;
    }
    links.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ===================== 1024 程序员节 ===================== */
(function () {
  var fest = document.getElementById('fest');
  var cd = document.getElementById('festCd');
  if (!fest) return;

  var now = new Date();
  var y = now.getFullYear();
  var start = new Date(y, 9, 23, 20, 0, 0);
  var end = new Date(y, 9, 24, 23, 59, 59);
  var zero = new Date(y, 9, 24, 0, 0, 0);

  if (now < start || now > end) { fest.hidden = true; return; }
  fest.hidden = false;

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function tick() {
    var d = zero.getTime() - Date.now();
    if (d > 0) {
      var s = Math.floor(d / 1000);
      cd.textContent = '距 10 月 24 日 0 点还有 ' + Math.floor(s / 3600) + ' 时 ' + pad(Math.floor(s % 3600 / 60)) + ' 分 ' + pad(s % 60) + ' 秒';
    } else {
      var left = end.getTime() - Date.now();
      if (left <= 0) { fest.hidden = true; clearInterval(timer); return; }
      cd.textContent = '节日进行中 · 1024 · Happy Coding';
    }
  }
  tick();
  var timer = setInterval(tick, 1000);
})();
