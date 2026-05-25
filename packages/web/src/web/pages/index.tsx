import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Shield,
  Star,
  Wrench,
  Truck,
  Phone,
  MapPin,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";

/* ─────────────── Intersection Observer Hook ─────────────── */
function useInView(options = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.12, ...options }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ─────────────── Data ─────────────── */
const features = [
  {
    icon: <Truck size={28} className="text-red-600" />,
    title: "New Asphalt Installation",
    desc: "Full-depth driveways, parking lots, and roadways installed to last — built right the first time.",
  },
  {
    icon: <Wrench size={28} className="text-red-600" />,
    title: "Crack Sealing & Repair",
    desc: "Stop small cracks before they become expensive problems. We seal and repair before water moves in.",
  },
  {
    icon: <Shield size={28} className="text-red-600" />,
    title: "Sealcoating Protection",
    desc: "A fresh sealcoat doubles the life of your asphalt and gives it that clean, jet-black finish.",
  },
  {
    icon: <CheckCircle2 size={28} className="text-red-600" />,
    title: "Striping & Line Marking",
    desc: "Crisp, professional striping for parking lots, fire lanes, and ADA-compliant spaces.",
  },
  {
    icon: <Clock size={28} className="text-red-600" />,
    title: "Fast, Reliable Scheduling",
    desc: "We show up on time and finish on schedule — no drawn-out timelines or surprise delays.",
  },
  {
    icon: <Star size={28} className="text-red-600" />,
    title: "Free On-Site Estimates",
    desc: "Get a detailed, no-pressure quote right at your property. Know exactly what you're paying before we start.",
  },
];

const testimonials = [
  {
    name: "Mike Donnelly",
    title: "Homeowner, Columbus OH",
    quote:
      "Pearce Paving completely transformed my driveway. The crew was professional, cleaned up after themselves, and the asphalt looks perfect. I've gotten compliments from my neighbors every week since.",
    initials: "MD",
    color: "bg-red-600",
  },
  {
    name: "Sandra Reyes",
    title: "Property Manager, Retail Plaza",
    quote:
      "We needed our entire parking lot resurfaced and restriped before the holiday season. Pearce Paving got it done on time, on budget, and the quality blew us away. Highly recommend for commercial jobs.",
    initials: "SR",
    color: "bg-gray-800",
  },
  {
    name: "Tom Hargrove",
    title: "HOA Board President",
    quote:
      "Three other companies gave us quotes but Pearce Paving gave us a straight answer, a fair price, and delivered exactly what they promised. Our community roads have never looked better.",
    initials: "TH",
    color: "bg-red-800",
  },
];

const trustedLogos = [
  { name: "HomeAdvisor", abbr: "HA" },
  { name: "Angi", abbr: "AG" },
  { name: "BBB Accredited", abbr: "BBB" },
  { name: "Google Reviews", abbr: "G★" },
  { name: "Thumbtack Pro", abbr: "TT" },
];

