import { useEffect, useRef, useState } from 'react';
import { 
  Mail, Menu, ArrowRight, ArrowUpRight, Hexagon, Layout, Printer, 
  Calendar, Camera, Gift, Monitor, PenTool, Smartphone, Layers, 
  ShoppingBag, Cake, ChevronRight, Facebook, Instagram, Linkedin, 
  MessageCircle, Phone, MapPin, Search
} from 'lucide-react';
import { PROJECT_IMAGES, SERVICES } from './constants';
import './App.css';

const IconMap: Record<string, any> = {
  Hexagon, Smartphone, Calendar, Printer, Camera, Gift, Layout, PenTool, Monitor, Layers, ShoppingBag, Cake
};

function StaggerText({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`stagger-text ${className}`}>
      {text.split('').map((char, i) => (
        <span key={i} className="stagger-char" style={{ transitionDelay: `${i * 0.03}s` }}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [isHovering, setIsHovering] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  
  const stickyScrollRef = useRef<HTMLDivElement>(null);
  const stickyPhraseRef = useRef<HTMLDivElement>(null);
  const scaleWordRef = useRef<HTMLSpanElement>(null);
  const heroCanvasRef = useRef<HTMLDivElement>(null);
  const aboutFrameRef = useRef<HTMLDivElement>(null);
  const statCardsRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState({ projects: 0, clients: 0, experience: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current && followerRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
        
        // Slight lag for follower
        setTimeout(() => {
          if (followerRef.current) {
            followerRef.current.style.left = `${e.clientX}px`;
            followerRef.current.style.top = `${e.clientY}px`;
          }
        }, 50);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleMagneticMove = (e: React.MouseEvent<HTMLElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  };

  const handleMagneticLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);

      if (heroCanvasRef.current) {
        heroCanvasRef.current.style.transform = `translateY(${window.scrollY * 0.25}px)`;
      }

      if (aboutFrameRef.current) {
        const r = aboutFrameRef.current.getBoundingClientRect();
        const c = r.top + r.height / 2 - window.innerHeight / 2;
        aboutFrameRef.current.style.transform = `translateY(${c * 0.04}px)`;
      }

      if (stickyScrollRef.current && stickyPhraseRef.current && scaleWordRef.current) {
        const ss = stickyScrollRef.current;
        const sp = stickyPhraseRef.current;
        const sw = scaleWordRef.current;
        const r = ss.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, -r.top / (ss.offsetHeight - window.innerHeight)));
        
        if (p > 0.05) sp.classList.add('visible');
        
        const scaleProgress = Math.max(0, Math.min(1, (p - 0.2) / 0.75));
        const scaleVal = 1 + Math.pow(scaleProgress, 5) * 350;
        sw.style.transform = `scale(${scaleVal})`;
        
        const otherWords = sp.querySelectorAll('.sp-word:not(#scale-word)');
        otherWords.forEach((word: any) => {
          word.style.opacity = Math.max(0, 1 - scaleProgress * 4).toString();
          word.style.filter = `blur(${scaleProgress * 20}px)`;
        });

        const portfolioSection = document.getElementById('portfolio');
        if (portfolioSection) {
          if (p > 0.85) {
            const portfolioOp = Math.min(1, (p - 0.85) * 10);
            portfolioSection.style.opacity = portfolioOp.toString();
            portfolioSection.style.transform = `scale(${0.95 + portfolioOp * 0.05})`;
            portfolioSection.style.visibility = 'visible';
            sp.style.opacity = Math.max(0, 1 - (p - 0.92) * 20).toString();
          } else {
            portfolioSection.style.opacity = '0';
            portfolioSection.style.visibility = 'hidden';
            sp.style.opacity = '1';
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const revealIo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.r, .r-l, .r-r').forEach((el) => revealIo.observe(el));

    const countIo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(200, (v) => setCounts(prev => ({ ...prev, projects: v })));
          animateCount(50, (v) => setCounts(prev => ({ ...prev, clients: v })));
          animateCount(4, (v) => setCounts(prev => ({ ...prev, experience: v })));
          countIo.disconnect();
        }
      });
    }, { threshold: 0.5 });

    if (statCardsRef.current) countIo.observe(statCardsRef.current);

    return () => {
      revealIo.disconnect();
      countIo.disconnect();
    };
  }, []);

  const animateCount = (to: number, setValue: (v: number) => void) => {
    const dur = 1800;
    const st = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - st) / dur);
      const e = 1 - Math.pow(1 - p, 4);
      setValue(Math.floor(e * to));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const handleServiceMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const s = e.currentTarget;
    const r = s.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    s.style.transform = `translateX(${x * 6}px)`;
  };

  const handleServiceMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = '';
  };

  // Portfolio items - assign some images
  const portfolioItems = [
    { id: 1, cat: 'Identity', name: 'Brand Systems', img: PROJECT_IMAGES[0], class: 'pb-item-1' },
    { id: 2, cat: 'Print', name: 'Premium Packaging', img: PROJECT_IMAGES[1], class: 'pb-item-2' },
    { id: 3, cat: 'Digital', name: 'Social Campaign', img: PROJECT_IMAGES[2], class: 'pb-item-3' },
    { id: 4, cat: 'Photography', name: 'Studio Promo', img: PROJECT_IMAGES[3], class: 'pb-item-4' },
    { id: 5, cat: 'Personal', name: 'Bespoke Invites', img: PROJECT_IMAGES[4], class: 'pb-item-5' },
    { id: 6, cat: 'Advertising', name: 'Visual Ads', img: PROJECT_IMAGES[5], class: 'pb-item-6' },
    { id: 7, cat: 'Logotype', name: 'Custom Logos', img: PROJECT_IMAGES[6], class: 'pb-item-7' },
    { id: 8, cat: 'Events', name: 'Show Posters', img: PROJECT_IMAGES[7], class: 'pb-item-8' },
  ];

  return (
    <div className="app-container">
      <div className={`custom-cursor ${isHovering ? 'hovering' : ''}`} ref={cursorRef} />
      <div className="custom-cursor-follower" ref={followerRef} />

      <nav id="main-nav" className={isScrolled ? 'scrolled' : ''}>
        <a href="#" className="nav-brand" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
          <img src="/logo-white.png" alt="Emnic Arts Logo" className="nav-logo" />
          <div className="nav-wordmark">Emnic Arts<em>Creative Studio</em></div>
        </a>
        <div className="nav-center">
          <a href="#services" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>Services</a>
          <a href="#portfolio" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>Portfolio</a>
          <a href="#about" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>About</a>
          <a href="#process" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>Process</a>
        </div>
        <div className="nav-right">
          <a href="#contact" className="nav-contact" 
             onMouseMove={handleMagneticMove} onMouseLeave={handleMagneticLeave}
             onMouseEnter={() => setIsHovering(true)}>
            <Mail size={14} />
            Start a Project
          </a>
          <button className="hamburger" id="hamburger" aria-label="Menu" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-index">01 / STUDIO</div>
          <h1 className="hero-headline r">
            <span className="row-italic"><StaggerText text="Design" /></span>
            <span className="row-bold"><StaggerText text="That Moves" /></span>
            <span className="row-outline"><StaggerText text="People" /></span>
          </h1>
          <p className="hero-body r d3">Emnic Arts is a Blantyre-based creative studio crafting visual identities, advertising, and experiences for brands that refuse to be ordinary.</p>
          <div className="hero-actions r d4">
            <a href="#portfolio" className="btn-ember" 
               onMouseMove={handleMagneticMove} onMouseLeave={handleMagneticLeave}
               onMouseEnter={() => setIsHovering(true)}>
              <span>View Work</span>
              <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn-text" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
              <Phone size={14} />
              Let's Talk
            </a>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-canvas" ref={heroCanvasRef}>
            <img src={`/assets/projects/${PROJECT_IMAGES[8]}`} className="pb-img" alt="Background" style={{ opacity: 0.15 }} />
          </div>
          <div className="hero-orb-1"></div>
          <div className="hero-orb-2"></div>
          <div className="hero-bg-text">EMNIC ARTS</div>
          <div className="hero-vert-text">BLANTYRE — MALAWI — 2020</div>
          <div className="hero-stat-cards" ref={statCardsRef}>
            <div className="hsc hsc-1">
              <div className="hsc-num">{counts.projects}+</div>
              <div className="hsc-label">Projects Delivered</div>
            </div>
            <div className="hsc hsc-2">
              <div className="hsc-num">{counts.clients}+</div>
              <div className="hsc-label">Happy Clients</div>
            </div>
            <div className="hsc hsc-3">
              <div className="hsc-num">{counts.experience}yr</div>
              <div className="hsc-label">Studio Experience</div>
            </div>
          </div>
          <div className="hero-lines"></div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-inner">
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: 'flex' }}>
              {['Brand Identity', 'Social Media Design', 'Print & Packaging', 'Event Posters', 'Photography Layouts', 'Celebration Cards', 'Digital Advertising', 'Logo Design'].map((text, idx) => (
                <div key={idx} className="tick-item">
                   <Hexagon className="tick-icon" size={12} />
                   {text}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section className="section-services" id="services">
        <div className="section-label r">Our Capabilities</div>
        <div className="services-layout">
          <div className="services-left r">
            <h2>What We<br /><em>Create</em></h2>
            <p>From brand foundations to fully executed campaigns — every project is approached with the same obsessive attention to craft.</p>
            <a href="#contact" className="s-cta">
              Commission a Project
              <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="services-right">
            {SERVICES.map((svc, i) => {
              const Icon = IconMap[svc.icon] || Hexagon;
              return (
                <div key={svc.id} className={`svc r d${i}`} onMouseMove={handleServiceMouseMove} onMouseLeave={handleServiceMouseLeave}>
                  <div className="svc-index">{svc.id}</div>
                  <div>
                    <div className="svc-name">{svc.name}</div>
                    <div className="svc-desc">{svc.desc}</div>
                  </div>
                  <div className="svc-icon"><Icon size={22} /></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ARTWORK STRIP */}
      <div className="artwork-strip">
        <div className="artwork-strip-inner">
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: 'flex' }}>
              {PROJECT_IMAGES.slice(10, 20).map((img, idx) => (
                <div key={idx} className="art-tile">
                  <img src={`/assets/projects/${img}`} className="art-tile-img" alt="Artwork" />
                  <div className="art-tile-inner">
                    <Hexagon className="art-tile-icon" size={32} />
                    <div className="art-tile-cat">Work</div>
                    <div className="art-tile-name">Design<br />Craft</div>
                  </div>
                  <div className="art-tile-num">{(idx + 1).toString().padStart(2, '0')}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* STICKY SCROLL */}
      <div className="sticky-text-section" id="sticky-scroll" ref={stickyScrollRef}>
        <div className="sticky-text-inner">
          <div className="sticky-phrase" id="sticky-phrase" ref={stickyPhraseRef}>
            <span className="sp-line"><span className="sp-word">We</span> <span className="sp-word">Build</span></span>
            <span className="sp-line"><em><span className="sp-word" id="scale-word" ref={scaleWordRef}>Visual</span></em></span>
            <span className="sp-line"><span className="sp-word">Power</span></span>
          </div>
        </div>
      </div>

      {/* PORTFOLIO */}
      <section className="section-portfolio" id="portfolio">
        <div className="portfolio-header">
          <div className="r"><div className="section-label">Selected Work</div><h2 className="portfolio-title">Recent <em>Portfolio</em></h2></div>
          <div className="portfolio-filter r">
            {['All', 'Brand', 'Print', 'Digital'].map(f => (
              <button key={f} className={`pf-btn ${activeFilter === f ? 'active' : ''}`} onClick={() => setActiveFilter(f)}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="portfolio-bento">
          {portfolioItems.map((item, i) => (
            <div key={item.id} className={`pb-item ${item.class} r d${i % 4}`}>
              <div className="pb-visual">
                <img src={`/assets/projects/${item.img}`} className="pb-img" alt={item.name} />
                <div className="pb-overlay"></div>
              </div>
              <div className="pb-label">
                <div className="pb-cat">{item.cat}</div>
                <div className="pb-name">{item.name}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY / SHOW OFF */}
      <section className="section-gallery">
        <div className="section-label r">Comprehensive Showcase</div>
        <div className="test-header" style={{ marginBottom: '4rem' }}>
          <h2 className="r-l">The Full <em>Spectrum</em></h2>
          <p className="r-r">A deeper dive into our visual language, spanning branding, photography layouts, and digital storytelling.</p>
        </div>
        <div className="gallery-grid r">
          {PROJECT_IMAGES.slice(20).map((img, idx) => (
            <div key={idx} className="gallery-item">
              <img src={`/assets/projects/${img}`} alt={`Project ${idx}`} loading="lazy" />
              <div className="gallery-hover">
                <Search size={24} color="white" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-process" id="process">
        <div className="section-label r">How We Work</div>
        <div className="process-wrap">
          <div className="process-text r-l">
            <h2>The<br /><em>Creative</em><br />Process</h2>
            <p>Every great design starts with deep listening. We follow a four-stage methodology that guarantees clarity, craft, and results every single time.</p>
          </div>
          <div className="process-steps-list">
            {[
              { num: '01', head: 'Discovery', body: 'We listen deeply to understand your brand, audience, goals, and competitive landscape.' },
              { num: '02', head: 'Concept', body: 'We develop bold creative directions tailored to your brief, rooted in strategy.' },
              { num: '03', head: 'Refinement', body: 'We obsess over every detail until the design is pixel-perfect.' },
              { num: '04', head: 'Delivery', body: 'Web-ready and print-ready files delivered directly to your inbox.' }
            ].map((step, i) => (
              <div key={step.num} className={`ps-item r d${i + 1}`}>
                <div className="ps-num">{step.num}</div>
                <div>
                  <div className="ps-head">{step.head}</div>
                  <div className="ps-body">{step.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section-about" id="about">
        <div className="about-visual-wrap r-l">
          <div className="about-frame" ref={aboutFrameRef}>
            <img src={`/assets/projects/${PROJECT_IMAGES[0]}`} className="pb-img" style={{ position: 'absolute', inset: 0, opacity: 0.24 }} alt="Studio" />
            <div className="about-monogram">EA</div>
            <div className="about-divider"></div>
            <div className="about-studio-name">Emnic Arts Studio</div>
            <div className="about-tagline">Where bold ideas become<br />visual realities</div>
          </div>
          <div className="about-accent-block">
            <div className="num">4+</div>
            <div className="lbl">Years of Craft</div>
          </div>
        </div>
        <div className="about-content r-r">
          <div className="section-label">Who We Are</div>
          <h2>Design Is Our<br /><em>Language</em></h2>
          <p>Emnic Arts is a Blantyre-based creative studio giving African businesses visuals that compete globally. We combine bold aesthetics with strategic thinking.</p>
          <div className="tools-grid">
            <div className="tool-pill"><Layers size={13} />Photoshop</div>
            <div className="tool-pill"><PenTool size={13} />Illustrator</div>
            <div className="tool-pill"><Layout size={13} />Canva Pro</div>
            <div className="tool-pill"><Printer size={13} />InDesign</div>
            <div className="tool-pill"><Smartphone size={13} />After Effects</div>
            <div className="tool-pill"><Hexagon size={13} />Figma</div>
          </div>
          <a href="#contact" className="btn-ember" style={{ display: 'inline-flex' }}>
            <span>Work With Us</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="section-cta" id="contact">
        <div className="cta-bg-orb"></div>
        <div className="cta-bg-text">EMNIC</div>
        <div className="cta-inner">
          <div className="cta-eyebrow r">Get In Touch</div>
          <h2 className="cta-h r"><strong>Ready to</strong><em>Stand Out?</em></h2>
          <p className="cta-sub r">Your competitors aren't sleeping. Let's build you something that stops the scroll, starts the conversation, and grows your business.</p>
          <div className="cta-actions r">
            <a href="tel:+265897367637" className="cta-phone">
              <Phone size={22} color="var(--ember)" />
              +265 897 367 637
            </a>
            <a href="mailto:emmanueltembochanyenga@gmail.com" className="cta-email">
              <Mail size={16} />
              emmanueltembochanyenga@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-main">
          <div>
            <a href="#" className="nav-brand" style={{ display: 'inline-flex' }}>
              <img src="/logo-white.png" alt="Emnic Arts Logo" className="nav-logo" />
              <div className="nav-wordmark">Emnic Arts<em>Creative Studio</em></div>
            </a>
            <p className="footer-brand-desc">Blantyre's creative powerhouse — delivering bold, results-driven design for brands that refuse to be ordinary.</p>
            <div className="footer-socials">
              <a href="#" className="fsoc"><Facebook size={15} /></a>
              <a href="#" className="fsoc"><Instagram size={15} /></a>
              <a href="#" className="fsoc"><Linkedin size={15} /></a>
              <a href="#" className="fsoc"><MessageCircle size={15} /></a>
            </div>
          </div>
          <div>
            <div className="footer-col-h">Services</div>
            <ul className="footer-col-links">
              <li><a href="#"><ChevronRight size={10} />Brand Identity</a></li>
              <li><a href="#"><ChevronRight size={10} />Social Media</a></li>
              <li><a href="#"><ChevronRight size={10} />Event Posters</a></li>
              <li><a href="#"><ChevronRight size={10} />Print & Packaging</a></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-h">Studio</div>
            <ul className="footer-col-links">
              <li><a href="#"><ChevronRight size={10} />About</a></li>
              <li><a href="#"><ChevronRight size={10} />Portfolio</a></li>
              <li><a href="#"><ChevronRight size={10} />Process</a></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-h">Contact</div>
            <ul className="footer-col-links">
              <li><a href="tel:+265897367637"><Phone size={10} />+265 897 367 637</a></li>
              <li><a href="mailto:emmanueltembochanyenga@gmail.com"><Mail size={10} />Email</a></li>
              <li><a href="#"><MapPin size={10} />Blantyre, Malawi</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Emnic Arts. All rights reserved.</p>
          <p>Crafted by <a href="#">Code1407</a></p>
        </div>
      </footer>
    </div>
  );
}

export default App;
