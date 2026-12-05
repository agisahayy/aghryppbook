import { ArrowRight, BookOpen, LockKeyhole } from "lucide-react";

const books = [
  {
    id: "keep-your-world",
    title: "KEEP YOUR WORLD",
    description: "Sebuah ajakan untuk memahami pengaruh, persepsi, dan perilaku manusia—serta melihat dunia dengan kesadaran yang lebih jernih.",
    price: "Segera hadir",
    status: "Edisi perdana",
    color: "cover-one",
  },
];

function Cover({ title, color }: { title: string; color: string }) {
  return (
    <div className={`book-cover ${color}`}>
      <span className="cover-kicker">AGHRYPP BOOKS / 001</span>
      <strong>{title.split(" ").map((word, i) => <span key={word} className={i === 1 ? "serif-word" : ""}>{word}</span>)}</strong>
      <span className="cover-author">A G H R Y P P</span>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="logo" href="#"><span className="logo-mark">A.</span><span>AGHRYPP</span></a>
        <nav><a href="#books">Katalog</a><a href="#about">Tentang</a><a href="#contact">Kontak</a></nav>
        <a className="header-button" href="#books">Jelajahi buku <ArrowRight size={15}/></a>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <p className="eyebrow"><span/> INDEPENDENT PUBLISHING HOUSE</p>
          <h1>Stories that<br/><em>stay with you.</em></h1>
          <p className="hero-copy">Ruang baca digital untuk gagasan, perspektif, dan karya tulis Aghrypp. Temukan buku yang mengajakmu berpikir lebih dalam.</p>
          <a className="primary-button" href="#books">Temukan buku <ArrowRight size={16}/></a>
          <p className="hero-footnote"><BookOpen size={14}/> BACA. RENUNGKAN. PAHAMI.</p>
        </div>
        <div className="hero-showcase">
          <div className="showcase-glow"/>
          <div className="showcase-book">
            <span className="showcase-top">AGHRYPP BOOKS · FIRST EDITION</span>
            <div className="showcase-title">KEEP<br/><i>YOUR</i><br/>WORLD</div>
            <span className="showcase-line"/>
            <span className="showcase-bottom">A BOOK BY AGHRYPP</span>
          </div>
          <span className="showcase-caption">01 — THE FIRST CHAPTER</span>
        </div>
      </section>

      <div className="marquee"><span>READ WITH PURPOSE</span><b>✳</b><span>THINK INDEPENDENTLY</span><b>✳</b><span>KEEP YOUR WORLD</span><b>✳</b><span>READ WITH PURPOSE</span></div>

      <section id="books" className="catalog section-wrap">
        <div className="section-head">
          <div><p className="eyebrow">01 / THE LIBRARY</p><h2>Jelajahi <em>karya.</em></h2></div>
          <p className="section-note">Koleksi buku pilihan dari Aghrypp.<br/>Karya baru akan ditambahkan secara berkala.</p>
        </div>
        <div className="book-grid">
          {books.map((book) => (
            <article className="book-card" key={book.id}>
              <Cover title={book.title} color={book.color}/>
              <div className="book-details">
                <span className="book-status">{book.status}</span>
                <h3>{book.title}</h3>
                <p>{book.description}</p>
                <div className="book-bottom"><span>{book.price}</span><a href="#preview">Lihat detail <ArrowRight size={14}/></a></div>
              </div>
            </article>
          ))}
          <div className="coming-card"><div className="coming-icon"><BookOpen size={22}/></div><p className="eyebrow">NEXT ON THE SHELF</p><h3>Ruang untuk<br/><em>karya berikutnya.</em></h3><p>Koleksi baru akan muncul di sini saat admin menerbitkannya.</p><span className="coming-tag">COMING SOON</span></div>
        </div>
      </section>

      <section id="preview" className="reading-note">
        <div className="reading-note-inner"><LockKeyhole size={22}/><p>Setiap buku dirancang untuk dibaca langsung melalui ruang baca digital AGHRYPP BOOKS.</p><span>YOUR PRIVATE READING SPACE</span></div>
      </section>

      <section id="about" className="about section-wrap">
        <p className="eyebrow">02 / OUR PHILOSOPHY</p>
        <div className="about-content"><h2>Bukan sekadar<br/><em>membaca kata.</em></h2><div><p>AGHRYPP BOOKS adalah rumah bagi karya dan pemikiran. Kami percaya sebuah buku tidak hanya menyampaikan informasi, tetapi juga membuka cara pandang baru.</p><p className="signature">Read consciously. Think independently.</p></div></div>
      </section>

      <footer id="contact">
        <div className="footer-main"><a className="logo" href="#"><span className="logo-mark">A.</span><span>AGHRYPP BOOKS</span></a><div><p className="eyebrow">GET IN TOUCH</p><a href="mailto:hello@aghryppbooks.com">hello@aghryppbooks.com <ArrowRight size={14}/></a></div></div>
        <div className="footer-bottom"><span>© 2026 AGHRYPP BOOKS</span><span>INDEPENDENTLY PUBLISHED BY AGHRYPP</span><span>MADE FOR THE CURIOUS.</span></div>
      </footer>
    </main>
  );
}
