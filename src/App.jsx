import { useState, useEffect, useRef } from "react";

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Dancing+Script:wght@400;600&family=Inter:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }

  body {
    background: #FDF6EE;
    color: #4A3728;
    font-family: 'Inter', sans-serif;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #FDF6EE; }
  ::-webkit-scrollbar-thumb { background: #D4A8A0; border-radius: 2px; }

  @keyframes floatUp {
    0%   { transform: translateY(0) rotate(0deg); opacity: 0.7; }
    100% { transform: translateY(-100vh) rotate(20deg); opacity: 0; }
  }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(32px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes softPulse {
    0%, 100% { transform: scale(1); opacity: 0.6; }
    50%       { transform: scale(1.08); opacity: 1; }
  }
  @keyframes glowText {
    0%, 100% { text-shadow: 0 0 20px rgba(212,168,160,0.4); }
    50%       { text-shadow: 0 0 40px rgba(212,168,160,0.8), 0 0 60px rgba(244,167,185,0.3); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes rotateSlow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes breathe {
    0%, 100% { transform: scale(1) translateY(0); }
    50%       { transform: scale(1.02) translateY(-4px); }
  }
  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-40px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(40px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes twinkle {
    0%, 100% { opacity: 0.2; transform: scale(0.8); }
    50%       { opacity: 1;   transform: scale(1.2); }
  }

  .hero-btn {
    display: inline-block;
    padding: 14px 36px;
    background: linear-gradient(135deg, #E8A598 0%, #D4708A 100%);
    color: #fff;
    border: none;
    border-radius: 50px;
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.1rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    cursor: pointer;
    transition: all 0.4s ease;
    box-shadow: 0 8px 30px rgba(212,112,138,0.3);
    position: relative;
    overflow: hidden;
  }
  .hero-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, #F4B8AD 0%, #E88AA8 100%);
    opacity: 0;
    transition: opacity 0.4s;
  }
  .hero-btn:hover { transform: translateY(-3px); box-shadow: 0 14px 40px rgba(212,112,138,0.45); }
  .hero-btn:hover::before { opacity: 1; }
  .hero-btn span { position: relative; z-index: 1; }

  .soft-btn {
    display: inline-block;
    padding: 12px 32px;
    background: transparent;
    color: #B57A72;
    border: 1.5px solid #D4A8A0;
    border-radius: 50px;
    font-family: 'Cormorant Garamond', serif;
    font-size: 1rem;
    letter-spacing: 0.03em;
    cursor: pointer;
    transition: all 0.35s ease;
  }
  .soft-btn:hover {
    background: #FFF0EC;
    border-color: #C07A72;
    color: #8B4A44;
    transform: translateY(-2px);
  }

  .section-fade {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.9s ease, transform 0.9s ease;
  }
  .section-fade.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .trait-card {
    background: rgba(255,255,255,0.7);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(212,168,160,0.25);
    border-radius: 20px;
    padding: 28px 24px;
    transition: all 0.4s ease;
  }
  .trait-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 20px 50px rgba(180,120,110,0.12);
    border-color: rgba(212,168,160,0.5);
    background: rgba(255,248,245,0.9);
  }

  .shayari-line {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: clamp(1.1rem, 2.5vw, 1.35rem);
    color: #6B4A42;
    line-height: 1.9;
    padding: 16px 0;
    border-bottom: 1px solid rgba(212,168,160,0.2);
    animation: none;
    transition: all 0.3s;
  }
  .shayari-line:hover {
    color: #3D2219;
    padding-left: 8px;
  }
  .shayari-line:last-child { border-bottom: none; }

  .special-item {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 20px 0;
    border-bottom: 1px solid rgba(212,168,160,0.15);
    transition: all 0.3s;
  }
  .special-item:hover { padding-left: 6px; }
  .special-item:last-child { border-bottom: none; }

  .funny-card {
    background: rgba(255,255,255,0.65);
    border: 1px solid rgba(212,168,160,0.2);
    border-radius: 18px;
    padding: 28px 24px;
    transition: all 0.35s;
    cursor: default;
  }
  .funny-card:hover {
    transform: rotate(-1deg) translateY(-4px);
    background: rgba(255,248,244,0.9);
    box-shadow: 0 16px 40px rgba(180,120,110,0.1);
  }

  .ornament {
    display: inline-block;
    width: 40px;
    height: 1px;
    background: linear-gradient(90deg, transparent, #D4A8A0, transparent);
    vertical-align: middle;
    margin: 0 12px;
  }

  .gold-text {
    background: linear-gradient(135deg, #C9A45C 0%, #E8C07A 50%, #C09040 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: shimmer 4s linear infinite;
  }

  .glow-circle {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
  }

  @media (max-width: 768px) {
    .grid-2 { grid-template-columns: 1fr !important; }
    .grid-3 { grid-template-columns: 1fr !important; }
  }
`;

function FloatingParticles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 10}s`,
    duration: `${8 + Math.random() * 12}s`,
    size: `${10 + Math.random() * 16}px`,
    opacity: 0.15 + Math.random() * 0.35,
  }));

  const hearts = ["♡", "✦", "✧", "·", "❋", "♡", "✦"];

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: p.left,
            bottom: "-20px",
            fontSize: p.size,
            color: p.id % 3 === 0 ? "#E8A0A0" : p.id % 3 === 1 ? "#C9A45C" : "#D4A8C0",
            opacity: p.opacity,
            animation: `floatUp ${p.duration} ${p.delay} linear infinite`,
          }}
        >
          {hearts[p.id % hearts.length]}
        </div>
      ))}
    </div>
  );
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function SectionWrapper({ children, style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={`section-fade${visible ? " visible" : ""}`} style={style}>
      {children}
    </div>
  );
}

