window.EduGames = (function () {
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ================= AUDIO / WEB SPEECH API =================
  let currentReadingTimer = null;

  function stopSpeech() {
    if (currentReadingTimer) {
      clearTimeout(currentReadingTimer);
      currentReadingTimer = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speakText(text, lang = 'en-GB', rate = 0.95) {
    if (!('speechSynthesis' in window)) {
      window.EduApp && window.EduApp.toast('Ваш браузер не підтримує синтез мовлення (TTS).');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const enVoice = voices.find((v) => v.lang.startsWith('en-GB')) || voices.find((v) => v.lang.startsWith('en'));
    if (enVoice) utter.voice = enVoice;
    window.speechSynthesis.speak(utter);
  }

  function renderReadingPlayer(container, reading) {
    let rate = 0.95;
    let isPlaying = false;
    let currentIdx = -1;

    container.innerHTML = `
      <div class="reading-player">
        <button class="btn btn-eng btn-sm" id="read-play-btn">🔊 Слухати текст</button>
        <button class="btn btn-outline btn-sm" id="read-stop-btn">⏹ Стоп</button>
        <label style="font-size:0.85rem;font-weight:700;display:flex;align-items:center;gap:6px;margin-left:auto;">
          Швидкість:
          <select id="read-rate-select" class="form-input" style="width:auto;padding:4px 8px;">
            <option value="0.78">0.8x (Повільно)</option>
            <option value="0.95" selected>1.0x (Звичайно)</option>
            <option value="1.15">1.15x (Швидко)</option>
          </select>
        </label>
      </div>
      <div class="reading-text-box" id="reading-text-box">
        <h3 style="margin-bottom:10px;color:#881337;">📖 ${escapeHtml(reading.title)}</h3>
        <p style="margin:0;">
          ${reading.sentences
            .map((s, idx) => `<span class="reading-sentence" data-sidx="${idx}">${escapeHtml(s)}</span> `)
            .join('')}
        </p>
      </div>
    `;

    const playBtn = container.querySelector('#read-play-btn');
    const stopBtn = container.querySelector('#read-stop-btn');
    const rateSel = container.querySelector('#read-rate-select');
    const sentenceEls = Array.from(container.querySelectorAll('.reading-sentence'));

    function highlight(idx) {
      sentenceEls.forEach((el, i) => el.classList.toggle('speaking', i === idx));
    }

    function speakSentence(idx) {
      if (!isPlaying || idx >= reading.sentences.length) {
        isPlaying = false;
        currentIdx = -1;
        highlight(-1);
        playBtn.textContent = '🔊 Слухати текст';
        return;
      }
      currentIdx = idx;
      highlight(idx);

      if (!('speechSynthesis' in window)) {
        window.EduApp.toast('Аудіо-синтез недоступний у цьому браузері.');
        isPlaying = false;
        return;
      }

      const utter = new SpeechSynthesisUtterance(reading.sentences[idx]);
      utter.lang = 'en-GB';
      utter.rate = rate;
      const voices = window.speechSynthesis.getVoices();
      const enVoice = voices.find((v) => v.lang.startsWith('en-GB')) || voices.find((v) => v.lang.startsWith('en'));
      if (enVoice) utter.voice = enVoice;

      utter.onend = () => {
        if (isPlaying) {
          currentReadingTimer = setTimeout(() => speakSentence(idx + 1), 220);
        }
      };
      utter.onerror = () => {
        isPlaying = false;
        highlight(-1);
        playBtn.textContent = '🔊 Слухати текст';
      };
      window.speechSynthesis.speak(utter);
    }

    playBtn.addEventListener('click', () => {
      if (isPlaying) {
        stopSpeech();
        isPlaying = false;
        highlight(-1);
        playBtn.textContent = '🔊 Слухати текст';
      } else {
        stopSpeech();
        isPlaying = true;
        playBtn.textContent = '⏸ Пауза / Зупинити';
        speakSentence(0);
      }
    });

    stopBtn.addEventListener('click', () => {
      stopSpeech();
      isPlaying = false;
      highlight(-1);
      playBtn.textContent = '🔊 Слухати текст';
    });

    rateSel.addEventListener('change', (e) => {
      rate = parseFloat(e.target.value);
      if (isPlaying) {
        const resumeIdx = Math.max(0, currentIdx);
        stopSpeech();
        speakSentence(resumeIdx);
      }
    });

    sentenceEls.forEach((el, idx) => {
      el.style.cursor = 'pointer';
      el.title = 'Натисни, щоб прослухати це речення';
      el.addEventListener('click', () => {
        stopSpeech();
        isPlaying = true;
        playBtn.textContent = '⏸ Пауза / Зупинити';
        speakSentence(idx);
      });
    });
  }

  // ================= QUIZ ENGINE =================
  function renderQuiz(container, config) {
    const { questions, subject, grade, topicTitle, taskType = 'Тест', themeClass = 'btn-info', onSaved } = config;
    const selections = new Array(questions.length).fill(null);
    let submitted = false;

    function draw() {
      container.innerHTML = `
        <div id="quiz-questions-list">
          ${questions
            .map(
              (item, qIdx) => `
            <div class="quiz-question" data-qidx="${qIdx}">
              <div class="quiz-question-title">${qIdx + 1}. ${escapeHtml(item.q)}</div>
              <div class="quiz-options">
                ${item.options
                  .map((opt, oIdx) => {
                    let cls = 'quiz-option';
                    if (selections[qIdx] === oIdx && !submitted) cls += ' selected';
                    if (submitted) {
                      if (oIdx === item.correct) cls += ' correct';
                      else if (selections[qIdx] === oIdx && oIdx !== item.correct) cls += ' wrong';
                    }
                    return `
                      <button type="button" class="${cls}" data-q="${qIdx}" data-o="${oIdx}" ${submitted ? 'disabled' : ''}>
                        <span>${String.fromCharCode(65 + oIdx)}.</span>
                        <span>${escapeHtml(opt)}</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
              ${submitted && item.explain ? `<div class="quiz-explanation">💡 ${escapeHtml(item.explain)}</div>` : ''}
            </div>
          `
            )
            .join('')}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
          ${
            !submitted
              ? `<button class="btn ${themeClass}" id="quiz-submit-btn">✅ Перевірити та надіслати вчителю</button>`
              : `<button class="btn btn-outline" id="quiz-retry-btn">🔄 Пройти ще раз</button>`
          }
        </div>
        <div id="quiz-result-slot"></div>
      `;

      container.querySelectorAll('.quiz-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (submitted) return;
          const q = Number(btn.dataset.q);
          const o = Number(btn.dataset.o);
          selections[q] = o;
          draw();
        });
      });

      const submitBtn = container.querySelector('#quiz-submit-btn');
      if (submitBtn) {
        submitBtn.addEventListener('click', async () => {
          const unanswered = selections.filter((s) => s === null).length;
          if (unanswered > 0) {
            window.EduApp.toast(`Обери відповіді на всі запитання (залишилось: ${unanswered}).`);
            return;
          }
          const profile = await window.EduApp.ensureStudentProfile();
          if (!profile) return;

          submitted = true;
          let correctCount = 0;
          questions.forEach((item, idx) => {
            if (selections[idx] === item.correct) correctCount++;
          });
          const percent = Math.round((correctCount / questions.length) * 100);
          const grade12 = Math.max(1, Math.round((correctCount / questions.length) * 12));

          const record = await window.EduTeacher.saveResult({
            studentName: profile.name,
            studentClass: profile.studentClass,
            subject,
            grade,
            topic: topicTitle,
            taskType,
            score: correctCount,
            maxScore: questions.length,
            percent,
            grade12
          });

          draw();
          const slot = container.querySelector('#quiz-result-slot');
          const code = window.EduTeacher.encodeRecord(record);
          slot.innerHTML = `
            <div class="quiz-result-banner">
              <h3 style="margin-bottom:6px;">🎉 Результат: ${correctCount} з ${questions.length} (${percent}%) • Оцінка: ${grade12}/12</h3>
              <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.9rem;">
                Учень: <strong>${escapeHtml(profile.name)} (${escapeHtml(profile.studentClass)})</strong>. Результат збережено для вчителя!
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">
                <button class="btn btn-outline btn-sm" id="copy-res-code-btn">📋 Скопіювати код результату для вчителя</button>
              </div>
            </div>
          `;
          slot.querySelector('#copy-res-code-btn').addEventListener('click', () => {
            navigator.clipboard?.writeText(code);
            window.EduApp.toast('Код результату скопійовано! Можна надіслати вчителю в чат.');
          });
          if (onSaved) onSaved(record);
        });
      }

      const retryBtn = container.querySelector('#quiz-retry-btn');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => {
          selections.fill(null);
          submitted = false;
          draw();
        });
      }
    }

    draw();
  }

  // ================= FLASHCARDS ENGINE =================
  function renderFlashcards(container, cards, opts = {}) {
    let idx = 0;
    let flipped = false;
    const known = new Set();

    function draw() {
      const card = cards[idx];
      container.innerHTML = `
        <div class="game-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-size:0.88rem;color:var(--text-muted);">
            <span>Картка ${idx + 1} з ${cards.length}</span>
            <span>Вивчено: <strong>${known.size}/${cards.length}</strong></span>
          </div>
          <div class="flashcard-wrap">
            <div class="flashcard ${flipped ? 'flipped' : ''}" id="fc-card" title="Натисни, щоб перевернути">
              <small style="color:var(--text-muted);margin-bottom:8px;">${flipped ? 'Значення / Переклад' : 'Термін / Слово (натисни, щоб відкрити)'}</small>
              <div style="font-size:1.35rem;font-weight:800;font-family:var(--font-display);">
                ${escapeHtml(flipped ? card.back : card.front)}
              </div>
              ${card.sub ? `<div style="margin-top:8px;font-size:0.86rem;color:var(--text-muted);">${escapeHtml(card.sub)}</div>` : ''}
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">
            <button class="btn btn-outline btn-sm" id="fc-prev">⬅ Назад</button>
            ${opts.withAudio ? `<button class="btn btn-soft-eng btn-sm" id="fc-audio">🔊 Вимова</button>` : ''}
            <button class="btn btn-stem btn-sm" id="fc-know">✔ Знаю!</button>
            <button class="btn btn-outline btn-sm" id="fc-next">Далі ➡</button>
          </div>
        </div>
      `;

      container.querySelector('#fc-card').addEventListener('click', () => {
        flipped = !flipped;
        draw();
      });
      container.querySelector('#fc-prev').addEventListener('click', () => {
        idx = (idx - 1 + cards.length) % cards.length;
        flipped = false;
        draw();
      });
      container.querySelector('#fc-next').addEventListener('click', () => {
        idx = (idx + 1) % cards.length;
        flipped = false;
        draw();
      });
      container.querySelector('#fc-know').addEventListener('click', () => {
        known.add(idx);
        idx = (idx + 1) % cards.length;
        flipped = false;
        draw();
      });
      const audioBtn = container.querySelector('#fc-audio');
      if (audioBtn) {
        audioBtn.addEventListener('click', () => speakText(card.front));
      }
    }

    draw();
  }

  // ================= MATCHING PAIRS EXERCISE =================
  function renderMatcher(container, pairs) {
    const leftItems = shuffle(pairs.map((p, i) => ({ id: i, text: p.left })));
    const rightItems = shuffle(pairs.map((p, i) => ({ id: i, text: p.right })));
    const matchedIds = new Set();
    let selLeft = null;
    let selRight = null;
    let errors = 0;

    function checkMatch() {
      if (selLeft === null || selRight === null) return;
      if (selLeft === selRight) {
        matchedIds.add(selLeft);
        window.EduApp.toast('✅ Чудово! Пара збіглася.');
      } else {
        errors++;
        window.EduApp.toast('❌ Не збігається, спробуй іншу пару.');
      }
      selLeft = null;
      selRight = null;
      draw();
    }

    function draw() {
      const done = matchedIds.size === pairs.length;
      container.innerHTML = `
        <div class="game-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <strong>🔗 З’єднай правильні пари (${matchedIds.size}/${pairs.length})</strong>
            <span style="font-size:0.85rem;color:var(--text-muted);">Помилок: ${errors}</span>
          </div>
          ${
            done
              ? `<div class="quiz-result-banner" style="margin-top:0;">
                   <h4>🏆 Усі пари знайдено!</h4>
                   <p>Помилок: ${errors}. Чудове запам’ятовування!</p>
                   <button class="btn btn-outline btn-sm" id="match-reset">🔄 Грати знову</button>
                 </div>`
              : `<div class="match-columns">
                  <div class="match-list">
                    ${leftItems
                      .map(
                        (item) => `<button class="match-chip ${matchedIds.has(item.id) ? 'matched' : ''} ${selLeft === item.id ? 'selected' : ''}" data-side="L" data-id="${item.id}" ${matchedIds.has(item.id) ? 'disabled' : ''}>${escapeHtml(item.text)}</button>`
                      )
                      .join('')}
                  </div>
                  <div class="match-list">
                    ${rightItems
                      .map(
                        (item) => `<button class="match-chip ${matchedIds.has(item.id) ? 'matched' : ''} ${selRight === item.id ? 'selected' : ''}" data-side="R" data-id="${item.id}" ${matchedIds.has(item.id) ? 'disabled' : ''}>${escapeHtml(item.text)}</button>`
                      )
                      .join('')}
                  </div>
                </div>`
          }
        </div>
      `;

      if (done) {
        container.querySelector('#match-reset').addEventListener('click', () => {
          matchedIds.clear();
          errors = 0;
          draw();
        });
      } else {
        container.querySelectorAll('.match-chip').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = Number(btn.dataset.id);
            if (btn.dataset.side === 'L') selLeft = id;
            else selRight = id;
            draw();
            checkMatch();
          });
        });
      }
    }

    draw();
  }

  // ================= MEMORY CARD GAME =================
  function renderMemoryGame(container, pairs) {
    const sample = pairs.slice(0, 6);
    let deck = [];
    let flippedIdx = [];
    let matchedPairs = new Set();
    let moves = 0;
    let locked = false;

    function init() {
      const raw = [];
      sample.forEach((p, idx) => {
        raw.push({ pairId: idx, text: p.left });
        raw.push({ pairId: idx, text: p.right });
      });
      deck = shuffle(raw);
      flippedIdx = [];
      matchedPairs = new Set();
      moves = 0;
      locked = false;
      draw();
    }

    function draw() {
      const won = matchedPairs.size === sample.length;
      container.innerHTML = `
        <div class="game-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <strong>🧠 Гра «Меморі»: знайди всі пари</strong>
            <span style="font-size:0.86rem;color:var(--text-muted);">Ходи: <strong>${moves}</strong> • Пари: ${matchedPairs.size}/${sample.length}</span>
          </div>
          <div class="memory-grid">
            ${deck
              .map((card, i) => {
                const isMatched = matchedPairs.has(card.pairId);
                const isRevealed = isMatched || flippedIdx.includes(i);
                return `
                  <button class="memory-card ${isMatched ? 'matched' : isRevealed ? 'revealed' : ''}" data-idx="${i}" ${isMatched || isRevealed ? 'disabled' : ''}>
                    ${isRevealed ? escapeHtml(card.text) : '❓'}
                  </button>
                `;
              })
              .join('')}
          </div>
          ${
            won
              ? `<div class="quiz-result-banner">
                   <h4>🎉 Перемога за ${moves} ходів!</h4>
                   <button class="btn btn-outline btn-sm" id="mem-restart">🔄 Нова гра</button>
                 </div>`
              : ''
          }
        </div>
      `;

      if (won) {
        container.querySelector('#mem-restart').addEventListener('click', init);
      } else {
        container.querySelectorAll('.memory-card').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (locked) return;
            const i = Number(btn.dataset.idx);
            flippedIdx.push(i);
            draw();

            if (flippedIdx.length === 2) {
              moves++;
              const [a, b] = flippedIdx;
              if (deck[a].pairId === deck[b].pairId) {
                matchedPairs.add(deck[a].pairId);
                flippedIdx = [];
                draw();
              } else {
                locked = true;
                setTimeout(() => {
                  flippedIdx = [];
                  locked = false;
                  draw();
                }, 800);
              }
            }
          });
        });
      }
    }

    init();
  }

  // ================= WORD SCRAMBLE GAME (ENGLISH) =================
  function renderScrambleGame(container, vocabList) {
    const words = vocabList.filter((v) => !v.word.includes(' ') && v.word.length <= 12);
    let wordIdx = 0;
    let letters = [];
    let picked = [];
    let score = 0;

    function loadWord() {
      const target = words[wordIdx].word.toLowerCase();
      letters = shuffle(target.split('').map((ch, i) => ({ ch, i })));
      picked = [];
      draw();
    }

    function draw() {
      const item = words[wordIdx];
      const target = item.word.toLowerCase();
      const currentAttempt = picked.map((p) => p.ch).join('');
      const isComplete = currentAttempt.length === target.length;
      const isRight = currentAttempt === target;

      container.innerHTML = `
        <div class="game-stage" style="text-align:center;">
          <div style="display:flex;justify-content:space-between;margin-bottom:10px;font-size:0.86rem;color:var(--text-muted);">
            <span>Слово ${wordIdx + 1} з ${words.length}</span>
            <span>Бали: <strong>${score}</strong></span>
          </div>
          <p style="margin:0 0 6px;font-size:0.92rem;color:var(--text-muted);">Склади англійське слово за перекладом:</p>
          <h3 style="margin:0 0 12px;color:#881337;">«${escapeHtml(item.ua)}»</h3>
          <button class="audio-btn" id="scr-audio">🔊 Підказка (вимова)</button>

          <div style="min-height:48px;margin:14px auto;padding:8px 14px;max-width:340px;border-radius:12px;border:2px dashed ${isComplete ? (isRight ? '#16a34a' : '#dc2626') : '#cbd5e1'};font-family:var(--font-mono);font-size:1.35rem;font-weight:700;letter-spacing:0.15em;background:#f8fafc;">
            ${escapeHtml(currentAttempt || '...')}
          </div>

          <div class="scramble-letters">
            ${letters
              .map((l, idx) => {
                const used = picked.some((p) => p.idx === idx);
                return `<button class="letter-tile" data-lidx="${idx}" ${used ? 'disabled style="opacity:0.35;"' : ''}>${escapeHtml(l.ch.toUpperCase())}</button>`;
              })
              .join('')}
          </div>

          <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button class="btn btn-outline btn-sm" id="scr-clear">⌫ Очистити</button>
            ${
              isComplete && isRight
                ? `<button class="btn btn-eng btn-sm" id="scr-next">✅ Правильно! Далі ➡</button>`
                : `<button class="btn btn-outline btn-sm" id="scr-skip">Пропустити ➡</button>`
            }
          </div>
        </div>
      `;

      container.querySelector('#scr-audio').addEventListener('click', () => speakText(item.word));
      container.querySelectorAll('.letter-tile').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.lidx);
          picked.push({ idx, ch: letters[idx].ch });
          if (picked.map((p) => p.ch).join('') === target) {
            score += 10;
            speakText(item.word);
          }
          draw();
        });
      });
      container.querySelector('#scr-clear').addEventListener('click', () => {
        picked = [];
        draw();
      });
      const nextBtn = container.querySelector('#scr-next') || container.querySelector('#scr-skip');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          wordIdx = (wordIdx + 1) % words.length;
          loadWord();
        });
      }
    }

    if (words.length === 0) {
      container.innerHTML = '<p>Немає слів для гри.</p>';
      return;
    }
    loadWord();
  }

  // ================= WRITING TEMPLATE BUILDER =================
  function renderWritingBuilder(container, writing) {
    const values = {};
    writing.fields.forEach((f) => {
      values[f.id] = '';
    });

    container.innerHTML = `
      <div class="card-box">
        <h3>✍️ ${escapeHtml(writing.title)}</h3>
        <div style="margin-bottom:12px;">
          <small style="font-weight:700;color:var(--text-muted);">Корисні фрази-помічники:</small>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">
            ${writing.phrases.map((p) => `<span class="code-chip">${escapeHtml(p)}</span>`).join('')}
          </div>
        </div>
        <div class="writing-builder">
          <div>
            ${writing.fields
              .map(
                (f) => `
              <div class="template-field">
                <label for="wf-${f.id}">${escapeHtml(f.label)}</label>
                <input type="text" id="wf-${f.id}" data-fid="${f.id}" placeholder="Напр.: ${escapeHtml(f.placeholder)}" />
              </div>
            `
              )
              .join('')}
            <button class="btn btn-outline btn-sm" id="fill-demo-btn">✨ Заповнити прикладом</button>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong>📄 Твій готовий текст:</strong>
              <span id="writing-word-count" style="font-size:0.8rem;color:var(--text-muted);">0 слів</span>
            </div>
            <div class="template-preview" id="writing-preview"></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <button class="btn btn-eng btn-sm" id="copy-writing-btn">📋 Скопіювати текст</button>
              <button class="btn btn-outline btn-sm" id="listen-writing-btn">🔊 Прослухати свій текст</button>
            </div>
          </div>
        </div>
        <details style="margin-top:14px;">
          <summary style="cursor:pointer;font-weight:700;color:var(--eng-primary);">👀 Подивитися зразок готового твору (Model Text)</summary>
          <p style="margin:10px 0 0;padding:12px;background:#fff;border-radius:10px;border:1px solid var(--border);">${escapeHtml(writing.model)}</p>
        </details>
      </div>
    `;

    const preview = container.querySelector('#writing-preview');
    const countEl = container.querySelector('#writing-word-count');

    function updatePreview() {
      const text = writing.buildTemplate(values);
      preview.textContent = text;
      const wordsCount = text.trim().split(/\s+/).filter(Boolean).length;
      countEl.textContent = `${wordsCount} слів`;
    }

    container.querySelectorAll('input[data-fid]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        values[e.target.dataset.fid] = e.target.value;
        updatePreview();
      });
    });

    container.querySelector('#fill-demo-btn').addEventListener('click', () => {
      writing.fields.forEach((f) => {
        values[f.id] = f.placeholder;
        container.querySelector(`#wf-${f.id}`).value = f.placeholder;
      });
      updatePreview();
    });

    container.querySelector('#copy-writing-btn').addEventListener('click', () => {
      navigator.clipboard?.writeText(preview.textContent);
      window.EduApp.toast('Текст скопійовано!');
    });

    container.querySelector('#listen-writing-btn').addEventListener('click', () => {
      speakText(preview.textContent);
    });

    updatePreview();
  }

  return {
    speakText,
    stopSpeech,
    renderReadingPlayer,
    renderQuiz,
    renderFlashcards,
    renderMatcher,
    renderMemoryGame,
    renderScrambleGame,
    renderWritingBuilder
  };
})();
