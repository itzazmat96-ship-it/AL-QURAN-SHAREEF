import './style.css';

const app = document.querySelector('#app');

let quranData = [];
let pagesData = [];
let qaidaLessons = [];
let prophetsData = [];
let currentSurah = null;

async function loadQuran() {
  try {
    const response = await fetch('/data/quran.json');
    if (!response.ok) throw new Error('Quran data not found');
    quranData = await response.json();
    const pageResponse = await fetch('/data/pages.json');
    if (!pageResponse.ok) throw new Error('Page data not found');
    pagesData = await pageResponse.json();
      const qaidaResponse = await fetch('/data/qaida/lessons.json');
      if (!qaidaResponse.ok) throw new Error('Qaida data not found');
      qaidaLessons = await qaidaResponse.json();
    const prophetsResponse = await fetch('/data/prophets.json');
    if (!prophetsResponse.ok) throw new Error('Prophets data not found');
    prophetsData = await prophetsResponse.json();
    showHome();
  } catch (error) {
    app.innerHTML = '<main class="home"><h2>ডেটা লোড হয়নি</h2><p>ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।</p></main>';
  }
}

function showHome() {
  currentSurah = null;

  app.innerHTML = `
    <main class="home">
      <header class="top">
        <div class="logo">﷽</div>
        <h1>পবিত্র আল-কুরআন শরীফ</h1>
        <p>নূরানী শিক্ষা থেকে কোরআন পাঠ</p>
      </header>

      <section class="book-stage" aria-label="সাজসজ্জার খোলা বই">
        <div class="book-3d">
          <div class="book-cover left"><span>﷽</span></div>
          <div class="book-cover right"><span>۞</span></div>
          <div class="book-spine"></div>
        </div>
      </section>

      <div class="arabic-ribbon"><span>سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ</span></div>

      <section class="welcome">
        <div class="arabic">الْقُرْآنُ الْكَرِيمُ</div>
        <h2>আল-কুরআনুল কারীম</h2>
        <p>শিখুন • পড়ুন • বুঝুন</p>
      </section>

      <section class="books">
        <article class="book" id="qaida">
          <div class="symbol">ا ب ت ث</div>
          <h2>নূরানী কায়দা</h2>
          <p>আরবি হরফ ও কোরআন পড়ার প্রাথমিক শিক্ষা</p>
          <button id="qaidaBtn">শিক্ষা শুরু করুন</button>
        </article>

        <article class="book">
          <div class="symbol">القرآن</div>
          <h2>পবিত্র কোরআন শরীফ</h2>
          <p>সম্পূর্ণ ৩০ পারা ও ১১৪টি সূরা</p>
          <button id="quranBtn">কোরআন পড়ুন</button>
        </article>
        <article class="book" id="prophets">
          <div class="symbol">الأنبياء</div>
          <h2>নবীদের জীবনকাহিনী</h2>
          <p>কোরআনে নাম উল্লেখিত ২৫ জন নবীর পরিচয় ও শিক্ষা</p>
          <button id="prophetsBtn">কাহিনী পড়ুন</button>
        </article>
      </section>

      <footer>
        <p>Created & Developed by</p>
        <strong>MR KING AZMAT</strong>
      </footer>
    </main>
  `;

  document.querySelector('#quranBtn').addEventListener('click', () => showBookPage(1));
  document.querySelector('#qaidaBtn').addEventListener('click', showQaidaList);
  document.querySelector('#prophetsBtn').addEventListener('click', showProphetsList);
}


function showProphetsList() {
  app.innerHTML = `
    <main class="reader">
      <header class="reader-head">
        <button id="prophetsHome">← হোম</button>
        <h2>নবীদের জীবনকাহিনী</h2>
        <p>কোরআনে নাম উল্লেখিত নবীগণ</p>
      </header>
      <section class="surah-list">
        ${prophetsData.map(prophet => `
          <button class="surah-item" data-prophet="${prophet.id}">
            <span class="surah-number">${prophet.id}</span>
            <span class="surah-info">
              <strong>${prophet.name_bn}</strong>
              <small>${prophet.ref}</small>
            </span>
            <span class="surah-arabic">${prophet.name_ar}</span>
          </button>
        `).join('')}
      </section>
    </main>
  `;

  document.querySelector('#prophetsHome').addEventListener('click', showHome);
  document.querySelectorAll('[data-prophet]').forEach(button => {
    button.addEventListener('click', () => {
      showProphetDetail(Number(button.dataset.prophet));
    });
  });
}

