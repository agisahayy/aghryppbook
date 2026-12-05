import { ArrowDown, ArrowRight, BookOpen, Instagram, Mail, Quote } from "lucide-react";

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#" aria-label="Aghrypp Books home"><span className="brand-mark">A.</span><span>AGHRYPP<span className="muted"> BOOKS</span></span></a>
        <div className="nav-links"><a href="#books">The Books</a><a href="#about">About</a><a href="#contact">Contact</a></div>
        <a className="nav-cta" href="#books">Explore <ArrowRight size={14}/></a>
      </nav>

      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line"/> INDEPENDENT BOOKS · BY AGHRYPP</p>
          <h1>READ BEYOND<br/><em>THE SURFACE.</em></h1>
          <p className="hero-desc">A space for ideas that challenge what you know, question what you see, and change the way you understand your world.</p>
          <div className="hero-actions"><a className="button button-light" href="#books">Discover the collection <ArrowRight size={16}/></a><a className="text-link" href="#about">Our philosophy <ArrowDown size={14}/></a></div>
          <div className="hero-note"><span className="dot"/> A LIBRARY FOR THE CURIOUS MIND</div>
        </div>
        <div className="hero-art" aria-label="Abstract book cover artwork">
          <div className="art-glow"/>
          <div className="art-frame"><div className="art-top">A G H R Y P P&nbsp; / &nbsp;001</div><div className="art-center"><span className="art-small">A BOOK ABOUT</span><strong>KEEP<br/><i>YOUR</i><br/>WORLD</strong><span className="art-rule"/><span className="art-author">AGHRYPP</span></div><div className="art-bottom"><span>THOUGHT · AWARENESS · PERSPECTIVE</span><span>2026</span></div></div>
          <span className="art-caption">VOL. 01 — THE FIRST EDITION</span>
        </div>
      </section>

      <section className="ticker"><div>THINK DEEPLY <span>✳</span> QUESTION EVERYTHING <span>✳</span> KEEP YOUR WORLD <span>✳</span> THINK DEEPLY <span>✳</span> QUESTION EVERYTHING <span>✳</span></div></section>

      <section id="books" className="books-section wrap">
        <div className="section-heading"><div><p className="eyebrow">01 / THE COLLECTION</p><h2>Ideas worth <em>keeping.</em></h2></div><p className="section-aside">Carefully written. Intentionally designed.<br/>Made to be read with an open mind.</p></div>
        <article className="book-card">
          <div className="book-visual"><div className="book-cover"><span className="cover-index">AGHRYPP BOOKS&nbsp; / &nbsp;001</span><div className="cover-title">KEEP<br/><i>YOUR</i><br/>WORLD</div><div className="cover-bottom"><span>AN INVITATION TO SEE DIFFERENTLY</span><b>AGHRYPP</b></div></div></div>
          <div className="book-info"><p className="eyebrow">FEATURED TITLE · 001</p><h3>Keep Your<br/><em>World.</em></h3><p className="book-description">The world is not always what it appears to be. Explore the patterns behind influence, perception, and human behavior — then learn to see with a clearer mind.</p><div className="book-meta"><span>GENRE</span><b>Psychology · Self-awareness</b><span>FORMAT</span><b>Digital book · Online reading</b><span>AUTHOR</span><b>Aghrypp</b></div><a className="button button-outline" href="#preview">Explore the book <ArrowRight size={16}/></a><p className="availability">FIRST EDITION <span/> COMING SOON</p></div>
        </article>
      </section>

      <section id="preview" className="quote-section"><div className="quote-inner"><Quote size={26} strokeWidth={1}/><p>“The first step to understanding your world is learning to question the one you were given.”</p><span>— AGHRYPP</span></div></section>

      <section id="about" className="about-section wrap"><p className="eyebrow">02 / THE PHILOSOPHY</p><div className="about-grid"><h2>Not just pages.<br/><em>A different perspective.</em></h2><div><p>AGHRYPP BOOKS is an independent publishing space built around one simple belief: ideas should make us think. Every title is an invitation to pause, question assumptions, and understand the world with greater awareness.</p><p className="about-sign">Read consciously. Think independently.</p></div></div></section>

      <footer id="contact" className="footer"><div className="wrap footer-main"><div><a className="brand" href="#"><span className="brand-mark">A.</span><span>AGHRYPP<span className="muted"> BOOKS</span></span></a><p className="footer-tag">A WORLD OF IDEAS.<br/>A SPACE OF YOUR OWN.</p></div><div className="footer-right"><p className="eyebrow">STAY IN THE LOOP</p><a href="mailto:hello@aghryppbooks.com">hello@aghryppbooks.com <ArrowRight size={15}/></a><p className="footer-small">Follow the journey and discover what’s next.</p></div></div><div className="wrap footer-bottom"><span>© 2026 AGHRYPP BOOKS</span><span>INDEPENDENTLY PUBLISHED BY AGHRYPP</span><span>MADE FOR THE CURIOUS.</span></div></footer>
    </main>
  );
}