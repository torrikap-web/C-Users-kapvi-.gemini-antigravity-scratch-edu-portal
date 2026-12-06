window.EduApp = (function () {
  const PROFILE_KEY = 'smartclass_student_profile_v1';
  const PROGRESS_KEY = 'smartclass_topic_progress_v1';

  const state = {
    view: 'home', // home | informatics | stem | english | teacher
    grade: {
      informatics: '5',
      stem: '5',
      english: '5'
    },
    topicIdx: {
      informatics: 0,
      stem: 0,
      english: 0
    },
    sectionTab: {
      informatics: 'theory', // theory | conspect | practical | quiz
      stem: 'theory',        // theory | experiment | practice | games
      english: 'grammar'     // grammar | vocab | games | reading | writing
    },
    teacherUnlocked: false
  };

  const root = () => document.getElementById('app-root');

  function escapeHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(msg) {
    const box = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function openModal(html) {
    document.getElementById('modal-body').innerHTML = html;
    document.getElementById('modal-backdrop').classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modal-backdrop').classList.add('hidden');
  }

  function getProfile() {
    try {
      const raw = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null');
      if (raw && raw.name && raw.studentClass) return raw;
    } catch (_) {}
    return null;
  }

  function setProfile(name, studentClass) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify({ name: name.trim(), studentClass: studentClass.trim() }));
    updateProfileBadge();
  }

  function updateProfileBadge() {
    const p = getProfile();
    const label = document.getElementById('student-badge-text');
    label.textContent = p ? `${p.name} • ${p.studentClass}` : 'Вказати учня';
  }

  function ensureStudentProfile() {
    const existing = getProfile();
    if (existing) return Promise.resolve(existing);

    return new Promise((resolve) => {
      openModal(`
        <h3>👤 Представся, будь ласка</h3>
        <p style="font-size:0.9rem;color:var(--text-muted);margin-top:0;">
          Вкажи своє ім’я, прізвище та клас, щоб учитель побачив твій результат у журналі.
        </p>
        <div class="template-field">
          <label for="st-name-inp">Ім’я та прізвище</label>
          <input type="text" id="st-name-inp" class="form-input" placeholder="Напр.: Марія Шевченко" />
        </div>
        <div class="template-field">
          <label for="st-class-inp">Клас</label>
          <input type="text" id="st-class-inp" class="form-input" placeholder="Напр.: 5-А або 7-Б" />
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;">
          <button class="btn btn-outline btn-sm" id="st-cancel-btn">Скасувати</button>
          <button class="btn btn-info btn-sm" id="st-save-btn">Зберегти</button>
        </div>
      `);

      document.getElementById('st-cancel-btn').onclick = () => {
        closeModal();
        resolve(null);
      };
      document.getElementById('st-save-btn').onclick = () => {
        const n = document.getElementById('st-name-inp').value.trim();
        const c = document.getElementById('st-class-inp').value.trim();
        if (!n || !c) {
          toast('Заповни ім’я та клас!');
          return;
        }
        setProfile(n, c);
        closeModal();
        toast(`Вітаємо, ${n}!`);
        resolve({ name: n, studentClass: c });
      };
    });
  }

  function openProfileEditor() {
    const p = getProfile() || { name: '', studentClass: '' };
    openModal(`
      <h3>👤 Профіль учня</h3>
      <div class="template-field">
        <label for="st-edit-name">Ім’я та прізвище</label>
        <input type="text" id="st-edit-name" class="form-input" value="${escapeHtml(p.name)}" placeholder="Напр.: Богдан Мельник" />
      </div>
      <div class="template-field">
        <label for="st-edit-class">Клас</label>
        <input type="text" id="st-edit-class" class="form-input" value="${escapeHtml(p.studentClass)}" placeholder="Напр.: 5-А" />
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;">
        <button class="btn btn-info btn-sm" id="st-edit-save">Зберегти</button>
      </div>
    `);
    document.getElementById('st-edit-save').onclick = () => {
      const n = document.getElementById('st-edit-name').value.trim();
      const c = document.getElementById('st-edit-class').value.trim();
      if (!n || !c) return toast('Вкажи ім’я та клас!');
      setProfile(n, c);
      closeModal();
      toast('Профіль оновлено!');
    };
  }

  function markTopicDone(topicId) {
    try {
      const set = new Set(JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]'));
      set.add(topicId);
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(Array.from(set)));
    } catch (_) {}
  }

  function isTopicDone(topicId) {
    try {
      const arr = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
      return arr.includes(topicId);
    } catch (_) {
      return false;
    }
  }

  function openTeacherAccess() {
    if (state.teacherUnlocked) {
      navigate('teacher');
      return;
    }
    openModal(`
      <h3>👩‍🏫 Вхід у Кабінет вчителя</h3>
      <p style="font-size:0.9rem;color:var(--text-muted);">
        Введіть PIN-код вчителя для перегляду журналу оцінок і результатів.<br>
        <small>(Стандартний PIN для демонстрації: <span class="code-chip">${window.EduTeacher.TEACHER_PIN}</span>)</small>
      </p>
      <input type="password" id="teacher-pin-inp" class="form-input" placeholder="PIN-код" autofocus />
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;">
        <button class="btn btn-info btn-sm" id="teacher-pin-submit">Увійти</button>
      </div>
    `);
    const submitPin = () => {
      const val = document.getElementById('teacher-pin-inp').value.trim();
      if (val === window.EduTeacher.TEACHER_PIN) {
        state.teacherUnlocked = true;
        closeModal();
        navigate('teacher');
      } else {
        toast('Невірний PIN-код!');
      }
    };
    document.getElementById('teacher-pin-submit').onclick = submitPin;
    document.getElementById('teacher-pin-inp').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submitPin();
    });
  }

  function updateNavHighlight() {
    document.querySelectorAll('.nav-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === state.view);
    });
  }

  function navigate(view, grade, topicIdx) {
    window.EduGames.stopSpeech();
    state.view = view;
    if (grade && state.grade[view] !== undefined) {
      state.grade[view] = grade;
      state.topicIdx[view] = topicIdx ?? 0;
    }
    updateNavHighlight();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ================= HOME VIEW =================
  function renderHome() {
    root().innerHTML = `
      <div class="container">
        <section class="hero">
          <div class="hero-badge">🇺🇦 Нова українська школа • Інтерактивне навчання</div>
          <h1>Освітній портал SmartClass НУШ</h1>
          <p>
            Короткі зрозумілі пояснення з інфографікою, конспекти, домашні STEM-досліди, аудіочитання, шаблони листів, ігри та тести із журналом результатів для вчителя.
          </p>
          <div class="hero-stats">
            <div class="hero-stat"><strong>3 предмети</strong>Інформатика • STEM • Англійська</div>
            <div class="hero-stat"><strong>5–8 класи</strong>Поділ за класами і програмами</div>
            <div class="hero-stat"><strong>Інтерактив</strong>Ігри, аудіо, тести, досліди</div>
          </div>
        </section>

        <div class="subjects-grid">
          <article class="subject-card theme-info">
            <div class="subject-card-head">
              <div class="subject-icon">💻</div>
              <span class="subject-program-tag">Програма О. Пасічник</span>
            </div>
            <div>
              <h2>Інформатика</h2>
              <p style="margin:0;color:var(--text-muted);font-size:0.93rem;">
                Систематизована теорія та практика цифрової грамотності, алгоритмів, презентацій і медіа.
              </p>
            </div>
            <ul class="subject-features">
              <li>📊 Коротка теорія з інфографікою</li>
              <li>📝 Готові конспекти для друку</li>
              <li>🛠️ Покрокові практичні завдання</li>
              <li>✅ Тести самоперевірки → журнал вчителя</li>
            </ul>
            <div class="grade-buttons">
              <button class="btn btn-info" data-go="informatics" data-grade="5">5 клас</button>
              <button class="btn btn-soft-info" data-go="informatics" data-grade="7">7 клас</button>
            </div>
          </article>

          <article class="subject-card theme-stem">
            <div class="subject-card-head">
              <div class="subject-icon">🔬</div>
              <span class="subject-program-tag">Програма О. Бутурліної</span>
            </div>
            <div>
              <h2>Інтегрований курс STEM</h2>
              <p style="margin:0;color:var(--text-muted);font-size:0.93rem;">
                5 сфер діяльності людини: «людина — людина / техніка / природа / образ / знак».
              </p>
            </div>
            <ul class="subject-features">
              <li>📊 Просте пояснення тем + схеми</li>
              <li>🧪 Цікаві прості досліди вдома і в класі</li>
              <li>🧠 Картки та пари на заучування</li>
              <li>🎮 Ігри «Меморі» та STEM-вікторини</li>
            </ul>
            <div class="grade-buttons">
              <button class="btn btn-stem" data-go="stem" data-grade="5">5 клас</button>
              <button class="btn btn-soft-stem" data-go="stem" data-grade="6">6 клас</button>
            </div>
          </article>

          <article class="subject-card theme-eng">
            <div class="subject-card-head">
              <div class="subject-icon">🇬🇧</div>
              <span class="subject-program-tag">Solutions Elem. • НУШ</span>
            </div>
            <div>
              <h2>Англійська мова</h2>
              <p style="margin:0;color:var(--text-muted);font-size:0.93rem;">
                Візуальна граматика, озвучена лексика, ігри, аудіочитання та прості шаблони для письма.
              </p>
            </div>
            <ul class="subject-features">
              <li>📊 Інфографіка граматичних правил</li>
              <li>🔊 Лексика з транскрипцією та аудіо</li>
              <li>🎮 Ігри (Скрембл, Меморі, Пари)</li>
              <li>🎧 Reading з аудіо + ✍️ Writing-шаблони</li>
            </ul>
            <div class="grade-buttons">
              <button class="btn btn-eng" data-go="english" data-grade="5">5 кл. (Solutions)</button>
              <button class="btn btn-soft-eng" data-go="english" data-grade="7">7 кл. (НУШ)</button>
              <button class="btn btn-soft-eng" data-go="english" data-grade="8">8 кл. (НУШ)</button>
            </div>
          </article>
        </div>
      </div>
    `;

    root().querySelectorAll('[data-go]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigate(btn.dataset.go, btn.dataset.grade, 0);
      });
    });
  }

  // ================= SUBJECT SHELL =================
  function renderSubjectShell(subjectKey, dataObj, themeName, tabsConfig, renderTabBody) {
    const gradeKey = state.grade[subjectKey];
    const gradeData = dataObj.grades[gradeKey];
    const tIdx = Math.min(state.topicIdx[subjectKey] || 0, gradeData.topics.length - 1);
    const topic = gradeData.topics[tIdx];
    const activeTab = state.sectionTab[subjectKey];

    root().innerHTML = `
      <div class="container">
        <div class="subject-banner">
          <div>
            <div class="breadcrumb">
              <a href="#home" id="bc-home">🏠 Головна</a>
              <span>/</span>
              <span>${escapeHtml(dataObj.title)}</span>
              <span>/</span>
              <strong>${escapeHtml(gradeData.label)}</strong>
            </div>
            <h1 style="margin:0;">${escapeHtml(dataObj.title)} — ${escapeHtml(gradeData.label)}</h1>
            <p style="margin:4px 0 0;color:var(--text-muted);font-size:0.92rem;">${escapeHtml(gradeData.subtitle)}</p>
          </div>
          <div class="grade-switcher">
            ${Object.entries(dataObj.grades)
              .map(
                ([gKey, gVal]) => `
                <button class="grade-tab ${themeName} ${gKey === gradeKey ? 'active' : ''}" data-switch-grade="${gKey}">
                  ${escapeHtml(gVal.label)}
                </button>
              `
              )
              .join('')}
          </div>
        </div>

        <div class="workspace-layout">
          <aside class="topics-sidebar">
            <div class="sidebar-title">Теми курсу (${gradeData.topics.length})</div>
            <div class="topic-list">
              ${gradeData.topics
                .map(
                  (tp, i) => `
                  <button class="topic-item ${themeName} ${i === tIdx ? 'active' : ''}" data-topic-idx="${i}">
                    <span class="topic-num">${escapeHtml(tp.num)}</span>
                    <span class="topic-meta">
                      <strong>${escapeHtml(tp.title)}</strong>
                      <small>${escapeHtml(tp.subtitle)}</small>
                    </span>
                    ${isTopicDone(tp.id) ? '<span class="topic-done-dot" title="Пройдено">✅</span>' : ''}
                  </button>
                `
                )
                .join('')}
            </div>
          </aside>

          <section class="lesson-panel">
            <div class="lesson-header">
              <div>
                <h2 style="margin:0 0 4px;">${escapeHtml(topic.num)}: ${escapeHtml(topic.title)}</h2>
                <p class="lesson-subtitle">${escapeHtml(topic.subtitle)}</p>
              </div>
            </div>

            <div class="section-tabs no-print">
              ${tabsConfig
                .map(
                  (tb) => `
                  <button class="section-tab ${themeName} ${tb.id === activeTab ? 'active' : ''}" data-sec-tab="${tb.id}">
                    ${tb.label}
                  </button>
                `
                )
                .join('')}
            </div>

            <div id="lesson-tab-body"></div>
          </section>
        </div>
      </div>
    `;

    root().querySelector('#bc-home').addEventListener('click', (e) => {
      e.preventDefault();
      navigate('home');
    });

    root().querySelectorAll('[data-switch-grade]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.EduGames.stopSpeech();
        state.grade[subjectKey] = btn.dataset.switchGrade;
        state.topicIdx[subjectKey] = 0;
        render();
      });
    });

    root().querySelectorAll('[data-topic-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.EduGames.stopSpeech();
        state.topicIdx[subjectKey] = Number(btn.dataset.topicIdx);
        render();
      });
    });

    root().querySelectorAll('[data-sec-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.EduGames.stopSpeech();
        state.sectionTab[subjectKey] = btn.dataset.secTab;
        render();
      });
    });

    renderTabBody(document.getElementById('lesson-tab-body'), topic, gradeData.label);
  }

  // ================= INFORMATICS TAB BODY =================
  function renderInformatics() {
    const tabs = [
      { id: 'theory', label: '📊 Теорія + Інфографіка' },
      { id: 'conspect', label: '📝 Конспект учня' },
      { id: 'practical', label: '🛠️ Практична робота' },
      { id: 'quiz', label: '✅ Тест самоперевірки' }
    ];

    renderSubjectShell('informatics', window.EduInformaticsData, 'theme-info', tabs, (body, topic, gradeLabel) => {
      const tab = state.sectionTab.informatics;
      if (tab === 'theory') {
        body.innerHTML = `
          <div class="card-box">
            <h3>💡 Коротко про головне</h3>
            <p style="margin:0;">${escapeHtml(topic.theory.summary)}</p>
          </div>
          ${window.EduInfographics.render(topic.infographic)}
          <div class="key-points">
            ${topic.theory.keyPoints
              .map(
                (kp) => `
              <div class="key-point-card">
                <strong>${escapeHtml(kp.title)}</strong>
                <span style="font-size:0.9rem;color:var(--text-muted);">${escapeHtml(kp.text)}</span>
              </div>
            `
              )
              .join('')}
          </div>
        `;
      } else if (tab === 'conspect') {
        body.innerHTML = `
          <div class="conspect-sheet">
            <div class="conspect-header">
              <h3 style="margin:0;">📝 ${escapeHtml(topic.conspect.title)}</h3>
              <button class="btn btn-outline btn-sm no-print" id="print-conspect-btn">🖨️ Друкувати / Зберегти PDF</button>
            </div>
            <div class="term-grid">
              ${topic.conspect.terms
                .map(
                  (t) => `
                <div class="term-row">
                  <strong>${escapeHtml(t.term)}:</strong> ${escapeHtml(t.def)}
                </div>
              `
                )
                .join('')}
            </div>
            <div style="margin-top:14px;padding:12px 14px;background:#fef3c7;border-radius:10px;font-weight:600;">
              ⭐ Важливе правило: ${escapeHtml(topic.conspect.rule)}
            </div>
          </div>
        `;
        body.querySelector('#print-conspect-btn').addEventListener('click', () => window.print());
      } else if (tab === 'practical') {
        body.innerHTML = `
          <div class="card-box">
            <h3>🛠️ ${escapeHtml(topic.practical.title)}</h3>
            <p style="margin:0 0 14px;color:var(--text-muted);"><strong>Мета:</strong> ${escapeHtml(topic.practical.goal)}</p>
            <div class="step-checklist" id="prac-steps">
              ${topic.practical.steps
                .map(
                  (st, i) => `
                <label class="step-check-item">
                  <input type="checkbox" data-pstep="${i}" />
                  <span><strong>Крок ${i + 1}.</strong> ${escapeHtml(st)}</span>
                </label>
              `
                )
                .join('')}
            </div>
            <div style="margin-top:16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
              <button class="btn btn-info" id="submit-practical-btn">📤 Позначити практичну виконаною (для вчителя)</button>
            </div>
            <div id="prac-result-slot" style="margin-top:12px;"></div>
          </div>
        `;

        body.querySelectorAll('input[data-pstep]').forEach((cb) => {
          cb.addEventListener('change', (e) => {
            e.target.closest('.step-check-item').classList.toggle('checked', e.target.checked);
          });
        });

        body.querySelector('#submit-practical-btn').addEventListener('click', async () => {
          const checkedCount = body.querySelectorAll('input[data-pstep]:checked').length;
          const total = topic.practical.steps.length;
          if (checkedCount < total) {
            toast(`Виконай та відміть усі кроки практичної (${checkedCount}/${total}).`);
            return;
          }
          const profile = await ensureStudentProfile();
          if (!profile) return;
          const rec = await window.EduTeacher.saveResult({
            studentName: profile.name,
            studentClass: profile.studentClass,
            subject: 'Інформатика',
            grade: gradeLabel,
            topic: topic.title,
            taskType: 'Практична робота',
            score: total,
            maxScore: total,
            percent: 100,
            grade12: 12
          });
          markTopicDone(topic.id);
          const code = window.EduTeacher.encodeRecord(rec);
          body.querySelector('#prac-result-slot').innerHTML = `
            <div class="quiz-result-banner" style="margin-top:0;">
              <strong>✅ Практичну роботу зараховано для ${escapeHtml(profile.name)}!</strong>
              <div style="margin-top:8px;">
                <button class="btn btn-outline btn-sm" id="copy-prac-code">📋 Скопіювати код для вчителя</button>
              </div>
            </div>
          `;
          body.querySelector('#copy-prac-code').addEventListener('click', () => {
            navigator.clipboard?.writeText(code);
            toast('Код практичної скопійовано!');
          });
          toast('Практичну роботу збережено для вчителя!');
        });
      } else if (tab === 'quiz') {
        body.innerHTML = `<div id="info-quiz-box"></div>`;
        window.EduGames.renderQuiz(body.querySelector('#info-quiz-box'), {
          questions: topic.quiz,
          subject: 'Інформатика',
          grade: gradeLabel,
          topicTitle: topic.title,
          taskType: 'Тест самоперевірки',
          themeClass: 'btn-info',
          onSaved: () => markTopicDone(topic.id)
        });
      }
    });
  }

  // ================= STEM TAB BODY =================
  function renderStem() {
    const tabs = [
      { id: 'theory', label: '📊 Пояснення + Інфографіка' },
      { id: 'experiment', label: '🧪 Практичний дослід' },
      { id: 'practice', label: '🧠 Вправи на заучування' },
      { id: 'games', label: '🎮 Ігри та вікторина' }
    ];

    renderSubjectShell('stem', window.EduStemData, 'theme-stem', tabs, (body, topic, gradeLabel) => {
      const tab = state.sectionTab.stem;
      if (tab === 'theory') {
        body.innerHTML = `
          <div class="card-box">
            <h3>🔬 Коротке пояснення теми</h3>
            <p style="margin:0;">${escapeHtml(topic.theory.summary)}</p>
          </div>
          ${window.EduInfographics.render(topic.infographic)}
          <div class="key-points">
            ${topic.theory.keyPoints
              .map(
                (kp) => `
              <div class="key-point-card">
                <strong>${escapeHtml(kp.title)}</strong>
                <span style="font-size:0.9rem;color:var(--text-muted);">${escapeHtml(kp.text)}</span>
              </div>
            `
              )
              .join('')}
          </div>
        `;
      } else if (tab === 'experiment') {
        const exp = topic.experiment;
        body.innerHTML = `
          <div class="card-box">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <h3 style="margin:0;">🧪 ${escapeHtml(exp.title)}</h3>
              <span class="material-pill">⏱ ${escapeHtml(exp.time)}</span>
            </div>
            <div style="margin-top:12px;">
              <strong style="font-size:0.9rem;">Що знадобиться:</strong>
              <div class="materials-pills">
                ${exp.materials.map((m) => `<span class="material-pill">🔹 ${escapeHtml(m)}</span>`).join('')}
              </div>
            </div>
            <div class="safety-alert">⚠️ <strong>Безпека:</strong> ${escapeHtml(exp.safety)}</div>
            <div class="step-checklist">
              ${exp.steps
                .map(
                  (st, i) => `
                <label class="step-check-item">
                  <input type="checkbox" data-estep="${i}" />
                  <span><strong>Крок ${i + 1}.</strong> ${escapeHtml(st)}</span>
                </label>
              `
                )
                .join('')}
            </div>
            <div class="science-why">
              <strong>🔍 Чому це працює (наукове пояснення):</strong>
              <p style="margin:6px 0 0;">${escapeHtml(exp.scienceWhy)}</p>
            </div>
          </div>
        `;
        body.querySelectorAll('input[data-estep]').forEach((cb) => {
          cb.addEventListener('change', (e) => {
            e.target.closest('.step-check-item').classList.toggle('checked', e.target.checked);
          });
        });
      } else if (tab === 'practice') {
        body.innerHTML = `
          <div style="display:grid;gap:18px;">
            <div>
              <h3>📇 Флешкартки для заучування</h3>
              <div id="stem-fc-box"></div>
            </div>
            <div>
              <h3>🔗 Вправа на відповідність</h3>
              <div id="stem-match-box"></div>
            </div>
          </div>
        `;
        window.EduGames.renderFlashcards(body.querySelector('#stem-fc-box'), topic.flashcards);
        window.EduGames.renderMatcher(body.querySelector('#stem-match-box'), topic.matchPairs);
      } else if (tab === 'games') {
        body.innerHTML = `
          <div style="display:grid;gap:20px;">
            <div>
              <h3>🎮 Гра 1: «STEM-Меморі» (знайди пари)</h3>
              <div id="stem-memory-box"></div>
            </div>
            <div>
              <h3>⚡ Гра 2: STEM-вікторина (з результатом для вчителя)</h3>
              <div id="stem-quiz-box"></div>
            </div>
          </div>
        `;
        window.EduGames.renderMemoryGame(body.querySelector('#stem-memory-box'), topic.matchPairs);
        window.EduGames.renderQuiz(body.querySelector('#stem-quiz-box'), {
          questions: topic.quiz,
          subject: 'STEM',
          grade: gradeLabel,
          topicTitle: topic.title,
          taskType: 'STEM-вікторина',
          themeClass: 'btn-stem',
          onSaved: () => markTopicDone(topic.id)
        });
      }
    });
  }

  // ================= ENGLISH TAB BODY =================
  function renderEnglish() {
    const tabs = [
      { id: 'grammar', label: '📊 Граматика (Інфографіка)' },
      { id: 'vocab', label: '🗣️ Лексика + Заучування' },
      { id: 'games', label: '🎮 Ігри' },
      { id: 'reading', label: '🎧 Читання (Аудіо)' },
      { id: 'writing', label: '✍️ Письмо (Шаблон)' }
    ];

    renderSubjectShell('english', window.EduEnglishData, 'theme-eng', tabs, (body, topic, gradeLabel) => {
      const tab = state.sectionTab.english;
      if (tab === 'grammar') {
        const g = topic.grammar;
        body.innerHTML = `
          <div class="card-box">
            <h3>📘 ${escapeHtml(g.title)}</h3>
            <p style="margin:0 0 12px;">${escapeHtml(g.summary)}</p>
            <div class="grammar-formula">
              ${g.formulas
                .map((f) => {
                  const signCls = f.sign === '+' ? 'sign-plus' : f.sign === '-' ? 'sign-minus' : 'sign-q';
                  return `
                    <div class="formula-row">
                      <span class="formula-sign ${signCls}">${escapeHtml(f.sign)}</span>
                      <span>${escapeHtml(f.text)}</span>
                    </div>
                  `;
                })
                .join('')}
            </div>
            <div style="margin-top:12px;padding:11px 14px;background:#fef3c7;border-radius:10px;font-size:0.9rem;">
              💡 <strong>Запам’ятай:</strong> ${escapeHtml(g.tip)}
            </div>
          </div>
          ${window.EduInfographics.render(topic.infographic)}
        `;
      } else if (tab === 'vocab') {
        const cards = topic.vocab.map((v) => ({ front: v.word, back: v.ua, sub: v.ipa }));
        const pairs = topic.vocab.slice(0, 6).map((v) => ({ left: v.word, right: v.ua }));
        body.innerHTML = `
          <div style="margin-bottom:20px;">
            <h3>📚 Словник уроку (натисни 🔊, щоб почути вимову)</h3>
            <div class="vocab-grid">
              ${topic.vocab
                .map(
                  (v, i) => `
                <div class="vocab-card">
                  <div class="vocab-top">
                    <span class="vocab-word">${escapeHtml(v.word)}</span>
                    <button class="audio-btn" data-say="${i}">🔊</button>
                  </div>
                  <span class="vocab-ipa">${escapeHtml(v.ipa)}</span>
                  <span class="vocab-ua">${escapeHtml(v.ua)}</span>
                  <span class="vocab-ex">“${escapeHtml(v.ex)}”</span>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
          <div style="display:grid;gap:18px;">
            <div>
              <h3>📇 Картки для заучування (зі звуком)</h3>
              <div id="eng-fc-box"></div>
            </div>
            <div>
              <h3>🔗 Тренажер: Слово ↔ Переклад</h3>
              <div id="eng-match-box"></div>
            </div>
          </div>
        `;
        body.querySelectorAll('[data-say]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const v = topic.vocab[Number(btn.dataset.say)];
            window.EduGames.speakText(`${v.word}. ${v.ex}`);
          });
        });
        window.EduGames.renderFlashcards(body.querySelector('#eng-fc-box'), cards, { withAudio: true });
        window.EduGames.renderMatcher(body.querySelector('#eng-match-box'), pairs);
      } else if (tab === 'games') {
        const pairs = topic.vocab.slice(0, 6).map((v) => ({ left: v.word, right: v.ua }));
        body.innerHTML = `
          <div style="display:grid;gap:20px;">
            <div>
              <h3>🔤 Гра 1: «Склади слово» (Word Scramble)</h3>
              <div id="eng-scramble-box"></div>
            </div>
            <div>
              <h3>🧠 Гра 2: «English Memory» (знайди слово і переклад)</h3>
              <div id="eng-memory-box"></div>
            </div>
          </div>
        `;
        window.EduGames.renderScrambleGame(body.querySelector('#eng-scramble-box'), topic.vocab);
        window.EduGames.renderMemoryGame(body.querySelector('#eng-memory-box'), pairs);
      } else if (tab === 'reading') {
        body.innerHTML = `
          <div id="eng-reading-player-box"></div>
          <h3 style="margin:18px 0 10px;">✅ Завдання на розуміння тексту</h3>
          <div id="eng-reading-quiz-box"></div>
        `;
        window.EduGames.renderReadingPlayer(body.querySelector('#eng-reading-player-box'), topic.reading);
        window.EduGames.renderQuiz(body.querySelector('#eng-reading-quiz-box'), {
          questions: topic.reading.questions,
          subject: 'Англійська мова',
          grade: gradeLabel,
          topicTitle: topic.title,
          taskType: 'Читання (Reading)',
          themeClass: 'btn-eng',
          onSaved: () => markTopicDone(topic.id)
        });
      } else if (tab === 'writing') {
        body.innerHTML = `<div id="eng-writing-box"></div>`;
        window.EduGames.renderWritingBuilder(body.querySelector('#eng-writing-box'), topic.writing);
      }
    });
  }

  function render() {
    if (state.view === 'home') renderHome();
    else if (state.view === 'informatics') renderInformatics();
    else if (state.view === 'stem') renderStem();
    else if (state.view === 'english') renderEnglish();
    else if (state.view === 'teacher') window.EduTeacher.renderDashboard(root());
  }

  async function init() {
    updateProfileBadge();
    document.getElementById('brand-link').addEventListener('click', (e) => {
      e.preventDefault();
      navigate('home');
    });
    document.querySelectorAll('.nav-pill').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.nav));
    });
    document.getElementById('student-profile-btn').addEventListener('click', openProfileEditor);
    document.getElementById('teacher-portal-btn').addEventListener('click', openTeacherAccess);
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') closeModal();
    });

    const hasServer = await window.EduTeacher.checkServer();
    const badge = document.getElementById('server-status-badge');
    badge.textContent = hasServer ? '🟢 Сервер класу активний' : '💾 Локальний режим';

    // Preload voices list for Web Speech API
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }

    render();
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    navigate,
    toast,
    openModal,
    closeModal,
    ensureStudentProfile
  };
})();