function showProphetDetail(id) {
  const prophet = prophetsData.find(item => item.id === id);
  if (!prophet) return showProphetsList();

  app.innerHTML = `
    <main class="reader">
      <header class="reader-head">
        <button id="prophetBack">← নবীদের তালিকা</button>
        <h2>${prophet.name_bn}</h2>
        <p class="arabic">${prophet.name_ar}</p>
      </header>
      <section class="welcome">
        <h2>${prophet.name_bn}</h2>
        <p>${prophet.story_bn}</p>
        ${prophet.event_bn ? `<h3>বিশেষ ঘটনা</h3><p>${prophet.event_bn}</p>` : ''}
        ${prophet.lesson_bn ? `<h3>শিক্ষণীয় বিষয়</h3><p>${prophet.lesson_bn}</p>` : ''}
        <p><strong>কোরআনের রেফারেন্স:</strong></p>
        <p>${prophet.ref}</p>
      </section>
      <nav class="prophet-navigation">
        <button id="prevProphet" ${id <= 1 ? 'disabled' : ''}>← আগের নবী</button>
        <button id="nextProphet" ${id >= prophetsData.length ? 'disabled' : ''}>পরের নবী →</button>
      </nav>
      <footer>
        <p>কোরআনের আলোকে নবীদের শিক্ষা</p>
        <strong>MR KING AZMAT</strong>
      </footer>
    </main>
  `;

  document.querySelector('#prophetBack').addEventListener('click', showProphetsList);
  document.querySelector('#prevProphet')?.addEventListener('click', () => showProphetDetail(id - 1));
  document.querySelector('#nextProphet')?.addEventListener('click', () => showProphetDetail(id + 1));
}


function showQaidaList() {
  app.innerHTML = `
    <main class="reader">
      <header class="reader-head">
        <button id="qaidaHome">← হোম</button>
        <h2>নূরানী কায়দা</h2>
        <p>মৌলিক শিক্ষা থেকে তাজবিদ</p>
      </header>
      <section class="surah-list">
        ${qaidaLessons.map(lesson => `
          <button class="surah-item" data-lesson="${lesson.id}">
            <span class="surah-number">${lesson.id}</span>
            <span class="surah-info">
              <strong>${lesson.title_bn}</strong>
              <small>${lesson.title_ur || ''}</small>
            </span>
            <span class="surah-arabic">ا ب ت</span>
          </button>
        `).join('')}
      </section>
    </main>
  `;
  document.querySelector('#qaidaHome').addEventListener('click', showHome);
  document.querySelectorAll('[data-lesson]').forEach(button => {
    button.addEventListener('click', () => {
      showQaidaLesson(Number(button.dataset.lesson));
    });
  });
}

function showQaidaLesson(id) {
  const lesson = qaidaLessons.find(item => Number(item.id) === id);
  if (!lesson) return;

  const examples = lesson.examples || [];
  const letters = lesson.letters || [];

  app.innerHTML = `
    <main class="reader">
      <header class="reader-head">
        <button id="qaidaBack">← পাঠের তালিকা</button>
        <h2>${lesson.title_bn}</h2>
        <p>${lesson.title_ur || ''}</p>
      </header>
      <section class="mushaf-page">
        <h3>${lesson.title_bn}</h3>
        <p>${lesson.description_bn || ''}</p>
        <p>${lesson.explanation_bn || ''}</p>
        ${letters.length ? `
          <div class="qaida-examples">
            ${letters.map(item => `
              <div class="qaida-example">
                <strong dir="rtl">${item.ar || item.letter || ''}</strong>
                <span>${item.bn || ''}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
        ${examples.length ? `
          <div class="qaida-examples">
            ${examples.map(item => `
              <div class="qaida-example">
                <strong class="qaida-arabic" dir="rtl">${item.arabic || item.ar || item.letter || ''}</strong>
                ${item.start ? `
                  <div class="qaida-shapes" dir="rtl">
                    <span>শুরু: ${item.start}</span>
                    <span>মাঝে: ${item.middle}</span>
                    <span>শেষ: ${item.end}</span>
                  </div>
                ` : ''}
                <span>${item.bn || item.name_bn || item.reading_bn || ''}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
        <p>${lesson.note_bn || ''}</p>
        <h3>অনুশীলন</h3>
        <p>${lesson.exercise_bn || 'শিক্ষকের কাছে শুনে ধীরে ধীরে অনুশীলন করো।'}</p>
        <p dir="rtl">${lesson.exercise_ur || ''}</p>
      </section>
      <div class="page-navigation">
        <button id="qaidaPrev" ${id <= 1 ? 'disabled' : ''}>← আগের পাঠ</button>
        <button id="qaidaNext" ${id >= qaidaLessons.length ? 'disabled' : ''}>পরের পাঠ →</button>
      </div>
    </main>
  `;

  document.querySelector('#qaidaBack').addEventListener('click', showQaidaList);
  document.querySelector('#qaidaPrev').addEventListener('click', () => showQaidaLesson(id - 1));
  document.querySelector('#qaidaNext').addEventListener('click', () => showQaidaLesson(id + 1));
}

function showSurahList() {
  app.innerHTML = `
    <main class="reader">
      <header class="reader-head">
        <button id="backHome">← হোম</button>
        <h2>পবিত্র কোরআন শরীফ</h2>
        <p>১১৪টি সূরা • ৬২৩৬টি আয়াত</p>
      </header>
      <section class="surah-list">
        ${quranData.map(s => `
          <button class="surah-item" data-surah="${s.index}">
            <span class="surah-number">${s.index}</span>
            <span class="surah-info">
              <strong>${s.transliteration}</strong>
              <small>${s.english} • ${s.ayas} আয়াত</small>
            </span>
            <span class="surah-arabic">${s.arabic}</span>
          </button>
        `).join('')}
      </section>
    </main>
  `;

  document.querySelector('#backHome').addEventListener('click', showHome);

  document.querySelectorAll('[data-surah]').forEach(button => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.surah);
      showSurah(index);
    });
  });
}