/* ─────────────── Nav ─────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Services", href: "#features" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <img src="/logo.jpg" alt="Pearce Paving" className="h-10 w-10 rounded-lg object-cover" />
          <span className={`font-bold text-lg tracking-tight ${scrolled ? "text-gray-900" : "text-white"}`}>
            Pearce Paving
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:text-red-600 ${
                scrolled ? "text-gray-600" : "text-white/90"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-red-600 hover:bg-red-700 active:scale-95 text-white text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
          >
            BOOK NOW
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden p-2 ${scrolled ? "text-gray-800" : "text-white"}`}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-lg border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-gray-700 font-medium text-sm"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="bg-red-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full text-center"
          >
            BOOK NOW
          </a>
        </div>
      )}
    </nav>
  );
}

/* ─────────────── Hero ─────────────── */
function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!videoRef.current) return;
      const scrollY = window.scrollY;
      // Parallax: video moves at 40% of scroll speed
      videoRef.current.style.transform = `translateY(${scrollY * 0.4}px)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center bg-gray-900 overflow-hidden">
      {/* Parallax video background */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          src="/hero-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-[130%] object-cover opacity-40 -top-[15%] absolute left-0 will-change-transform"
          style={{ transform: "translateY(0)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/75 to-gray-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-gray-900/20" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <div>
            <div
              className="inline-flex items-center gap-2 bg-red-600/20 border border-red-600/40 text-red-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-6"
              style={{ animation: "fadeSlideDown 0.6s ease both" }}
            >
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full inline-block" />
              Serving Central Ohio &amp; Surrounding Areas
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
              style={{ animation: "fadeSlideDown 0.7s ease 0.1s both" }}
            >
              Premium Asphalt,<br />
              <span className="text-red-500">Done Right.</span>
            </h1>

            <p
              className="text-gray-300 text-lg leading-relaxed mb-8 max-w-md"
              style={{ animation: "fadeSlideDown 0.7s ease 0.2s both" }}
            >
              From new driveways to full parking lot resurfacing — Pearce Paving delivers
              clean, durable results with no shortcuts.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4"
              style={{ animation: "fadeSlideDown 0.7s ease 0.3s both" }}
            >
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-full transition-all duration-200 shadow-xl hover:shadow-red-900/40 hover:scale-105 active:scale-95 text-base"
              >
                BOOK NOW
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+16145550123"
                className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white/60 text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 backdrop-blur-sm text-base"
              >
                <Phone size={17} />
                Call for a Free Quote
              </a>
            </div>

            <div
              className="flex items-center gap-6 mt-10 pt-10 border-t border-white/10"
              style={{ animation: "fadeSlideDown 0.7s ease 0.4s both" }}
            >
              {[
                { val: "15+", label: "Years Experience" },
                { val: "500+", label: "Projects Completed" },
                { val: "5★", label: "Avg. Rating" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-extrabold text-white">{stat.val}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: image card */}
          <div
            className="hidden md:block"
            style={{ animation: "fadeSlideUp 0.8s ease 0.3s both" }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src="/paving-crew.jpg"
                alt="Paving crew at work"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-green-400 shrink-0" />
                    <span className="text-white text-sm font-medium">Licensed, Insured &amp; BBB Accredited</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1">
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}

/* ─────────────── Social Proof ─────────────── */
function SocialProof() {
  return (
    <section className="bg-white py-12 border-y border-gray-100">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <span className="text-gray-400 text-sm font-semibold tracking-widest uppercase whitespace-nowrap">
            Trusted On
          </span>
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 sm:gap-6 flex-1">
            {trustedLogos.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center gap-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl px-4 py-2.5 transition-colors"
              >
                <span className="text-red-600 font-black text-sm">{logo.abbr}</span>
                <span className="text-gray-500 text-sm font-medium hidden sm:inline">{logo.name}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─────────────── Features ─────────────── */
function Features() {
  return (
    <section id="features" className="bg-[#F8F8F6] py-24">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="text-center mb-14">
          <span className="text-red-600 text-xs font-bold tracking-widest uppercase">What We Do</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            Everything Your Asphalt Needs
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            From first pour to long-term maintenance, we handle every phase of your paving project with expertise and care.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 80}>
              <div className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default h-full">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-100 transition-colors">
                  {f.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Testimonials ─────────────── */
function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="text-center mb-14">
          <span className="text-red-600 text-xs font-bold tracking-widest uppercase">Reviews</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
            ))}
            <span className="text-gray-500 text-sm ml-2">5.0 across 120+ reviews</span>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 100}>
              <div className="bg-[#F8F8F6] border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed flex-1 mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                  <div className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center shrink-0`}>
                    <span className="text-white text-xs font-bold">{t.initials}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.title}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── CTA Banner ─────────────── */
