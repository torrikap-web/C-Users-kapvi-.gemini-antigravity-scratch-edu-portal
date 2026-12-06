window.EduInfographics = (function () {
  const wrap = (viewBox, inner, caption) => `
    <div class="infographic-wrap">
      <svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${caption}">
        ${inner}
      </svg>
      <div class="infographic-caption">📊 Інфографіка: ${caption}</div>
    </div>
  `;

  const charts = {
    // ================= INFORMATICS 5 =================
    'info-5-1': () => wrap('0 0 760 230', `
      <rect x="0" y="0" width="760" height="230" rx="18" fill="#F8FAFC"/>
      <text x="380" y="30" text-anchor="middle" font-size="16" font-weight="800" fill="#1E1B4B" font-family="Nunito, sans-serif">4 основні інформаційні процеси</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="30" y="55" width="150" height="115" rx="14" fill="#EEF2FF" stroke="#6366F1" stroke-width="2"/>
        <text x="105" y="92" font-size="28">📥</text>
        <text x="105" y="122" font-size="14" font-weight="700" fill="#312E81">Пошук / Збір</text>
        <text x="105" y="144" font-size="11" fill="#475569">Отримання даних</text>
        <text x="105" y="159" font-size="11" fill="#475569">з довкілля</text>

        <path d="M185 112 L210 112" stroke="#6366F1" stroke-width="3" marker-end="url(#arr)"/>

        <rect x="215" y="55" width="150" height="115" rx="14" fill="#ECFEFF" stroke="#06B6D4" stroke-width="2"/>
        <text x="290" y="92" font-size="28">💾</text>
        <text x="290" y="122" font-size="14" font-weight="700" fill="#164E63">Зберігання</text>
        <text x="290" y="144" font-size="11" fill="#475569">Флешка, диск,</text>
        <text x="290" y="159" font-size="11" fill="#475569">хмара, зошит</text>

        <rect x="400" y="55" width="150" height="115" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
        <text x="475" y="92" font-size="28">⚙️</text>
        <text x="475" y="122" font-size="14" font-weight="700" fill="#78350F">Опрацювання</text>
        <text x="475" y="144" font-size="11" fill="#475569">Обчислення, зміна,</text>
        <text x="475" y="159" font-size="11" fill="#475569">створення нового</text>

        <rect x="585" y="55" width="150" height="115" rx="14" fill="#DCFCE7" stroke="#22C55E" stroke-width="2"/>
        <text x="660" y="92" font-size="28">📡</text>
        <text x="660" y="122" font-size="14" font-weight="700" fill="#14532D">Передавання</text>
        <text x="660" y="144" font-size="11" fill="#475569">Повідомлення,</text>
        <text x="660" y="159" font-size="11" fill="#475569">дзвінок, чат</text>
      </g>
      <path d="M182 112 L212 112 M367 112 L397 112 M552 112 L582 112" stroke="#4F46E5" stroke-width="3" stroke-dasharray="4 2"/>
      <rect x="30" y="184" width="705" height="32" rx="10" fill="#E0E7FF"/>
      <text x="380" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="#312E81">💡 Об'єкт (Смартфон) → Властивості (Колір, Пам'ять) → Значення (Чорний, 128 ГБ)</text>
    `, 'Інформаційні процеси та властивості об’єктів'),

    'info-5-2': () => wrap('0 0 760 230', `
      <rect x="0" y="0" width="760" height="230" rx="18" fill="#F8FAFC"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#1E1B4B">Як працює Інтернет і правила кібербезпеки</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="35" y="50" width="130" height="90" rx="14" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
        <text x="100" y="85" font-size="26">💻</text>
        <text x="100" y="110" font-size="13" font-weight="700" fill="#1E1B4B">Твій пристрій</text>
        <text x="100" y="126" font-size="10.5" fill="#64748B">(Браузер-клієнт)</text>

        <line x1="168" y1="95" x2="235" y2="95" stroke="#06B6D4" stroke-width="3"/>
        <rect x="238" y="50" width="120" height="90" rx="14" fill="#ECFEFF" stroke="#06B6D4" stroke-width="2"/>
        <text x="298" y="85" font-size="26">📶</text>
        <text x="298" y="110" font-size="13" font-weight="700" fill="#164E63">Роутер</text>
        <text x="298" y="126" font-size="10.5" fill="#64748B">Маршрутизатор</text>

        <line x1="361" y1="95" x2="428" y2="95" stroke="#06B6D4" stroke-width="3"/>
        <rect x="430" y="50" width="130" height="90" rx="14" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
        <text x="495" y="85" font-size="26">🌐</text>
        <text x="495" y="110" font-size="13" font-weight="700" fill="#1E1B4B">Сервер сайту</text>
        <text x="495" y="126" font-size="10.5" fill="#64748B">Зберігає сторінки</text>

        <rect x="585" y="48" width="150" height="162" rx="14" fill="#FFF1F2" stroke="#E11D48" stroke-width="2"/>
        <text x="660" y="72" font-size="13" font-weight="800" fill="#9F1239">🛡️ 4 правила захисту</text>
        <text x="660" y="96" font-size="11" fill="#334155">1. Складний пароль</text>
        <text x="660" y="118" font-size="11" fill="#334155">2. Замок HTTPS 🔒</text>
        <text x="660" y="140" font-size="11" fill="#334155">3. Не кажи адресу/PIN</text>
        <text x="660" y="162" font-size="11" fill="#334155">4. Перевіряй джерела</text>
        <text x="660" y="190" font-size="10.5" font-weight="700" fill="#BE123C">Кібербезпека = спокій!</text>
      </g>
      <rect x="35" y="158" width="525" height="52" rx="12" fill="#FEF9C3" stroke="#EAB308"/>
      <text x="297" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#713F12">🔎 Лайфхак пошуку: використовуй "лапки" для точної фрази та знак -мінус для виключення</text>
      <text x="297" y="198" text-anchor="middle" font-size="11" fill="#854D0E">Наприклад: "сонячна система" -купити</text>
    `, 'Мережа Інтернет та правила безпечного пошуку'),

    'info-5-3': () => wrap('0 0 760 220', `
      <rect x="0" y="0" width="760" height="220" rx="18" fill="#F8FAFC"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#1E1B4B">Золоті правила ідеальної презентації</text>
      <g font-family="Inter, sans-serif">
        <rect x="30" y="48" width="215" height="145" rx="14" fill="#FFFFFF" stroke="#6366F1" stroke-width="2"/>
        <rect x="45" y="62" width="185" height="28" rx="6" fill="#4F46E5"/>
        <text x="137" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">1. Титульний слайд</text>
        <text x="137" y="114" text-anchor="middle" font-size="12" fill="#334155">• Коротка назва теми</text>
        <text x="137" y="136" text-anchor="middle" font-size="12" fill="#334155">• Автор і клас</text>
        <text x="137" y="158" text-anchor="middle" font-size="12" fill="#334155">• 1 влучна картинка</text>

        <rect x="272" y="48" width="215" height="145" rx="14" fill="#FFFFFF" stroke="#06B6D4" stroke-width="2"/>
        <rect x="287" y="62" width="185" height="28" rx="6" fill="#0891B2"/>
        <text x="380" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">2. Правило «6 × 6»</text>
        <text x="380" y="114" text-anchor="middle" font-size="12" fill="#334155">• До 6 рядків на слайді</text>
        <text x="380" y="136" text-anchor="middle" font-size="12" fill="#334155">• До 6 слів у рядку</text>
        <text x="380" y="158" text-anchor="middle" font-size="12" fill="#334155">• Розмір шрифту ≥ 24 pt</text>

        <rect x="515" y="48" width="215" height="145" rx="14" fill="#FFFFFF" stroke="#10B981" stroke-width="2"/>
        <rect x="530" y="62" width="185" height="28" rx="6" fill="#059669"/>
        <text x="622" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="#FFF">3. Дизайн і контраст</text>
        <text x="622" y="114" text-anchor="middle" font-size="12" fill="#334155">• Світлий фон — темний текст</text>
        <text x="622" y="136" text-anchor="middle" font-size="12" fill="#334155">• 1–2 шрифти на всю роботу</text>
        <text x="622" y="158" text-anchor="middle" font-size="12" fill="#334155">• Помірна анімація</text>
      </g>
    `, 'Структура та дизайн комп’ютерної презентації'),

    'info-5-4': () => wrap('0 0 760 220', `
      <rect x="0" y="0" width="760" height="220" rx="18" fill="#F8FAFC"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#1E1B4B">Ієрархія текстового документа та форматування</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="35" y="54" width="145" height="78" rx="12" fill="#EEF2FF" stroke="#6366F1" stroke-width="2"/>
        <text x="107" y="84" font-size="22" font-weight="800" fill="#4338CA">А</text>
        <text x="107" y="108" font-size="12.5" font-weight="700" fill="#1E1B4B">Символ</text>
        <text x="107" y="123" font-size="10.5" fill="#64748B">Шрифт, розмір, колір</text>

        <rect x="215" y="54" width="145" height="78" rx="12" fill="#ECFEFF" stroke="#06B6D4" stroke-width="2"/>
        <text x="287" y="84" font-size="17" font-weight="800" fill="#0E7490">Слово</text>
        <text x="287" y="108" font-size="12.5" font-weight="700" fill="#1E1B4B">Між пробілами</text>
        <text x="287" y="123" font-size="10.5" fill="#64748B">Тільки 1 пробіл!</text>

        <rect x="395" y="54" width="145" height="78" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
        <text x="467" y="84" font-size="17" font-weight="800" fill="#B45309">Абзац ¶</text>
        <text x="467" y="108" font-size="12.5" font-weight="700" fill="#1E1B4B">Enter → новий абзац</text>
        <text x="467" y="123" font-size="10.5" fill="#64748B">Вирівнювання, відступ</text>

        <rect x="575" y="54" width="150" height="78" rx="12" fill="#DCFCE7" stroke="#22C55E" stroke-width="2"/>
        <text x="650" y="84" font-size="22">📄</text>
        <text x="650" y="108" font-size="12.5" font-weight="700" fill="#1E1B4B">Сторінка</text>
        <text x="650" y="123" font-size="10.5" fill="#64748B">Поля, орієнтація</text>
      </g>
      <rect x="35" y="150" width="690" height="50" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="380" y="172" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1E293B">⌨️ Гарячі клавіші: Ctrl+C (Копіювати) • Ctrl+V (Вставити) • Ctrl+Z (Скасувати) • Ctrl+S (Зберегти)</text>
      <text x="380" y="190" text-anchor="middle" font-size="11" fill="#64748B">Редагування = зміна змісту (виправлення помилок) • Форматування = зміна зовнішнього вигляду</text>
    `, 'Будова текстового документа та гарячі клавіші'),

    'info-5-5': () => wrap('0 0 760 230', `
      <rect x="0" y="0" width="760" height="230" rx="18" fill="#F8FAFC"/>
      <text x="380" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#1E1B4B">3 базові алгоритмічні структури</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="25" y="45" width="220" height="165" rx="14" fill="#EEF2FF" stroke="#6366F1" stroke-width="2"/>
        <text x="135" y="68" font-size="13" font-weight="800" fill="#312E81">1. Слідування (Лінійний)</text>
        <rect x="75" y="82" width="120" height="28" rx="6" fill="#FFF" stroke="#6366F1"/><text x="135" y="100" font-size="11">Крок 1</text>
        <line x1="135" y1="110" x2="135" y2="124" stroke="#4F46E5" stroke-width="2"/>
        <rect x="75" y="124" width="120" height="28" rx="6" fill="#FFF" stroke="#6366F1"/><text x="135" y="142" font-size="11">Крок 2</text>
        <line x1="135" y1="152" x2="135" y2="166" stroke="#4F46E5" stroke-width="2"/>
        <rect x="75" y="166" width="120" height="28" rx="6" fill="#FFF" stroke="#6366F1"/><text x="135" y="184" font-size="11">Крок 3</text>

        <rect x="270" y="45" width="220" height="165" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
        <text x="380" y="68" font-size="13" font-weight="800" fill="#78350F">2. Розгалуження (ЯКЩО)</text>
        <polygon points="380,82 435,108 380,134 325,108" fill="#FFF" stroke="#D97706" stroke-width="2"/>
        <text x="380" y="112" font-size="11" font-weight="700">Умова?</text>
        <text x="315" y="146" font-size="10.5" font-weight="700" fill="#15803D">ТАК</text>
        <text x="445" y="146" font-size="10.5" font-weight="700" fill="#B91C1C">НІ</text>
        <rect x="285" y="155" width="75" height="32" rx="6" fill="#DCFCE7" stroke="#16A34A"/><text x="322" y="175" font-size="10.5">Дія А</text>
        <rect x="400" y="155" width="75" height="32" rx="6" fill="#FEE2E2" stroke="#DC2626"/><text x="437" y="175" font-size="10.5">Дія Б</text>

        <rect x="515" y="45" width="220" height="165" rx="14" fill="#ECFEFF" stroke="#06B6D4" stroke-width="2"/>
        <text x="625" y="68" font-size="13" font-weight="800" fill="#164E63">3. Повторення (Цикл)</text>
        <circle cx="625" cy="132" r="46" fill="#FFF" stroke="#0891B2" stroke-width="3" stroke-dasharray="10 4"/>
        <text x="625" y="128" font-size="22">🔁</text>
        <text x="625" y="150" font-size="11" font-weight="700" fill="#0E7490">Повторити N разів</text>
        <text x="625" y="196" font-size="11" fill="#475569">Економить код у десятки разів!</text>
      </g>
    `, 'Базові структури алгоритмів: лінійний, розгалуження, цикл'),

    // ================= INFORMATICS 7 =================
    'info-7-1': () => wrap('0 0 760 220', `
      <rect x="0" y="0" width="760" height="220" rx="18" fill="#F8FAFC"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#1E1B4B">Персональний цифровий простір і хмарні сервіси</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="30" y="48" width="210" height="150" rx="14" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
        <text x="135" y="76" font-size="13.5" font-weight="800" fill="#312E81">📁 Локальне сховище</text>
        <text x="135" y="105" font-size="11.5" fill="#334155">SSD / HDD / USB-флешка</text>
        <text x="135" y="128" font-size="11.5" fill="#15803D">✓ Працює без Інтернету</text>
        <text x="135" y="150" font-size="11.5" fill="#B91C1C">✗ Доступ лише з 1 пристрою</text>
        <text x="135" y="176" font-size="11" fill="#64748B">Шлях: D:\\Навчання\\Проєкт.pdf</text>

        <rect x="275" y="48" width="210" height="150" rx="14" fill="#ECFEFF" stroke="#06B6D4" stroke-width="2"/>
        <text x="380" y="76" font-size="13.5" font-weight="800" fill="#164E63">☁️ Хмарне сховище</text>
        <text x="380" y="105" font-size="11.5" fill="#334155">Google Диск, OneDrive</text>
        <text x="380" y="128" font-size="11.5" fill="#15803D">✓ Доступ з будь-якого гаджета</text>
        <text x="380" y="150" font-size="11.5" fill="#15803D">✓ Спільний доступ та автозбереження</text>
        <text x="380" y="176" font-size="11" fill="#64748B">Потрібен обліковий запис + 2FA</text>

        <rect x="520" y="48" width="210" height="150" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
        <text x="625" y="76" font-size="13.5" font-weight="800" fill="#78350F">🔍 Фактчекінг</text>
        <text x="625" y="105" font-size="11.5" fill="#334155">1. Хто автор / першоджерело?</text>
        <text x="625" y="128" font-size="11.5" fill="#334155">2. Чи є дата та докази?</text>
        <text x="625" y="150" font-size="11.5" fill="#334155">3. Перевір у 2–3 інших ЗМІ</text>
        <text x="625" y="176" font-size="11" font-weight="700" fill="#B45309">Уникай клікбейту!</text>
      </g>
    `, 'Порівняння локального та хмарного зберігання, фактчекінг'),

    'info-7-2': () => wrap('0 0 760 210', `
      <rect x="0" y="0" width="760" height="210" rx="18" fill="#F8FAFC"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#1E1B4B">Рівні доступу під час спільної роботи в хмарі</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="35" y="52" width="210" height="135" rx="14" fill="#F1F5F9" stroke="#64748B" stroke-width="2"/>
        <text x="140" y="84" font-size="26">👁️</text>
        <text x="140" y="112" font-size="14" font-weight="800" fill="#1E293B">Читач (Перегляд)</text>
        <text x="140" y="136" font-size="11.5" fill="#475569">Може читати і копіювати,</text>
        <text x="140" y="154" font-size="11.5" fill="#475569">але НЕ змінює документ.</text>

        <rect x="275" y="52" width="210" height="135" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
        <text x="380" y="84" font-size="26">💬</text>
        <text x="380" y="112" font-size="14" font-weight="800" fill="#78350F">Коментатор</text>
        <text x="380" y="136" font-size="11.5" fill="#475569">Залишає поради й правки,</text>
        <text x="380" y="154" font-size="11.5" fill="#475569">які власник схвалює.</text>

        <rect x="515" y="52" width="210" height="135" rx="14" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
        <text x="620" y="84" font-size="26">✏️</text>
        <text x="620" y="112" font-size="14" font-weight="800" fill="#14532D">Редактор</text>
        <text x="620" y="136" font-size="11.5" fill="#475569">Має повний доступ змінювати</text>
        <text x="620" y="154" font-size="11.5" fill="#475569">текст, таблиці, слайди разом.</text>
      </g>
    `, 'Ролі доступу при колективній роботі над онлайн-документами'),

    'info-7-3': () => wrap('0 0 760 220', `
      <rect x="0" y="0" width="760" height="220" rx="18" fill="#F8FAFC"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#1E1B4B">Змінні, події та вкладені цикли в програмуванні</text>
      <g font-family="Inter, sans-serif">
        <rect x="30" y="48" width="215" height="148" rx="14" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
        <text x="137" y="75" text-anchor="middle" font-size="13.5" font-weight="800" fill="#312E81">📦 Змінна (Variable)</text>
        <rect x="72" y="90" width="130" height="45" rx="8" fill="#FFF" stroke="#6366F1"/>
        <text x="137" y="110" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#4338CA">score = 10</text>
        <text x="137" y="126" text-anchor="middle" font-size="10.5" fill="#64748B">іменована комірка пам'яті</text>
        <text x="137" y="162" text-anchor="middle" font-size="11.5" fill="#334155">Типи: число, рядок, True/False</text>

        <rect x="272" y="48" width="215" height="148" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
        <text x="380" y="75" text-anchor="middle" font-size="13.5" font-weight="800" fill="#78350F">⚡ Події + Умови</text>
        <text x="380" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#92400E">if score &gt;= 10:</text>
        <text x="380" y="126" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#15803D">  print("Перемога!")</text>
        <text x="380" y="146" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#92400E">else:</text>
        <text x="380" y="166" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#B91C1C">  print("Спробуй ще")</text>

        <rect x="515" y="48" width="215" height="148" rx="14" fill="#ECFEFF" stroke="#06B6D4" stroke-width="2"/>
        <text x="622" y="75" text-anchor="middle" font-size="13.5" font-weight="800" fill="#164E63">🔄 Цикл for / while</text>
        <text x="622" y="108" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#0E7490">for i in range(4):</text>
        <text x="622" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#0E7490">  forward(100)</text>
        <text x="622" y="148" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#0E7490">  right(90)</text>
        <text x="622" y="176" text-anchor="middle" font-size="11" fill="#475569">Намалює квадрат за 4 повтори</text>
      </g>
    `, 'Змінні, розгалуження та цикли'),

    'info-7-4': () => wrap('0 0 760 215', `
      <rect x="0" y="0" width="760" height="215" rx="18" fill="#F8FAFC"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#1E1B4B">Растрова vs Векторна графіка та Мультимедіа</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="30" y="48" width="225" height="145" rx="14" fill="#FFF1F2" stroke="#E11D48" stroke-width="2"/>
        <text x="142" y="74" font-size="14" font-weight="800" fill="#9F1239">🟦 Растрова графіка</text>
        <text x="142" y="98" font-size="11.5" fill="#334155">Складається з пікселів (крапок)</text>
        <text x="142" y="120" font-size="11.5" fill="#334155">Фотографії, скріншоти</text>
        <text x="142" y="142" font-size="11.5" fill="#B91C1C">При збільшенні втрачає якість</text>
        <text x="142" y="168" font-size="11" font-weight="700" fill="#9F1239">Формати: .JPG, .PNG, .WEBP</text>

        <rect x="270" y="48" width="225" height="145" rx="14" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
        <text x="382" y="74" font-size="14" font-weight="800" fill="#312E81">📐 Векторна графіка</text>
        <text x="382" y="98" font-size="11.5" fill="#334155">Математичні фігури та лінії</text>
        <text x="382" y="120" font-size="11.5" fill="#334155">Логотипи, іконки, схеми</text>
        <text x="382" y="142" font-size="11.5" fill="#15803D">Масштабується без втрат!</text>
        <text x="382" y="168" font-size="11" font-weight="700" fill="#312E81">Формати: .SVG, .AI, .CDR</text>

        <rect x="510" y="48" width="220" height="145" rx="14" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
        <text x="620" y="74" font-size="14" font-weight="800" fill="#14532D">🎬 Аудіо та Відео</text>
        <text x="620" y="102" font-size="11.5" fill="#334155">Аудіо: .MP3, .WAV</text>
        <text x="620" y="124" font-size="11.5" fill="#334155">Відео: .MP4 (24–60 кадрів/с)</text>
        <text x="620" y="148" font-size="11.5" fill="#334155">Монтаж: доріжки, нарізка,</text>
        <text x="620" y="166" font-size="11.5" fill="#334155">титри, баланс звуку</text>
      </g>
    `, 'Типи комп’ютерної графіки та формати мультимедіа'),

    // ================= STEM =================
    'stem-intro': () => wrap('0 0 760 225', `
      <rect x="0" y="0" width="760" height="225" rx="18" fill="#F0FDF4"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#064E3B">Акронім STEM та інженерний цикл проєкту</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="30" y="48" width="160" height="90" rx="14" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
        <text x="110" y="80" font-size="24" font-weight="900" fill="#1D4ED8">S</text>
        <text x="110" y="104" font-size="13" font-weight="700">Science (Наука)</text>
        <text x="110" y="122" font-size="10.5" fill="#334155">Фізика, біологія, хімія</text>

        <rect x="210" y="48" width="160" height="90" rx="14" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/>
        <text x="290" y="80" font-size="24" font-weight="900" fill="#6D28D9">T</text>
        <text x="290" y="104" font-size="13" font-weight="700">Technology</text>
        <text x="290" y="122" font-size="10.5" fill="#334155">Цифрові інструменти</text>

        <rect x="390" y="48" width="160" height="90" rx="14" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
        <text x="470" y="80" font-size="24" font-weight="900" fill="#B45309">E</text>
        <text x="470" y="104" font-size="13" font-weight="700">Engineering</text>
        <text x="470" y="122" font-size="10.5" fill="#334155">Конструювання й макети</text>

        <rect x="570" y="48" width="160" height="90" rx="14" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
        <text x="650" y="80" font-size="24" font-weight="900" fill="#15803D">M</text>
        <text x="650" y="104" font-size="13" font-weight="700">Mathematics</text>
        <text x="650" y="122" font-size="10.5" fill="#334155">Розрахунки, геометрія</text>

        <rect x="30" y="156" width="700" height="48" rx="12" fill="#FFFFFF" stroke="#10B981" stroke-width="2"/>
        <text x="380" y="185" text-anchor="middle" font-size="13" font-weight="800" fill="#065F46">🔄 Ідея → Проєктування → Прототип → Тестування → Покращення → Презентація</text>
      </g>
    `, 'Розшифровка STEM та етапи створення проєкту'),

    'stem-m1': () => wrap('0 0 760 215', `
      <rect x="0" y="0" width="760" height="215" rx="18" fill="#F0FDF4"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#064E3B">Модуль «Людина — людина»: Команда та комунікація</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="35" y="52" width="160" height="135" rx="14" fill="#FFF" stroke="#059669" stroke-width="2"/>
        <text x="115" y="86" font-size="28">🧭</text>
        <text x="115" y="114" font-size="13" font-weight="800" fill="#065F46">Лідер / Менеджер</text>
        <text x="115" y="138" font-size="11" fill="#475569">Координує план, час</text>
        <text x="115" y="154" font-size="11" fill="#475569">та задачі команди</text>

        <rect x="212" y="52" width="160" height="135" rx="14" fill="#FFF" stroke="#0284C7" stroke-width="2"/>
        <text x="292" y="86" font-size="28">🔬</text>
        <text x="292" y="114" font-size="13" font-weight="800" fill="#075985">Дослідник</text>
        <text x="292" y="138" font-size="11" fill="#475569">Проводить опитування,</text>
        <text x="292" y="154" font-size="11" fill="#475569">збирає факти та дані</text>

        <rect x="388" y="52" width="160" height="135" rx="14" fill="#FFF" stroke="#D97706" stroke-width="2"/>
        <text x="468" y="86" font-size="28">🛠️</text>
        <text x="468" y="114" font-size="13" font-weight="800" fill="#92400E">Інженер / Дизайнер</text>
        <text x="468" y="138" font-size="11" fill="#475569">Створює рішення</text>
        <text x="468" y="154" font-size="11" fill="#475569">та візуальний макет</text>

        <rect x="565" y="52" width="160" height="135" rx="14" fill="#FFF" stroke="#9333EA" stroke-width="2"/>
        <text x="645" y="86" font-size="28">🎤</text>
        <text x="645" y="114" font-size="13" font-weight="800" fill="#6B21A8">Спікер</text>
        <text x="645" y="138" font-size="11" fill="#475569">Готує захист і</text>
        <text x="645" y="154" font-size="11" fill="#475569">презентує результат</text>
      </g>
    `, 'Розподіл ролей у STEM-команді та взаємодія людей'),

    'stem-m2': () => wrap('0 0 760 220', `
      <rect x="0" y="0" width="760" height="220" rx="18" fill="#F0FDF4"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#064E3B">Модуль «Людина — техніка»: Прості механізми</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="30" y="50" width="220" height="145" rx="14" fill="#FFF" stroke="#059669" stroke-width="2"/>
        <line x1="65" y1="110" x2="215" y2="95" stroke="#0F172A" stroke-width="5" stroke-linecap="round"/>
        <polygon points="140,104 125,130 155,130" fill="#F59E0B"/>
        <rect x="65" y="88" width="24" height="20" fill="#3B82F6" rx="3"/>
        <text x="140" y="155" font-size="13.5" font-weight="800" fill="#065F46">Важіль</text>
        <text x="140" y="174" font-size="11" fill="#475569">Гойдалка, ножиці, тачка</text>

        <rect x="270" y="50" width="220" height="145" rx="14" fill="#FFF" stroke="#0284C7" stroke-width="2"/>
        <polygon points="310,130 450,130 450,80" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
        <circle cx="385" cy="96" r="12" fill="#F59E0B"/>
        <text x="380" y="155" font-size="13.5" font-weight="800" fill="#075985">Похила площина</text>
        <text x="380" y="174" font-size="11" fill="#475569">Пандус, гірка, гвинт</text>

        <rect x="510" y="50" width="220" height="145" rx="14" fill="#FFF" stroke="#7C3AED" stroke-width="2"/>
        <circle cx="620" cy="95" r="22" fill="#EDE9FE" stroke="#7C3AED" stroke-width="3"/>
        <line x1="600" y1="95" x2="600" y2="132" stroke="#475569" stroke-width="3"/>
        <line x1="640" y1="95" x2="640" y2="132" stroke="#475569" stroke-width="3"/>
        <rect x="630" y="122" width="20" height="16" fill="#10B981" rx="2"/>
        <text x="620" y="155" font-size="13.5" font-weight="800" fill="#5B21B6">Блок і колесо</text>
        <text x="620" y="174" font-size="11" fill="#475569">Кран, колодязь, велосипед</text>
      </g>
    `, 'Три основні прості механізми, що полегшують роботу людини'),

    'stem-m3': () => wrap('0 0 760 220', `
      <rect x="0" y="0" width="760" height="220" rx="18" fill="#ECFDF5"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#064E3B">Модуль «Людина — природа»: Екосистема та зелена енергія</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="35" y="50" width="330" height="145" rx="14" fill="#FFF" stroke="#10B981" stroke-width="2"/>
        <text x="200" y="75" font-size="13.5" font-weight="800" fill="#065F46">💧 Колообіг води в природі</text>
        <text x="95" y="110" font-size="22">🌊</text><text x="95" y="130" font-size="11">Випаровування</text>
        <text x="200" y="110" font-size="22">☁️</text><text x="200" y="130" font-size="11">Конденсація</text>
        <text x="305" y="110" font-size="22">🌧️</text><text x="305" y="130" font-size="11">Опади</text>
        <path d="M120 112 L175 112 M225 112 L280 112" stroke="#0EA5E9" stroke-width="2.5"/>
        <text x="200" y="172" font-size="11" font-weight="700" fill="#0369A1">Сонце нагріває воду → пара підіймається → дощ живить землю</text>

        <rect x="395" y="50" width="330" height="145" rx="14" fill="#FFF" stroke="#F59E0B" stroke-width="2"/>
        <text x="560" y="75" font-size="13.5" font-weight="800" fill="#92400E">🌱 Відновлювана енергія та 3R</text>
        <text x="465" y="112" font-size="24">☀️</text><text x="465" y="132" font-size="11">Сонячна</text>
        <text x="560" y="112" font-size="24">🌬️</text><text x="560" y="132" font-size="11">Вітрова</text>
        <text x="655" y="112" font-size="24">♻️</text><text x="655" y="132" font-size="11">Переробка</text>
        <text x="560" y="172" font-size="11" font-weight="700" fill="#047857">Reduce (Зменшуй) • Reuse (Повторно) • Recycle (Переробляй)</text>
      </g>
    `, 'Колообіг води та принципи екологічної енергетики'),

    'stem-m4': () => wrap('0 0 760 215', `
      <rect x="0" y="0" width="760" height="215" rx="18" fill="#FFF7ED"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#7C2D12">Модуль «Людина — образ»: Дизайн, симетрія та ергономіка</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="35" y="50" width="215" height="142" rx="14" fill="#FFF" stroke="#F97316" stroke-width="2"/>
        <line x1="142" y1="68" x2="142" y2="140" stroke="#EF4444" stroke-width="2" stroke-dasharray="4 3"/>
        <path d="M142 75 C110 75 100 120 142 132" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
        <path d="M142 75 C174 75 184 120 142 132" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
        <text x="142" y="160" font-size="13" font-weight="800" fill="#9A3412">Симетрія та баланс</text>
        <text x="142" y="177" font-size="10.5" fill="#475569">Гармонія у природі й архітектурі</text>

        <rect x="272" y="50" width="215" height="142" rx="14" fill="#FFF" stroke="#EC4899" stroke-width="2"/>
        <circle cx="355" cy="100" r="22" fill="#EF4444" opacity="0.85"/>
        <circle cx="385" cy="100" r="22" fill="#3B82F6" opacity="0.85"/>
        <circle cx="370" cy="82" r="22" fill="#FACC15" opacity="0.85"/>
        <text x="380" y="160" font-size="13" font-weight="800" fill="#9D174D">Колірна гармонія</text>
        <text x="380" y="177" font-size="10.5" fill="#475569">Теплі та холодні контрасти</text>

        <rect x="510" y="50" width="215" height="142" rx="14" fill="#FFF" stroke="#10B981" stroke-width="2"/>
        <text x="617" y="108" font-size="34">🪑</text>
        <text x="617" y="160" font-size="13" font-weight="800" fill="#065F46">Ергономіка</text>
        <text x="617" y="177" font-size="10.5" fill="#475569">Зручність і безпека для тіла</text>
      </g>
    `, 'Основи дизайну: симетрія, колір та ергономіка'),

    'stem-m5': () => wrap('0 0 760 220', `
      <rect x="0" y="0" width="760" height="220" rx="18" fill="#EFF6FF"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#1E3A8A">Модуль «Людина — знак»: Системи кодування інформації</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="30" y="50" width="220" height="145" rx="14" fill="#FFF" stroke="#3B82F6" stroke-width="2"/>
        <text x="140" y="80" font-size="13.5" font-weight="800" fill="#1D4ED8">📻 Азбука Морзе</text>
        <text x="140" y="112" font-family="JetBrains Mono, monospace" font-size="18" font-weight="800" fill="#0F172A">... --- ...</text>
        <text x="140" y="136" font-size="13" font-weight="700" fill="#DC2626">S O S</text>
        <text x="140" y="164" font-size="11" fill="#475569">Крапка (короткий) і тире (довгий)</text>

        <rect x="270" y="50" width="220" height="145" rx="14" fill="#FFF" stroke="#6366F1" stroke-width="2"/>
        <text x="380" y="80" font-size="13.5" font-weight="800" fill="#4338CA">💻 Двійковий код</text>
        <text x="380" y="112" font-family="JetBrains Mono, monospace" font-size="18" font-weight="800" fill="#0F172A">01000001 = A</text>
        <text x="380" y="136" font-size="12" font-weight="700" fill="#4F46E5">1 байт = 8 біт</text>
        <text x="380" y="164" font-size="11" fill="#475569">0 (нема струму) • 1 (є струм)</text>

        <rect x="510" y="50" width="220" height="145" rx="14" fill="#FFF" stroke="#10B981" stroke-width="2"/>
        <text x="620" y="80" font-size="13.5" font-weight="800" fill="#047857">🛡️ Знаки і Геральдика</text>
        <text x="620" y="114" font-size="28">🚸 ♻️ 🔱</text>
        <text x="620" y="144" font-size="11.5" fill="#334155">Дорожні знаки, символи,</text>
        <text x="620" y="164" font-size="11.5" fill="#334155">герби та QR-коди</text>
      </g>
    `, 'Знакові системи: Морзе, бінарний код і графічні символи'),

    // ================= ENGLISH GRAMMAR INFOGRAPHICS =================
    'eng-be': () => wrap('0 0 760 215', `
      <rect x="0" y="0" width="760" height="215" rx="18" fill="#FFF1F2"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#881337">Grammar Map: Verb TO BE (бути)</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="30" y="48" width="215" height="145" rx="14" fill="#FFF" stroke="#E11D48" stroke-width="2"/>
        <text x="137" y="82" font-size="24" font-weight="900" fill="#E11D48">AM</text>
        <text x="137" y="110" font-size="15" font-weight="700">I am (I'm)</text>
        <text x="137" y="138" font-size="12" fill="#475569">I am 10 years old.</text>
        <text x="137" y="162" font-size="11.5" fill="#9F1239">I am not / Am I...?</text>

        <rect x="272" y="48" width="215" height="145" rx="14" fill="#FFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="380" y="82" font-size="24" font-weight="900" fill="#7C3AED">IS</text>
        <text x="380" y="110" font-size="15" font-weight="700">He / She / It is ('s)</text>
        <text x="380" y="138" font-size="12" fill="#475569">She is from Ukraine.</text>
        <text x="380" y="162" font-size="11.5" fill="#6D28D9">isn't / Is she...?</text>

        <rect x="515" y="48" width="215" height="145" rx="14" fill="#FFF" stroke="#059669" stroke-width="2"/>
        <text x="622" y="82" font-size="24" font-weight="900" fill="#059669">ARE</text>
        <text x="622" y="110" font-size="15" font-weight="700">You / We / They are ('re)</text>
        <text x="622" y="138" font-size="12" fill="#475569">We are friends.</text>
        <text x="622" y="162" font-size="11.5" fill="#047857">aren't / Are you...?</text>
      </g>
    `, 'Дієслово TO BE (am / is / are)'),

    'eng-pres-simple': () => wrap('0 0 760 215', `
      <rect x="0" y="0" width="760" height="215" rx="18" fill="#FFF1F2"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#881337">Present Simple — Регулярні дії та факти</text>
      <g font-family="Inter, sans-serif">
        <rect x="30" y="48" width="340" height="145" rx="14" fill="#FFF" stroke="#E11D48" stroke-width="2"/>
        <text x="200" y="75" text-anchor="middle" font-size="14" font-weight="800" fill="#9F1239">➕ Ствердження</text>
        <text x="50" y="106" font-size="13" font-weight="700">I / You / We / They + <tspan fill="#059669">V1</tspan></text>
        <text x="50" y="128" font-size="12" fill="#475569">We play football every day.</text>
        <text x="50" y="156" font-size="13" font-weight="700">He / She / It + <tspan fill="#E11D48">V1 + s/es</tspan></text>
        <text x="50" y="178" font-size="12" fill="#475569">She plays / watches TV.</text>

        <rect x="390" y="48" width="340" height="145" rx="14" fill="#FFF" stroke="#8B5CF6" stroke-width="2"/>
        <text x="560" y="75" text-anchor="middle" font-size="14" font-weight="800" fill="#5B21B6">❓ Запитання та ➖ Заперечення</text>
        <text x="410" y="106" font-size="13" font-weight="700"><tspan fill="#2563EB">Do / don't</tspan> (I, you, we, they)</text>
        <text x="410" y="128" font-size="12" fill="#475569">Do you like music? — No, I don't.</text>
        <text x="410" y="156" font-size="13" font-weight="700"><tspan fill="#E11D48">Does / doesn't</tspan> (he, she, it → без -s!)</text>
        <text x="410" y="178" font-size="12" fill="#475569">Does he live here? He doesn't like tea.</text>
      </g>
    `, 'Формула Present Simple (Do / Does, закінчення -s/-es)'),

    'eng-pres-cont': () => wrap('0 0 760 215', `
      <rect x="0" y="0" width="760" height="215" rx="18" fill="#F5F3FF"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#4C1D95">Present Simple (Завжди) vs Present Continuous (Зараз)</text>
      <g font-family="Inter, sans-serif">
        <rect x="30" y="50" width="335" height="140" rx="14" fill="#FFF" stroke="#64748B" stroke-width="2"/>
        <text x="197" y="78" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">🔁 Present Simple</text>
        <text x="197" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F172A">always • usually • often • every day</text>
        <text x="197" y="135" text-anchor="middle" font-size="13" fill="#1E293B">I <tspan font-weight="800" fill="#2563EB">wear</tspan> a school uniform every day.</text>
        <text x="197" y="165" text-anchor="middle" font-size="11.5" fill="#64748B">Звичка або постійний факт</text>

        <rect x="395" y="50" width="335" height="140" rx="14" fill="#FFF" stroke="#E11D48" stroke-width="2"/>
        <text x="562" y="78" text-anchor="middle" font-size="14" font-weight="800" fill="#BE123C">⚡ Present Continuous</text>
        <text x="562" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F172A">now • at the moment • Look!</text>
        <text x="562" y="135" text-anchor="middle" font-size="13" fill="#1E293B">I <tspan font-weight="800" fill="#E11D48">am wearing</tspan> jeans now.</text>
        <text x="562" y="165" text-anchor="middle" font-size="11.5" fill="#64748B">Формула: am / is / are + V-ing</text>
      </g>
    `, 'Порівняння Present Simple та Present Continuous'),

    'eng-count': () => wrap('0 0 760 215', `
      <rect x="0" y="0" width="760" height="215" rx="18" fill="#FFF1F2"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#881337">Злічувані та незлічувані іменники + some / any / much / many</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="30" y="50" width="225" height="142" rx="14" fill="#FFF" stroke="#16A34A" stroke-width="2"/>
        <text x="142" y="78" font-size="14" font-weight="800" fill="#15803D">🍎 Countable (Можна полічити)</text>
        <text x="142" y="106" font-size="12.5">an apple → three apples</text>
        <text x="142" y="134" font-size="12.5" font-weight="700" fill="#166534">How MANY apples?</text>
        <text x="142" y="162" font-size="11.5" fill="#475569">a few / many / a lot of</text>

        <rect x="268" y="50" width="225" height="142" rx="14" fill="#FFF" stroke="#2563EB" stroke-width="2"/>
        <text x="380" y="78" font-size="14" font-weight="800" fill="#1D4ED8">🥛 Uncountable (Рідини/сипучі)</text>
        <text x="380" y="106" font-size="12.5">water, sugar, bread, cheese</text>
        <text x="380" y="134" font-size="12.5" font-weight="700" fill="#1E40AF">How MUCH water?</text>
        <text x="380" y="162" font-size="11.5" fill="#475569">a little / much / a lot of</text>

        <rect x="506" y="50" width="224" height="142" rx="14" fill="#FFF" stroke="#E11D48" stroke-width="2"/>
        <text x="618" y="78" font-size="14" font-weight="800" fill="#9F1239">⚖️ SOME vs ANY</text>
        <text x="618" y="108" font-size="12.5"><tspan font-weight="800" fill="#16A34A">SOME</tspan> — у ➕ реченнях</text>
        <text x="618" y="132" font-size="11.5" fill="#475569">There is some milk.</text>
        <text x="618" y="158" font-size="12.5"><tspan font-weight="800" fill="#DC2626">ANY</tspan> — у ➖ та ❓ реченнях</text>
      </g>
    `, 'Countable/Uncountable, some/any, much/many'),

    'eng-comp': () => wrap('0 0 760 215', `
      <rect x="0" y="0" width="760" height="215" rx="18" fill="#F5F3FF"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#4C1D95">Ступені порівняння прикметників</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="35" y="120" width="180" height="70" rx="12" fill="#FFF" stroke="#94A3B8" stroke-width="2"/>
        <text x="125" y="148" font-size="14" font-weight="800">Base (Звичайний)</text>
        <text x="125" y="172" font-size="12.5" fill="#475569">fast • modern • good</text>

        <rect x="275" y="85" width="205" height="105" rx="12" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
        <text x="377" y="114" font-size="14" font-weight="800" fill="#312E81">Comparative (Вищий + than)</text>
        <text x="377" y="142" font-size="12.5">Короткі: fast<tspan font-weight="800" fill="#4F46E5">er</tspan> than</text>
        <text x="377" y="164" font-size="12.5">Довгі: <tspan font-weight="800" fill="#4F46E5">more</tspan> modern than</text>

        <rect x="520" y="50" width="210" height="140" rx="12" fill="#FCE7F3" stroke="#E11D48" stroke-width="2"/>
        <text x="625" y="80" font-size="14" font-weight="800" fill="#9F1239">Superlative (Найвищий)</text>
        <text x="625" y="110" font-size="12.5">Короткі: <tspan font-weight="800" fill="#E11D48">the</tspan> fast<tspan font-weight="800" fill="#E11D48">est</tspan></text>
        <text x="625" y="135" font-size="12.5">Довгі: <tspan font-weight="800" fill="#E11D48">the most</tspan> modern</text>
        <text x="625" y="165" font-size="11.5" font-weight="700" fill="#BE123C">★ good → better → the best</text>
      </g>
    `, 'Comparative & Superlative Adjectives'),

    'eng-past': () => wrap('0 0 760 215', `
      <rect x="0" y="0" width="760" height="215" rx="18" fill="#FFF1F2"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#881337">Past Simple — Завершена дія у минулому</text>
      <g font-family="Inter, sans-serif">
        <rect x="30" y="48" width="225" height="145" rx="14" fill="#FFF" stroke="#E11D48" stroke-width="2"/>
        <text x="142" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#9F1239">➕ Ствердження (V2)</text>
        <text x="48" y="106" font-size="12.5">• Правильні: <tspan font-weight="800" fill="#059669">V + -ed</tspan></text>
        <text x="58" y="126" font-size="12" fill="#475569">visit → visited, play → played</text>
        <text x="48" y="152" font-size="12.5">• Неправильні: <tspan font-weight="800" fill="#E11D48">2-га форма</tspan></text>
        <text x="58" y="172" font-size="12" fill="#475569">go → went, see → saw</text>

        <rect x="272" y="48" width="225" height="145" rx="14" fill="#FFF" stroke="#7C3AED" stroke-width="2"/>
        <text x="384" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#5B21B6">➖ та ❓ (DID забирає V2!)</text>
        <text x="290" y="108" font-size="12.5">I <tspan font-weight="800" fill="#DC2626">didn't go</tspan> (НЕ went!)</text>
        <text x="290" y="136" font-size="12.5"><tspan font-weight="800" fill="#2563EB">Did</tspan> you <tspan font-weight="800">see</tspan> the bear?</text>
        <text x="290" y="168" font-size="11.5" fill="#475569">was / were (для be без did)</text>

        <rect x="514" y="48" width="216" height="145" rx="14" fill="#FFF" stroke="#0284C7" stroke-width="2"/>
        <text x="622" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#075985">⏰ Слова-маркери</text>
        <text x="622" y="108" text-anchor="middle" font-size="12.5">yesterday</text>
        <text x="622" y="130" text-anchor="middle" font-size="12.5">last week / year</text>
        <text x="622" y="152" text-anchor="middle" font-size="12.5">two days ago</text>
        <text x="622" y="174" text-anchor="middle" font-size="12.5">in 2022</text>
      </g>
    `, 'Past Simple: правильні та неправильні дієслова'),

    'eng-future': () => wrap('0 0 760 215', `
      <rect x="0" y="0" width="760" height="215" rx="18" fill="#F5F3FF"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#4C1D95">Майбутній час: BE GOING TO vs WILL</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="35" y="50" width="330" height="140" rx="14" fill="#FFF" stroke="#059669" stroke-width="2"/>
        <text x="200" y="80" font-size="15" font-weight="800" fill="#065F46">🗓️ am / is / are + GOING TO + V1</text>
        <text x="200" y="110" font-size="12.5" font-weight="700">Заздалегідь обдуманий план / намір</text>
        <text x="200" y="138" font-size="12.5" fill="#334155">I am going to join the gym tomorrow.</text>
        <text x="200" y="166" font-size="11.5" fill="#047857">Також прогноз за очевидними ознаками</text>

        <rect x="395" y="50" width="330" height="140" rx="14" fill="#FFF" stroke="#E11D48" stroke-width="2"/>
        <text x="560" y="80" font-size="15" font-weight="800" fill="#9F1239">⚡ WILL / WON'T + V1</text>
        <text x="560" y="110" font-size="12.5" font-weight="700">Швидке рішення зараз / думка (I think)</text>
        <text x="560" y="138" font-size="12.5" fill="#334155">I'm thirsty. I'll drink some water!</text>
        <text x="560" y="166" font-size="11.5" fill="#BE123C">Обіцянки, прохання, передбачення</text>
      </g>
    `, 'Порівняння be going to та will'),

    'eng-perf': () => wrap('0 0 760 215', `
      <rect x="0" y="0" width="760" height="215" rx="18" fill="#FFF1F2"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#881337">Present Perfect — Результат на теперішній момент</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="35" y="48" width="690" height="62" rx="12" fill="#FFF" stroke="#E11D48" stroke-width="2"/>
        <text x="380" y="75" font-size="15" font-weight="800" fill="#9F1239">HAVE / HAS + V3 (Past Participle)</text>
        <text x="380" y="96" font-size="12" fill="#475569">I have just cleaned my room. • She has already finished her homework.</text>

        <rect x="35" y="124" width="215" height="72" rx="12" fill="#DCFCE7" stroke="#16A34A"/>
        <text x="142" y="150" font-size="13" font-weight="800" fill="#15803D">JUST (щойно)</text>
        <text x="142" y="174" font-size="11.5">I've just arrived!</text>

        <rect x="272" y="124" width="215" height="72" rx="12" fill="#DBEAFE" stroke="#2563EB"/>
        <text x="380" y="150" font-size="13" font-weight="800" fill="#1D4ED8">ALREADY (вже)</text>
        <text x="380" y="174" font-size="11.5">We've already eaten.</text>

        <rect x="510" y="124" width="215" height="72" rx="12" fill="#FEF3C7" stroke="#D97706"/>
        <text x="617" y="150" font-size="13" font-weight="800" fill="#92400E">YET (ще ні / вже?)</text>
        <text x="617" y="174" font-size="11.5">Haven't done it yet. (в кінці!)</text>
      </g>
    `, 'Present Perfect: формула та слова just, already, yet'),

    'eng-b1-modals': () => wrap('0 0 760 215', `
      <rect x="0" y="0" width="760" height="215" rx="18" fill="#F5F3FF"/>
      <text x="380" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#4C1D95">B1 Grammar Map: Модальні дієслова та Умовні речення</text>
      <g font-family="Inter, sans-serif" text-anchor="middle">
        <rect x="30" y="50" width="225" height="142" rx="14" fill="#FFF" stroke="#E11D48" stroke-width="2"/>
        <text x="142" y="76" font-size="14" font-weight="800" fill="#9F1239">🚦 Обов'язок і порада</text>
        <text x="142" y="106" font-size="12.5"><tspan font-weight="800">must / have to</tspan> — мусиш</text>
        <text x="142" y="130" font-size="12.5"><tspan font-weight="800">should</tspan> — варто (порада)</text>
        <text x="142" y="154" font-size="12.5"><tspan font-weight="800">mustn't</tspan> — заборонено!</text>
        <text x="142" y="176" font-size="11" fill="#64748B">don't have to = не обов'язково</text>

        <rect x="270" y="50" width="225" height="142" rx="14" fill="#FFF" stroke="#7C3AED" stroke-width="2"/>
        <text x="382" y="76" font-size="14" font-weight="800" fill="#5B21B6">🎯 First Conditional</text>
        <text x="382" y="108" font-size="12.5" font-weight="700">If + Present Simple, WILL + V1</text>
        <text x="382" y="136" font-size="12" fill="#334155">If we recycle plastic,</text>
        <text x="382" y="156" font-size="12" fill="#334155">our planet will be cleaner.</text>
        <text x="382" y="178" font-size="11" fill="#6D28D9">Реальна умова в майбутньому</text>

        <rect x="510" y="50" width="220" height="142" rx="14" fill="#FFF" stroke="#059669" stroke-width="2"/>
        <text x="620" y="76" font-size="14" font-weight="800" fill="#065F46">🔄 Passive Voice (B1)</text>
        <text x="620" y="108" font-size="12.5" font-weight="700">am/is/are/was + V3</text>
        <text x="620" y="136" font-size="12" fill="#334155">The telephone was invented</text>
        <text x="620" y="156" font-size="12" fill="#334155">by A. G. Bell in 1876.</text>
        <text x="620" y="178" font-size="11" fill="#047857">Акцент на дії, а не виконавці</text>
      </g>
    `, 'Модальні дієслова, First Conditional та Passive Voice')
  };

  return {
    render(id) {
      if (charts[id]) return charts[id]();
      return '';
    }
  };
})();
