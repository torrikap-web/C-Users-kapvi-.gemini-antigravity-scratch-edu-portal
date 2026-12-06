window.EduTeacher = (function () {
  const STORAGE_KEY = 'smartclass_nush_results_v1';
  const TEACHER_PIN = '1234';
  let serverAvailable = false;

  async function checkServer() {
    if (window.location.protocol === 'file:') {
      serverAvailable = false;
      return false;
    }
    try {
      const res = await fetch('/api/health', { cache: 'no-store' });
      if (res.ok) {
        serverAvailable = true;
        return true;
      }
    } catch (_) {
      serverAvailable = false;
    }
    return false;
  }

  function loadLocal() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (_) {
      return [];
    }
  }

  function saveLocal(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  async function getAllResults() {
    const local = loadLocal();
    if (!serverAvailable) return local;
    try {
      const res = await fetch('/api/results', { cache: 'no-store' });
      if (res.ok) {
        const remote = await res.json();
        // Merge by id so nothing is lost
        const map = new Map();
        [...local, ...remote].forEach((r) => map.set(r.id, r));
        return Array.from(map.values()).sort((a, b) => (b.timestamp || '').localeCompare(a.timestamp || ''));
      }
    } catch (_) {}
    return local;
  }

  async function saveResult(entry) {
    const record = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
      ...entry
    };

    const local = loadLocal();
    local.unshift(record);
    saveLocal(local);

    if (serverAvailable) {
      try {
        await fetch('/api/results', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record)
        });
      } catch (_) {}
    }
    return record;
  }

  function encodeRecord(record) {
    const compact = {
      i: record.id,
      t: record.timestamp,
      n: record.studentName,
      c: record.studentClass,
      s: record.subject,
      g: record.grade,
      tp: record.topic,
      tt: record.taskType,
      sc: record.score,
      mx: record.maxScore,
      p: record.percent,
      g12: record.grade12
    };
    const json = JSON.stringify(compact);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return 'SC1:' + btoa(bin);
  }

  function decodeRecord(code) {
    const clean = code.trim();
    if (!clean.startsWith('SC1:')) throw new Error('Невірний формат коду (має починатися з SC1:)');
    const b64 = clean.slice(4);
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const obj = JSON.parse(new TextDecoder().decode(bytes));
    return {
      id: obj.i || `imp-${Date.now()}`,
      timestamp: obj.t || new Date().toISOString(),
      studentName: obj.n,
      studentClass: obj.c,
      subject: obj.s,
      grade: obj.g,
      topic: obj.tp,
      taskType: obj.tt,
      score: obj.sc,
      maxScore: obj.mx,
      percent: obj.p,
      grade12: obj.g12
    };
  }

  async function importCode(code) {
    const record = decodeRecord(code);
    const list = loadLocal();
    if (!list.some((r) => r.id === record.id)) {
      list.unshift(record);
      saveLocal(list);
      if (serverAvailable) {
        try {
          await fetch('/api/results', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record)
          });
        } catch (_) {}
      }
    }
    return record;
  }

  function exportCSV(records) {
    const headers = ['Дата і час', 'Учень', 'Клас', 'Предмет', 'Програма/Клас', 'Тема', 'Тип роботи', 'Бали', 'Макс', 'Відсоток %', 'Оцінка (12)'];
    const rows = records.map((r) => [
      new Date(r.timestamp).toLocaleString('uk-UA'),
      r.studentName,
      r.studentClass,
      r.subject,
      r.grade,
      r.topic,
      r.taskType,
      r.score,
      r.maxScore,
      r.percent,
      r.grade12
    ]);
    const csvContent =
      '\uFEFF' +
      [headers, ...rows]
        .map((row) => row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(';'))
        .join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartclass-results-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function escapeHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  async function renderDashboard(container) {
    const records = await getAllResults();
    let filterSubject = 'all';
    let filterQuery = '';

    function draw() {
      const filtered = records.filter((r) => {
        if (filterSubject !== 'all' && r.subject !== filterSubject) return false;
        if (filterQuery) {
          const q = filterQuery.toLowerCase();
          return (
            (r.studentName || '').toLowerCase().includes(q) ||
            (r.studentClass || '').toLowerCase().includes(q) ||
            (r.topic || '').toLowerCase().includes(q)
          );
        }
        return true;
      });

      const avgPercent = filtered.length
        ? Math.round(filtered.reduce((acc, r) => acc + (Number(r.percent) || 0), 0) / filtered.length)
        : 0;
      const highCount = filtered.filter((r) => Number(r.percent) >= 80).length;
      const uniqueStudents = new Set(filtered.map((r) => `${r.studentName}|${r.studentClass}`)).size;

      container.innerHTML = `
        <div class="container">
          <div class="subject-banner">
            <div>
              <div class="breadcrumb"><a href="#home">🏠 Головна</a> <span>/</span> <span>Кабінет вчителя</span></div>
              <h1 style="margin:0;">👩‍🏫 Кабінет вчителя — Журнал результатів</h1>
              <p style="margin:4px 0 0;color:var(--text-muted);font-size:0.92rem;">
                ${
                  serverAvailable
                    ? '🟢 Підключено до локального сервера класу (результати всіх учнів зберігаються централізовано).'
                    : '💾 Локальний браузерний режим. Учні можуть копіювати «Код результату», а ви — імпортувати його сюди або запустити server.py.'
                }
              </p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-info btn-sm" id="t-import-btn">📥 Імпортувати код учня</button>
              <button class="btn btn-outline btn-sm" id="t-export-csv">📊 Експорт в Excel (CSV)</button>
              <button class="btn btn-outline btn-sm" id="t-clear-btn">🗑 Очистити локальні</button>
            </div>
          </div>

          <div class="teacher-stats-grid">
            <div class="stat-card"><span>Всього зданих робіт</span><strong>${filtered.length}</strong></div>
            <div class="stat-card"><span>Унікальних учнів</span><strong>${uniqueStudents}</strong></div>
            <div class="stat-card"><span>Середній результат</span><strong>${avgPercent}%</strong></div>
            <div class="stat-card"><span>Високий рівень (≥80%)</span><strong>${highCount}</strong></div>
          </div>

          <div class="card-box" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
            <label style="font-weight:700;font-size:0.88rem;">
              Предмет:
              <select id="t-filter-subject" class="form-input" style="width:auto;margin-left:6px;">
                <option value="all" ${filterSubject === 'all' ? 'selected' : ''}>Усі предмети</option>
                <option value="Інформатика" ${filterSubject === 'Інформатика' ? 'selected' : ''}>💻 Інформатика</option>
                <option value="STEM" ${filterSubject === 'STEM' ? 'selected' : ''}>🔬 STEM</option>
                <option value="Англійська мова" ${filterSubject === 'Англійська мова' ? 'selected' : ''}>🇬🇧 Англійська мова</option>
              </select>
            </label>
            <input type="search" id="t-filter-search" class="form-input" style="max-width:300px;" placeholder="🔍 Пошук за прізвищем, класом чи темою..." value="${escapeHtml(filterQuery)}" />
          </div>

          <div class="table-wrap">
            ${
              filtered.length === 0
                ? `<div style="padding:32px;text-align:center;color:var(--text-muted);">
                     Поки що немає результатів. Пройдіть будь-який тест або практичну на сайті чи імпортуйте код учня!
                   </div>`
                : `<table class="results-table">
                    <thead>
                      <tr>
                        <th>Дата</th>
                        <th>Учень / Клас</th>
                        <th>Предмет і Клас</th>
                        <th>Тема та Робота</th>
                        <th>Бал</th>
                        <th>Оцінка (12)</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${filtered
                        .map((r) => {
                          const p = Number(r.percent) || 0;
                          const pillCls = p >= 80 ? 'score-high' : p >= 50 ? 'score-mid' : 'score-low';
                          return `
                            <tr>
                              <td>${new Date(r.timestamp).toLocaleString('uk-UA', { dateStyle: 'short', timeStyle: 'short' })}</td>
                              <td><strong>${escapeHtml(r.studentName)}</strong><br><small style="color:var(--text-muted);">${escapeHtml(r.studentClass)}</small></td>
                              <td>${escapeHtml(r.subject)}<br><small style="color:var(--text-muted);">${escapeHtml(r.grade)}</small></td>
                              <td><strong>${escapeHtml(r.topic)}</strong><br><small style="color:var(--text-muted);">${escapeHtml(r.taskType)}</small></td>
                              <td><span class="score-pill ${pillCls}">${r.score}/${r.maxScore} (${p}%)</span></td>
                              <td><strong>${r.grade12}/12</strong></td>
                            </tr>
                          `;
                        })
                        .join('')}
                    </tbody>
                  </table>`
            }
          </div>
        </div>
      `;

      container.querySelector('#t-filter-subject').addEventListener('change', (e) => {
        filterSubject = e.target.value;
        draw();
      });
      container.querySelector('#t-filter-search').addEventListener('input', (e) => {
        filterQuery = e.target.value;
        draw();
      });
      container.querySelector('#t-export-csv').addEventListener('click', () => {
        if (!filtered.length) return window.EduApp.toast('Немає даних для експорту.');
        exportCSV(filtered);
      });
      container.querySelector('#t-import-btn').addEventListener('click', () => {
        window.EduApp.openModal(`
          <h3>📥 Імпорт коду результату учня</h3>
          <p style="font-size:0.9rem;color:var(--text-muted);">Вставте код, який надіслав учень (починається з <span class="code-chip">SC1:</span>):</p>
          <textarea id="imp-code-area" rows="4" class="form-input" placeholder="SC1:..."></textarea>
          <div style="margin-top:12px;display:flex;gap:8px;justify-content:flex-end;">
            <button class="btn btn-info" id="imp-confirm-btn">Додати в журнал</button>
          </div>
        `);
        document.getElementById('imp-confirm-btn').addEventListener('click', async () => {
          try {
            const rec = await importCode(document.getElementById('imp-code-area').value);
            records.unshift(rec);
            window.EduApp.closeModal();
            window.EduApp.toast(`Додано результат: ${rec.studentName} (${rec.percent}%)`);
            draw();
          } catch (err) {
            window.EduApp.toast(err.message);
          }
        });
      });
      container.querySelector('#t-clear-btn').addEventListener('click', () => {
        if (confirm('Очистити локально збережені результати у цьому браузері?')) {
          localStorage.removeItem(STORAGE_KEY);
          records.length = 0;
          draw();
          window.EduApp.toast('Локальні результати очищено.');
        }
      });
    }

    draw();
  }

  return {
    TEACHER_PIN,
    checkServer,
    isServerAvailable: () => serverAvailable,
    saveResult,
    getAllResults,
    encodeRecord,
    renderDashboard
  };
})();