function CTABanner() {
  return (
    <section className="bg-red-600 py-16">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Ready for a Flawless Finish?
          </h2>
          <p className="text-red-100 text-base mb-8 max-w-xl mx-auto">
            Get your free on-site estimate today. No pressure, no hidden fees — just straight-forward paving done right.
          </p>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 bg-white text-red-600 font-bold px-10 py-4 rounded-full hover:bg-gray-50 transition-all duration-200 shadow-xl hover:scale-105 active:scale-95 text-base"
          >
            BOOK NOW
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─────────────── Contact Form ─────────────── */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <section id="contact" className="bg-[#F8F8F6] py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left info */}
          <FadeIn>
            <span className="text-red-600 text-xs font-bold tracking-widest uppercase">Get In Touch</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
              Get Your Free Estimate
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Tell us about your project and we'll get back to you within 24 hours with a detailed, no-obligation quote.
            </p>

            <div className="flex flex-col gap-5">
              {[
                { icon: <Phone size={18} className="text-red-600" />, label: "Phone", val: "(614) 555-0123" },
                { icon: <Mail size={18} className="text-red-600" />, label: "Email", val: "info@pearcepaving.com" },
                { icon: <MapPin size={18} className="text-red-600" />, label: "Service Area", val: "Central Ohio & Surrounding Counties" },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-red-50 rounded-xl flex items-center justify-center shrink-0">{c.icon}</div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium uppercase tracking-wide">{c.label}</div>
                    <div className="text-gray-800 font-semibold text-sm mt-0.5">{c.val}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-5 bg-white border border-gray-100 rounded-2xl shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 size={16} className="text-green-500" />
                <span className="font-semibold text-gray-900 text-sm">Free Estimates</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 size={16} className="text-green-500" />
                <span className="font-semibold text-gray-900 text-sm">Licensed &amp; Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-500" />
                <span className="font-semibold text-gray-900 text-sm">Satisfaction Guaranteed</span>
              </div>
            </div>
          </FadeIn>

          {/* Right form */}
          <FadeIn delay={150}>
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">
              {sent ? (
                <div className="text-center py-10">
                  <CheckCircle2 size={48} className="text-green-500 mx-auto mb-4" />
                  <h3 className="font-extrabold text-gray-900 text-xl mb-2">Message Sent!</h3>
                  <p className="text-gray-500 text-sm">We'll be in touch within 24 hours with your free estimate.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="John Smith"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400 transition"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
                        Email *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="john@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
                        Phone
                      </label>
                      <input
                        type="tel"
                        placeholder="(614) 555-0000"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400 transition"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
                      Project Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us about your project — driveway, parking lot, repairs, square footage if known..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400 transition resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-70 text-white font-bold py-4 rounded-xl transition-all duration-200 hover:shadow-lg active:scale-95 text-sm tracking-wide"
                  >
                    {loading ? "Sending..." : "GET MY FREE ESTIMATE"}
                  </button>
                  <p className="text-center text-gray-400 text-xs">
                    No spam. We'll only contact you about your project.
                  </p>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Footer ─────────────── */
function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="Pearce Paving" className="h-12 w-12 rounded-xl object-cover" />
              <div>
                <div className="font-extrabold text-white text-lg leading-tight">Pearce Paving LLC</div>
                <div className="text-red-400 text-xs font-semibold tracking-widest uppercase">Complete Asphalt Maintenance</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Serving Central Ohio and surrounding areas with professional asphalt installation, repair, and maintenance since 2009.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://www.facebook.com/profile.php?id=100063650006261"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-red-600 rounded-xl flex items-center justify-center transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-red-600 rounded-xl flex items-center justify-center transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-red-600 rounded-xl flex items-center justify-center transition-colors">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <div className="text-white font-bold text-sm mb-4 uppercase tracking-wide">Services</div>
            <ul className="flex flex-col gap-2.5">
              {["Asphalt Installation", "Crack Sealing", "Sealcoating", "Parking Lot Striping", "Pothole Repair", "Resurfacing"].map((s) => (
                <li key={s}>
                  <a href="#features" className="text-gray-400 hover:text-white text-sm transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="text-white font-bold text-sm mb-4 uppercase tracking-wide">Company</div>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "About Us", href: "#" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact", href: "#contact" },
                { label: "Free Estimate", href: "#contact" },
                { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100063650006261" },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Pearce Paving LLC. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────── Root Page ─────────────── */
export default function IndexPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
        * { font-family: 'Poppins', sans-serif; }
        html { scroll-behavior: smooth; }
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <Nav />
      <Hero />
      <SocialProof />
      <Features />
      <Testimonials />
      <CTABanner />
      <Contact />
      <Footer />
    </>
  );
}
