import './style.css';

const app = document.querySelector('#app');

let quranData = [];
let pagesData = [];
let currentSurah = null;

async function loadQuran() {
  try {
    const response = await fetch('/data/quran.json');
    if (!response.ok) throw new Error('Quran data not found');
    quranData = await response.json();
    const pageResponse = await fetch('/data/pages.json');
    if (!pageResponse.ok) throw new Error('Page data not found');
    pagesData = await pageResponse.json();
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
      </section>

      <footer>
        <p>Created & Developed by</p>
        <strong>MR KING AZMAT</strong>
      </footer>
    </main>
  `;

  document.querySelector('#quranBtn').addEventListener('click', () => showBookPage(1));
  document.querySelector('#qaidaBtn').addEventListener('click', () => {
    alert('নূরানী কায়দা বিভাগ তৈরি করা হচ্ছে।');
  });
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
