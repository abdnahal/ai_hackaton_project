import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  const features = [
    { title: "AI Resume Analysis", desc: "Get instant feedback on your resume tailored to your target job or internship.", icon: "📄" },
    { title: "Interactive Roadmaps", desc: "A personalized step-by-step path with curated resources (videos, docs, courses).", icon: "🗺️" },
    { title: "AI Mock Interviews", desc: "Practice with our contextual AI interviewer and get real-time feedback.", icon: "🎤" },
  ];

  const pricing = [
    { name: "Starter", price: "Free", features: ["1 Resume Analysis", "Basic Roadmap", "3 Mock Interviews"], btn: "Get Started", primary: false },
    { name: "Pro", price: "$19", priceSub: "/month", features: ["Unlimited Analysis", "Premium Roadmaps", "Unlimited Interviews", "Priority Support"], btn: "Go Pro", primary: true },
    { name: "Team", price: "$49", priceSub: "/month", features: ["Everything in Pro", "Team Analytics", "Custom Interview Sets", "API Access"], btn: "Contact Us", primary: false },
  ];

  return (
    <div style={{ position: 'relative' }}>
      <Navbar />
      <div className="hero-glow" />

      {/* Hero Section */}
      <section className="section-padding" style={{ textAlign: 'center', paddingTop: '10rem' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: '100px',
            background: 'hsla(var(--primary), 0.1)',
            color: 'hsl(var(--primary))',
            fontWeight: 700,
            fontSize: '0.85rem',
            marginBottom: '1.5rem',
            border: '1px solid hsla(var(--primary), 0.2)'
          }}>
            ✨ AI-POWERED CAREER SUCCESS
          </div>
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 900, lineHeight: 1.05, marginBottom: '1.5rem' }} className="gradient-text">
            Land Your Dream Role <br /> with SkillMatch
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'hsl(var(--foreground), 0.7)', marginBottom: '3rem', maxWidth: '700px', margin: '0 auto 3rem' }}>
            The all-in-one AI platform to analyze your resume, build personalized roadmaps, and master interviews.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link href="/onboarding" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
              Start for Free
            </Link>
            <button className="btn btn-outline" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
              Watch Demo
            </button>
          </div>

          <div style={{ marginTop: '5rem', display: 'flex', justifyContent: 'center', gap: '3rem', opacity: 0.5, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 800, fontSize: '1.2rem' }}>GOOGLE</span>
            <span style={{ fontWeight: 800, fontSize: '1.2rem' }}>MICROSOFT</span>
            <span style={{ fontWeight: 800, fontSize: '1.2rem' }}>AMAZON</span>
            <span style={{ fontWeight: 800, fontSize: '1.2rem' }}>META</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-padding" style={{ backgroundColor: 'hsla(var(--foreground), 0.02)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Everything you need to succeed</h2>
            <p style={{ color: 'hsl(var(--foreground), 0.6)', maxWidth: '600px', margin: '0 auto' }}>From day one to your first day on the job, we&apos;ve got you covered with state-of-the-art AI.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {features.map((f, i) => (
              <div key={i} className="glass-card">
                <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{f.icon}</div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>{f.title}</h3>
                <p style={{ color: 'hsl(var(--foreground), 0.7)', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Simple, Transparent Pricing</h2>
            <p style={{ color: 'hsl(var(--foreground), 0.6)' }}>Choose the plan that fits your career stage.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {pricing.map((p, i) => (
              <div key={i} className="glass-card" style={{
                border: p.primary ? '2px solid hsl(var(--primary))' : '1px solid hsla(var(--foreground), 0.1)',
                transform: p.primary ? 'scale(1.05)' : 'none',
                backgroundColor: p.primary ? 'hsla(var(--primary), 0.03)' : 'inherit',
                zIndex: p.primary ? 1 : 0
              }}>
                {p.primary && <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'hsl(var(--primary))', color: 'white', padding: '4px 12px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 800 }}>MOST POPULAR</div>}
                <div style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>{p.name}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '1.5rem' }}>
                  <span style={{ fontSize: '3rem', fontWeight: 900 }}>{p.price}</span>
                  {p.priceSub && <span style={{ color: 'hsl(var(--foreground), 0.5)', fontWeight: 600 }}>{p.priceSub}</span>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
                  {p.features.map((f, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.95rem' }}>
                      <span style={{ color: 'hsl(var(--primary))', fontWeight: 800 }}>✓</span>
                      {f}
                    </div>
                  ))}
                </div>
                <button className={`btn ${p.primary ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%' }}>
                  {p.btn}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="section-padding" style={{ borderTop: '1px solid hsl(var(--border))', backgroundColor: 'hsla(var(--foreground), 0.02)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '1.5rem' }} className="gradient-text">SkillMatch</div>
          <p style={{ color: 'hsl(var(--foreground), 0.5)', fontSize: '0.9rem', marginBottom: '2rem' }}>
            &copy; 2026 SkillMatch Platforms Inc. Elevating careers with AI.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', fontSize: '0.85rem', fontWeight: 600, opacity: 0.7 }}>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Twitter</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
