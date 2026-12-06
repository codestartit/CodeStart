(function () {
  'use strict';

  // --- 1. ТВОИ КЛЮЧИ FIREBASE (ВСТАВЬ ИХ СЮДА В КАВЫЧКИ) ---
  var firebaseConfig = {
    apiKey: "AIzaSyBE_GbVSBcmthgALV19VxEuYRKxo_6Nhrk",
    authDomain: "codestart-d6037.firebaseapp.com",
    projectId: "codestart-d6037",
    storageBucket: "codestart-d6037.firebasestorage.app",
    messagingSenderId: "235562274331",
    appId: "1:235562274331:web:e310a8b722e409546572be",
    measurementId: "G-QG4D86GRDK"
  };

  // --- 2. Мобильное меню ---
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      burger.classList.toggle('is-active', isOpen);
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        burger.classList.remove('is-active');
      });
    });
  }

  // --- 3. Кнопки "О профессии" ---
  document.querySelectorAll('[data-profession]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var block = document.getElementById('profession-' + btn.dataset.profession);
      if (!block) return;
      var isHidden = block.style.display === 'none' || block.style.display === '';
      block.style.display = isHidden ? 'block' : 'none';
      btn.textContent = isHidden ? 'Скрыть' : 'О профессии';
    });
  });

  // --- 4. Загрузка уроков ---
  var lessons = window.LESSONS || {};
  function renderLessons(courseKey) {
    var container = document.getElementById('lessons-' + courseKey);
    if (!container) return;
    var list = lessons[courseKey];
    if (!list || !list.length) {
      container.innerHTML = '<p style="color:#9aa7c7;">Уроки скоро появятся.</p>';
      return;
    }
    container.innerHTML = list.map(function (item) {
      var paragraphs = item.text.split('\n').map(function (p) {
        return p.trim() ? '<p>' + p + '</p>' : '';
      }).join('');
      return '<article class="lesson"><h3>' + item.title + '</h3>' + paragraphs + '</article>';
    }).join('');
  }

  // --- 5. Кнопки "Начать курс" ---
  document.querySelectorAll('[data-start]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var key = btn.dataset.start;
      renderLessons(key);
      var target = document.getElementById('lessons-' + key);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  Object.keys(lessons).forEach(function (key) { renderLessons(key); });


  // =========================================================
  // 6. ВХОД ЧЕРЕЗ GOOGLE
  // =========================================================
  var authArea = document.getElementById('authArea');

  if (firebaseConfig.apiKey === "") {
    if (authArea) authArea.innerHTML = '<button class="btn btn--small btn--ghost" onclick="alert(\'Вставь ключи в script.js в блок firebaseConfig!\')">Войти</button>';
    return;
  }

  var firebaseScript = document.createElement('script');
  firebaseScript.type = 'module';
  firebaseScript.textContent = `
    import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
    import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

    const app = initializeApp(${JSON.stringify(firebaseConfig)});
    const auth = getAuth(app);
    const provider = new GoogleAuthProvider();

    window.loginGoogle = () => signInWithPopup(auth, provider).catch(e => alert('Ошибка: ' + e.message));
    window.logoutGoogle = () => signOut(auth);

    onAuthStateChanged(auth, (user) => {
      const area = document.getElementById('authArea');
      if (!area) return;
      if (user) {
        area.innerHTML = '<span style="color:#9aa7c7;font-size:14px;margin-right:10px;">' + user.email + '</span>' +
                         '<button class="btn btn--small btn--ghost" onclick="window.logoutGoogle()">Выйти</button>';
      } else {
        area.innerHTML = '<button class="btn btn--small btn--accent" onclick="window.loginGoogle()">Войти</button>';
      }
    });
  `;
  document.body.appendChild(firebaseScript);

})();