function Divider() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "12px 0" }}>
      <div style={{ width: 60, height: "0.5px", background: "linear-gradient(90deg, transparent, #D4A8A0)" }} />
      <span style={{ margin: "0 16px", color: "#D4A8A0", fontSize: "18px" }}>✦</span>
      <div style={{ width: 60, height: "0.5px", background: "linear-gradient(90deg, #D4A8A0, transparent)" }} />
    </div>
  );
}

function HeroSection({ onScroll }) {
  return (
    <section style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      padding: "60px 24px",
      overflow: "hidden",
      background: "radial-gradient(ellipse 80% 70% at 50% 40%, #FFF0E8 0%, #FDE8E0 35%, #F8D8D8 65%, #FDF0E8 100%)",
    }}>
      {/* Ambient glow circles */}
      <div className="glow-circle" style={{ width: 400, height: 400, background: "radial-gradient(circle, rgba(248,200,195,0.35) 0%, transparent 70%)", top: "5%", right: "-5%", animation: "breathe 7s ease-in-out infinite" }} />
      <div className="glow-circle" style={{ width: 350, height: 350, background: "radial-gradient(circle, rgba(212,168,196,0.25) 0%, transparent 70%)", bottom: "10%", left: "-5%", animation: "breathe 9s ease-in-out infinite reverse" }} />
      <div className="glow-circle" style={{ width: 200, height: 200, background: "radial-gradient(circle, rgba(200,170,220,0.2) 0%, transparent 70%)", top: "30%", left: "10%", animation: "softPulse 6s ease-in-out infinite" }} />

      {/* Twinkling stars */}
      {[...Array(12)].map((_, i) => (
        <div key={i} style={{
          position: "absolute",
          top: `${10 + Math.random() * 80}%`,
          left: `${5 + Math.random() * 90}%`,
          width: i % 3 === 0 ? 3 : 2,
          height: i % 3 === 0 ? 3 : 2,
          borderRadius: "50%",
          background: "#C9A45C",
          animation: `twinkle ${2 + (i * 0.4)}s ease-in-out infinite`,
          animationDelay: `${i * 0.3}s`,
        }} />
      ))}

      <div style={{ position: "relative", zIndex: 1, maxWidth: 760, textAlign: "center", animation: "fadeInUp 1.2s ease both" }}>
        <p style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
          color: "#B57A72",
          letterSpacing: "0.12em",
          marginBottom: "28px",
          opacity: 0.8,
        }}>
          — a letter, for someone very special
        </p>

        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 300,
          fontSize: "clamp(2.4rem, 6vw, 4.2rem)",
          lineHeight: 1.3,
          color: "#3D2219",
          marginBottom: "28px",
          animation: "glowText 5s ease-in-out infinite",
          letterSpacing: "0.01em",
        }}>
          Some people walk into your life quietly…{" "}
          <br />
          <em style={{ fontWeight: 400 }}>and become everything.</em>
        </h1>

        <Divider />

        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(1.05rem, 2.4vw, 1.3rem)",
          color: "#6B4A42",
          lineHeight: 1.9,
          maxWidth: 580,
          margin: "28px auto 40px",
          fontStyle: "italic",
        }}>
          I didn't plan for this. Didn't expect it either. But then you came along —
          and somehow, without any announcement, you made the ordinary feel like
          something I actually want to remember.
        </p>

        <button className="hero-btn" onClick={onScroll}>
          <span>A little something for you ♡</span>
        </button>
      </div>

      <div style={{
        position: "absolute",
        bottom: 36,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        opacity: 0.45,
        animation: "fadeIn 2s 1.5s both",
      }}>
        <p style={{ fontSize: "0.72rem", letterSpacing: "0.15em", color: "#B57A72", textTransform: "uppercase" }}>scroll</p>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, #B57A72, transparent)" }} />
      </div>
    </section>
  );
}