function showSurah(index) {
  currentSurah = quranData.find(s => s.index === index);
  if (!currentSurah) return;

  app.innerHTML = `
    <main class="reader">
      <header class="reader-head">
        <button id="backList">← সূরা তালিকা</button>
        <h2>${currentSurah.arabic}</h2>
        <h3>${currentSurah.transliteration}</h3>
        <p>${currentSurah.english} • ${currentSurah.ayas} আয়াত</p>
      </header>

      <section class="verses">
        ${currentSurah.verses.map(v => `
          <article class="verse">
            <div class="verse-number">আয়াত ${v.ayah}</div>
            <div class="verse-arabic" dir="rtl">${v.arabic}</div>
            <div class="translation-label">বাংলা তর্জমা</div>
            <p class="verse-translation">${v.translation_bn}</p>
          </article>
        `).join('')}
      </section>
      <button class="bottom-back" id="bottomBack">← সূরা তালিকায় ফিরে যান</button>
    </main>
  `;

  document.querySelector('#backList').addEventListener('click', showSurahList);
  document.querySelector('#bottomBack').addEventListener('click', showSurahList);
}


function showBookPage(pageNo) {
  const page = pagesData[pageNo - 1];
  if (!page) return;

  const first = page.verses[0];
  const last = page.verses[page.verses.length - 1];

  app.innerHTML = `
    <main class="book-reader">
      <header class="book-toolbar">
        <button id="bookHome">⌂ হোম</button>
        <strong>পবিত্র আল-কুরআন শরীফ</strong>
        <span>পৃষ্ঠা ${page.page} / ৬০৪</span>
      </header>

      <section class="mushaf-page">
        <div class="page-ornament">۞ الْقُرْآنُ الْكَرِيمُ ۞</div>
        <div class="page-heading">
          <span>সূরা ${first.surah_name}</span>
          <span>${first.surah_transliteration}</span>
        </div>

        <div class="page-verses">
          ${page.verses.map(v => `
            <article class="page-verse">
              <div class="page-arabic" dir="rtl">${v.arabic}
                <span class="ayah-mark">۞${v.ayah}</span>
              </div>
              <p class="page-bengali">${v.translation_bn}</p>
            </article>
          `).join('')}
        </div>

        <div class="page-footer">— ${page.page} —</div>
      </section>

      <nav class="page-navigation">
        <button id="previousPage" ${pageNo === 1 ? 'disabled' : ''}>← আগের পৃষ্ঠা</button>
        <button id="nextPage" ${pageNo === 604 ? 'disabled' : ''}>পরের পৃষ্ঠা →</button>
      </nav>
    </main>
  `;

  document.querySelector('#bookHome').addEventListener('click', showHome);
  document.querySelector('#previousPage').addEventListener('click', () => showBookPage(pageNo - 1));
  document.querySelector('#nextPage').addEventListener('click', () => showBookPage(pageNo + 1));
}

loadQuran();
