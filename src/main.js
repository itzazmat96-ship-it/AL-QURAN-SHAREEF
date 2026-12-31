import './style.css';

const app = document.querySelector('#app');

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
        <button>শিক্ষা শুরু করুন</button>
      </article>

      <article class="book" id="quran">
        <div class="symbol">القرآن</div>
        <h2>পবিত্র কোরআন শরীফ</h2>
        <p>সম্পূর্ণ ৩০ পারা ও ১১৪টি সূরা</p>
        <button>কোরআন পড়ুন</button>
      </article>
    </section>

    <footer>
      <p>Created & Developed by</p>
      <strong>MR KING AZMAT</strong>
    </footer>
  </main>
`;