function AboutSection() {
  const traits = [
    {
      icon: "✦",
      title: "Her simplicity",
      text: "She doesn't need much to be everything. No performance, no pretense — just herself. And that, somehow, is the most captivating thing in the world.",
    },
    {
      icon: "◌",
      title: "The calm she carries",
      text: "Being around her feels like the first quiet hour of a Sunday morning. Nothing urgent. Nothing heavy. Just a stillness that makes you breathe differently.",
    },
    {
      icon: "♡",
      title: "The way she talks",
      text: "Soft. Unhurried. Like she means every word. Her voice has this quality that makes whatever she's saying feel like something worth listening to — twice.",
    },
    {
      icon: "✧",
      title: "The way she compliments",
      text: "She notices things people usually overlook. And when she says something kind — it doesn't just sound nice, it actually heals something you didn't know needed healing.",
    },
  ];

  return (
    <section style={{ padding: "100px 24px", background: "linear-gradient(180deg, #FDF6EE 0%, #FFF4F0 100%)", position: "relative" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <SectionWrapper>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1rem", color: "#C9A45C", letterSpacing: "0.1em", marginBottom: 12 }}>about her</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#3D2219", lineHeight: 1.3 }}>
              Simple. सुंदर. Rare.
            </h2>
            <Divider />
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "clamp(1.05rem, 2vw, 1.25rem)", color: "#7A5248", maxWidth: 560, margin: "20px auto 0", lineHeight: 1.9 }}>
              "It's not just your smile… it's the peace it brings."
            </p>
          </div>
        </SectionWrapper>

        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {traits.map((t, i) => (
            <SectionWrapper key={i} style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="trait-card">
                <div style={{ fontSize: "1.4rem", color: "#D4A8A0", marginBottom: 14 }}>{t.icon}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem", fontWeight: 500, color: "#3D2219", marginBottom: 10 }}>{t.title}</h3>
                <p style={{ fontSize: "0.9rem", color: "#7A5248", lineHeight: 1.8, fontWeight: 300 }}>{t.text}</p>
              </div>
            </SectionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}

function EyesSmileSection() {
  return (
    <section style={{
      padding: "100px 24px",
      background: "linear-gradient(135deg, #FFF0F5 0%, #FEF0E8 50%, #FFF4F8 100%)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div className="glow-circle" style={{ width: 600, height: 600, background: "radial-gradient(circle, rgba(240,190,200,0.2) 0%, transparent 65%)", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />

      <div style={{ maxWidth: 860, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionWrapper>
          <div style={{ textAlign: "center", marginBottom: 70 }}>
            <p style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1rem", color: "#C9A45C", letterSpacing: "0.1em", marginBottom: 12 }}>eyes & smile</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 4.5vw, 3.2rem)", color: "#3D2219", lineHeight: 1.3 }}>
              The things that stay with you<br />
              <em>long after you've looked away.</em>
            </h2>
          </div>
        </SectionWrapper>

        <SectionWrapper>
          <div style={{
            background: "rgba(255,255,255,0.55)",
            backdropFilter: "blur(16px)",
            borderRadius: 28,
            border: "1px solid rgba(212,168,160,0.2)",
            padding: "56px 48px",
            marginBottom: 28,
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: 20, right: 24, fontSize: "1.8rem", color: "rgba(212,168,160,0.4)" }}>◌</div>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "clamp(1.3rem, 3vw, 1.9rem)",
              color: "#3D2219",
              lineHeight: 1.7,
              marginBottom: 20,
              animation: "glowText 6s ease-in-out infinite",
            }}>
              "Your eyes don't just look…
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "clamp(1.3rem, 3vw, 1.9rem)", color: "#7A4A40", lineHeight: 1.7 }}>
              they understand."
            </p>
            <div style={{ marginTop: 28, width: 50, height: "0.5px", background: "#D4A8A0" }} />
            <p style={{ marginTop: 16, fontSize: "0.88rem", color: "#A07068", lineHeight: 1.8, fontStyle: "italic", fontFamily: "'Cormorant Garamond', serif" }}>
              There's something in the way you look at things — like you're not just seeing them,
              but actually taking them in. It's rare. And honestly, a little disarming.
            </p>
          </div>
        </SectionWrapper>

        <SectionWrapper>
          <div style={{
            background: "linear-gradient(135deg, rgba(255,230,235,0.6) 0%, rgba(255,240,230,0.6) 100%)",
            backdropFilter: "blur(12px)",
            borderRadius: 28,
            border: "1px solid rgba(212,168,180,0.25)",
            padding: "56px 48px",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{ position: "absolute", bottom: 20, left: 28, fontSize: "1.5rem", color: "rgba(212,168,180,0.35)" }}>✦</div>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "clamp(1.3rem, 3vw, 1.9rem)",
              color: "#3D2219",
              lineHeight: 1.7,
              marginBottom: 10,
              animation: "glowText 6s 2s ease-in-out infinite",
            }}>
              "Your smile? It's dangerous…
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "clamp(1.3rem, 3vw, 1.9rem)", color: "#7A4A40", lineHeight: 1.7 }}>
              because it makes everything else feel irrelevant."
            </p>
            <div style={{ marginTop: 28, width: 50, height: "0.5px", background: "#C9A4B0" }} />
            <p style={{ marginTop: 16, fontSize: "0.88rem", color: "#A07068", lineHeight: 1.8, fontStyle: "italic", fontFamily: "'Cormorant Garamond', serif" }}>
              I'm not exaggerating when I say that. I've noticed it enough times to know — 
              your smile has this quiet way of reordering whatever's going on around it.
            </p>
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}

function ShayariSection() {
  const lines = [
    { urdu: "Tumhari baaton mein woh sukoon hai,", cont: "jo kahin aur nahi milta…" },
    { urdu: "Tum muskura do toh lagta hai,", cont: "duniya abhi bhi khoobsurat hai…" },
    { urdu: "Ruuh ko chain milta hai tere hone se,", cont: "ye khuda ki dein hai, koi ittifaaq nahi…" },
    { urdu: "Teri saadgi mein ek ajeeb kashi hai,", cont: "jo dekhe woh tham jaaye, kuch der ke liye…" },
    { urdu: "Tujhe dekh ke yeh dil kehta hai —", cont: "kuch toh hai, jo alfaazon se bahar hai…" },
  ];

  return (
    <section style={{ padding: "100px 24px", background: "#FDF6EE", position: "relative" }}>
      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        <SectionWrapper>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1rem", color: "#C9A45C", letterSpacing: "0.1em", marginBottom: 12 }}>shayari</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#3D2219" }}>
              Kuch lafz, sirf tere liye
            </h2>
            <Divider />
          </div>
        </SectionWrapper>

        <SectionWrapper>
          <div style={{
            background: "rgba(255,255,255,0.6)",
            backdropFilter: "blur(12px)",
            borderRadius: 24,
            border: "1px solid rgba(212,168,160,0.2)",
            padding: "48px 52px",
            position: "relative",
          }}>
            <div style={{
              position: "absolute",
              top: -1,
              left: "50%",
              transform: "translateX(-50%)",
              width: 60,
              height: 2,
              background: "linear-gradient(90deg, transparent, #C9A45C, transparent)",
            }} />
            {lines.map((line, i) => (
              <div key={i} className="shayari-line" style={{ animationDelay: `${i * 0.2}s` }}>
                <span style={{ display: "block" }}>{line.urdu}</span>
                <span style={{ display: "block", paddingLeft: 24, color: "#8B5A54", opacity: 0.85 }}>{line.cont}</span>
              </div>
            ))}
            <p style={{
              marginTop: 32,
              fontFamily: "'Dancing Script', cursive",
              fontSize: "1rem",
              color: "#C9A45C",
              textAlign: "right",
              opacity: 0.7,
            }}>
              — tumhare liye ✦
            </p>
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}

function WhySpecialSection() {
  const items = [
    { symbol: "✦", text: "She doesn't try to be perfect — she just is. Effortlessly, unknowingly, completely." },
    { symbol: "◌", text: "Her simplicity is genuinely rare. In a world that rewards noise, she's quiet and somehow more present than everyone else." },
    { symbol: "♡", text: "Her presence changes the mood of a room without her even knowing it." },
    { symbol: "✧", text: "She's kind in a way that feels like a choice, not just a default. There's intention behind it." },
    { symbol: "·", text: '"You don\'t even realize how special you are… but maybe that\'s what makes you special."' },
  ];

  return (
    <section style={{ padding: "100px 24px", background: "linear-gradient(180deg, #FFF4F0 0%, #FDF8F4 100%)", position: "relative" }}>
      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        <SectionWrapper>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1rem", color: "#C9A45C", letterSpacing: "0.1em", marginBottom: 12 }}>why she's special</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#3D2219" }}>
              A few things worth saying out loud
            </h2>
            <Divider />
          </div>
        </SectionWrapper>

        <SectionWrapper>
          <div>
            {items.map((item, i) => (
              <div key={i} className="special-item" style={{ animationDelay: `${i * 0.1}s` }}>
                <div style={{
                  minWidth: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(212,168,160,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1rem",
                  color: "#D4A8A0",
                  border: "1px solid rgba(212,168,160,0.25)",
                  flexShrink: 0,
                }}>
                  {item.symbol}
                </div>
                <p style={{
                  fontFamily: i === 4 ? "'Cormorant Garamond', serif" : "'Cormorant Garamond', serif",
                  fontStyle: i === 4 ? "italic" : "normal",
                  fontSize: i === 4 ? "clamp(1.1rem, 2.5vw, 1.3rem)" : "clamp(1rem, 2.2vw, 1.15rem)",
                  color: i === 4 ? "#5C3A32" : "#6B4A42",
                  lineHeight: 1.8,
                }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </SectionWrapper>
      </div>
    </section>
  );
}

function FunnySection() {
  const cards = [
    {
      line: "Honestly, I was doing perfectly fine… then you showed up 😭",
      note: "Not complaining. Just stating facts.",
    },
    {
      line: "I don't believe in love at first sight… but I'm willing to reconsider.",
      note: "Purely for scientific reasons, of course.",
    },
    {
      line: "You're the reason my screen time increased. Not proud. But worth it.",
      note: "Worth every hour, if we're being honest.",
    },
  ];

  return (
    <section style={{ padding: "100px 24px", background: "#FDF6EE" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <SectionWrapper>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1rem", color: "#C9A45C", letterSpacing: "0.1em", marginBottom: 12 }}>a lighter note</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#3D2219" }}>
              Okay, in all honesty though…
            </h2>
            <Divider />
          </div>
        </SectionWrapper>

        <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {cards.map((card, i) => (
            <SectionWrapper key={i}>
              <div className="funny-card">
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(1.05rem, 2.2vw, 1.2rem)",
                  color: "#3D2219",
                  lineHeight: 1.75,
                  marginBottom: 16,
                }}>
                  {card.line}
                </p>
                <p style={{
                  fontSize: "0.82rem",
                  color: "#A07068",
                  fontStyle: "italic",
                  borderTop: "1px solid rgba(212,168,160,0.2)",
                  paddingTop: 12,
                  fontFamily: "'Cormorant Garamond', serif",
                }}>
                  {card.note}
                </p>
              </div>
            </SectionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalSection() {
  const [clicked, setClicked] = useState(false);

  return (
    <section style={{
      minHeight: "80vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "100px 24px",
      background: "radial-gradient(ellipse 90% 80% at 50% 50%, #FFF0E8 0%, #FFE8E8 40%, #FDF0F8 70%, #FDF6EE 100%)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div className="glow-circle" style={{ width: 500, height: 500, background: "radial-gradient(circle, rgba(240,180,185,0.25) 0%, transparent 70%)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", animation: "softPulse 5s ease-in-out infinite" }} />

      <div style={{ maxWidth: 700, textAlign: "center", position: "relative", zIndex: 1 }}>
        <SectionWrapper>
          <p style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.1rem", color: "#C9A45C", letterSpacing: "0.08em", marginBottom: 20 }}>
            to end, simply —
          </p>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: "clamp(1.8rem, 4.5vw, 3rem)",
            color: "#3D2219",
            lineHeight: 1.5,
            marginBottom: 28,
          }}>
            "I don't know where this goes…{" "}
            <em>but I know I want you in my story."</em>
          </h2>

          <Divider />

          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "clamp(1.05rem, 2.2vw, 1.2rem)",
            color: "#7A5248",
            lineHeight: 1.9,
            maxWidth: 520,
            margin: "28px auto",
          }}>
            "If you ever feel the same… maybe this could be our beginning."
          </p>

          <p style={{
            fontSize: "0.88rem",
            color: "#A07A72",
            marginBottom: 40,
            lineHeight: 1.8,
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
          }}>
            No pressure. No expectations. Just a quiet, honest feeling —<br />
            written down before it could be talked out of.
          </p>

          <button
            className="hero-btn"
            onClick={() => setClicked(true)}
            style={clicked ? { background: "linear-gradient(135deg, #C9A45C 0%, #D4B870 100%)", boxShadow: "0 8px 30px rgba(201,164,92,0.35)" } : {}}
          >
            <span>
              {clicked ? "That's all I needed ✦" : "If this made you smile, that's enough for me ❤️"}
            </span>
          </button>

          {clicked && (
            <p style={{
              marginTop: 24,
              fontFamily: "'Dancing Script', cursive",
              fontSize: "1.1rem",
              color: "#C9A45C",
              animation: "fadeInUp 0.8s ease both",
            }}>
              Truly. ✦
            </p>
          )}
        </SectionWrapper>
      </div>
    </section>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: "18px 40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      transition: "all 0.4s ease",
      background: scrolled ? "rgba(253,246,238,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "0.5px solid rgba(212,168,160,0.2)" : "none",
    }}>
      <p style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.2rem", color: "#B57A72" }}>
        ✦ for her
      </p>
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "0.85rem", color: "#B57A72", opacity: 0.7 }}>
        — written with honesty
      </p>
    </nav>
  );
}

export default function App() {
  const aboutRef = useRef(null);

  const scrollToAbout = () => {
    aboutRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <style>{globalStyles}</style>
      <FloatingParticles />
      <Nav />

      <main style={{ position: "relative", zIndex: 1 }}>
        <HeroSection onScroll={scrollToAbout} />
        <div ref={aboutRef}>
          <AboutSection />
        </div>
        <EyesSmileSection />
        <ShayariSection />
        <WhySpecialSection />
        <FunnySection />
        <FinalSection />
      </main>

      <footer style={{
        padding: "40px 24px",
        textAlign: "center",
        background: "#FDF6EE",
        borderTop: "0.5px solid rgba(212,168,160,0.2)",
      }}>
        <p style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1rem", color: "#C9A45C" }}>✦</p>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "0.85rem", color: "#B57A72", marginTop: 8, opacity: 0.7 }}>
          made quietly, for someone quietly wonderful.
        </p>
      </footer>
    </>
  );
}
