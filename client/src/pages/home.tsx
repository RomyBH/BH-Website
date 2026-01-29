import { motion } from "framer-motion";
import { ArrowRight, Check, Menu, X, Package, TestTube, FileText, HeartPulse, Stethoscope } from "lucide-react";
import LogoMark from "@assets/BH-mark-only_1769449362776.png";
import TestimonialPerson from "../assets/images/testimonial-person.jpg";
import FamilyHealth from "../assets/images/family-health.jpg";
import { useState } from "react";
import Footer from "../components/Footer";

const baseTransition = { duration: 0.6 } as const;

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: baseTransition,
};

const sectionClass = "relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

const testimonials = {
  patient1: {
    quote: "I spent years managing my health reactively. Now I actually understand what I'm working with—and so does my doctor.",
    name: "Michael R.",
    title: "Biography Health member",
    type: "patient",
    isPlaceholder: true
  },
  physician1: {
    quote: "As a primary care physician, I've seen how whole genome data changes the conversation with my patients. They come in with real, actionable information—not guesses. It's transformed how I approach preventive care.",
    name: "Dr. Sarah Chen",
    title: "Internal Medicine",
    location: "San Francisco, CA",
    type: "physician",
    isPlaceholder: true
  },
  patient2: {
    quote: "Three of my medications weren't right for my genetics. My doctor and I adjusted them within a week of getting my results. I finally feel like myself again.",
    name: "Sarah T.",
    title: "Biography Health member",
    type: "patient",
    isPlaceholder: true
  },
  physician2: {
    quote: "Biography Health gives my patients insights I simply couldn't access through standard testing. The pharmacogenomics data alone has changed how I prescribe medications.",
    name: "Dr. James Wright",
    title: "Family Medicine",
    location: "Austin, TX",
    type: "physician",
    isPlaceholder: true
  },
  patient3: {
    quote: "I bought this for peace of mind. What I got was a roadmap for the next 30 years of my health.",
    name: "David L.",
    title: "Biography Health member",
    type: "patient",
    isPlaceholder: true
  },
};

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function RadiatingGenomicsMap() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]"
      >
        {[...Array(8)].map((_, ring) => (
          <div
            key={ring}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
            style={{
              width: `${(ring + 1) * 70}px`,
              height: `${(ring + 1) * 70}px`,
              borderColor: ring % 3 === 0 ? 'rgba(81,67,173,0.2)' : ring % 3 === 1 ? 'rgba(94,202,173,0.2)' : 'rgba(56,156,246,0.2)',
            }}
          />
        ))}
        {[...Array(24)].map((_, i) => {
          const angle = (i / 24) * Math.PI * 2;
          const radius = 100 + (i % 5) * 40;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const colors = ['#5143AD', '#5ECAAD', '#389CF6'];
          return (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
              style={{
                transform: `translate(${x}px, ${y}px)`,
                backgroundColor: colors[i % 3],
                opacity: 0.4 + (i % 4) * 0.15,
              }}
            />
          );
        })}
      </motion.div>
    </div>
  );
}

function BiographyRings({ opacity = 0.15 }: { opacity?: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute -right-20 -top-20 w-80 h-80" viewBox="0 0 200 200" style={{ opacity }} aria-hidden="true">
        <path d="M100 20 A80 80 0 0 1 180 100" fill="none" stroke="#5143AD" strokeWidth="12" strokeLinecap="round" />
        <path d="M100 30 A70 70 0 0 1 170 100" fill="none" stroke="#5ECAAD" strokeWidth="8" strokeLinecap="round" />
        <path d="M100 40 A60 60 0 0 1 160 100" fill="none" stroke="#389CF6" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <svg className="absolute -left-16 -bottom-16 w-64 h-64" viewBox="0 0 200 200" style={{ opacity }} aria-hidden="true">
        <path d="M100 180 A80 80 0 0 1 20 100" fill="none" stroke="#5ECAAD" strokeWidth="10" strokeLinecap="round" />
        <path d="M100 170 A70 70 0 0 1 30 100" fill="none" stroke="#389CF6" strokeWidth="8" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function PatientTestimonial({ testimonial, variant = "card" }: { testimonial: typeof testimonials.patient1, variant?: "card" | "simple" | "featured" }) {
  if (variant === "featured") {
    return (
      <motion.div {...fadeUp} className="max-w-[700px] mx-auto text-center">
        <blockquote>
          <span className="text-6xl text-[#5143AD]/15 font-serif block mb-2" aria-hidden="true">"</span>
          <p className="text-xl sm:text-2xl italic text-[#172732] leading-relaxed" data-testid="text-testimonial-quote">
            "{testimonial.quote}"
          </p>
          <footer className="mt-6 font-semibold text-[#172732]" data-testid="text-testimonial-attribution">
            — {testimonial.name}, {testimonial.title}
          </footer>
        </blockquote>
      </motion.div>
    );
  }

  if (variant === "simple") {
    return (
      <motion.div {...fadeUp}>
        <blockquote>
          <span className="text-5xl text-[#5143AD]/20 font-serif block mb-2" aria-hidden="true">"</span>
          <p className="text-xl sm:text-2xl italic text-[#3F3F3F] leading-relaxed" data-testid="text-testimonial-quote">
            "{testimonial.quote}"
          </p>
          <footer className="mt-6 font-semibold text-[#172732]" data-testid="text-testimonial-attribution">
            — {testimonial.name}, {testimonial.title}
          </footer>
        </blockquote>
      </motion.div>
    );
  }

  return (
    <motion.div {...fadeUp} className="relative max-w-[720px] mx-auto">
      <BiographyRings opacity={0.1} />
      <div className="relative bg-[#EDEDF0] rounded-xl shadow-lg p-8 sm:p-10">
        <span className="text-6xl text-[#5143AD]/20 font-serif absolute top-4 left-6" aria-hidden="true">"</span>
        <blockquote className="relative z-10 pt-8">
          <p className="text-lg sm:text-xl italic text-[#3F3F3F] leading-relaxed" data-testid="text-testimonial-quote">
            "{testimonial.quote}"
          </p>
          <footer className="mt-6 font-semibold text-[#172732]" data-testid="text-testimonial-attribution">
            — {testimonial.name}, {testimonial.title}
          </footer>
        </blockquote>
      </div>
    </motion.div>
  );
}

function PhysicianTestimonial({ testimonial, showPhoto = false }: { testimonial: typeof testimonials.physician1, showPhoto?: boolean }) {
  return (
    <motion.div {...fadeUp} className={`grid gap-8 ${showPhoto ? 'lg:grid-cols-[1.2fr_1fr]' : ''} items-center`}>
      <div className="bg-white rounded-xl shadow-md p-8 border-l-4 border-[#5143AD]">
        <span className="text-5xl text-[#5143AD]/15 font-serif block mb-2" aria-hidden="true">"</span>
        <blockquote>
          <p className="text-lg sm:text-xl italic text-[#3F3F3F] leading-relaxed" data-testid="text-physician-testimonial-quote">
            "{testimonial.quote}"
          </p>
          <footer className="mt-6">
            <p className="font-semibold text-[#172732]" data-testid="text-physician-testimonial-attribution">
              — {testimonial.name}, {testimonial.title}
            </p>
            <p className="text-sm text-[#3F3F3F]">{testimonial.location}</p>
          </footer>
        </blockquote>
      </div>
      {showPhoto && (
        <div className="flex justify-center lg:justify-start">
          <div className="w-20 h-20 rounded-full bg-[#EDEDF0] border-2 border-white shadow-md flex items-center justify-center">
            <Stethoscope className="w-8 h-8 text-[#5143AD]" />
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#3F3F3F]">
      {/* SECTION 1: Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <nav className={`${sectionClass} flex items-center justify-between py-4`} aria-label="Main navigation">
          <button
            type="button"
            onClick={() => scrollToId("hero")}
            className="flex items-center gap-2"
            data-testid="button-nav-logo-home"
          >
            <img src={LogoMark} alt="Biography Health" className="h-8 w-8" data-testid="img-logo-mark" />
            <span className="text-lg font-semibold text-[#172732]">
              Biography <span className="font-extrabold">Health</span>
            </span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="/what-we-test"
              className="text-sm font-semibold text-[#3F3F3F] hover:text-[#5143AD] transition-colors"
              data-testid="button-nav-what-we-test"
            >
              What We Test
            </a>
            <a
              href="/how-it-works"
              className="text-sm font-semibold text-[#3F3F3F] hover:text-[#5143AD] transition-colors"
              data-testid="button-nav-how-it-works"
            >
              How It Works
            </a>
            <a
              href="/for-physicians"
              className="text-sm font-semibold text-[#3F3F3F] hover:text-[#5143AD] transition-colors"
              data-testid="button-nav-for-physicians"
            >
              For Physicians
            </a>
            <button
              type="button"
              onClick={() => scrollToId("pricing")}
              className="text-sm font-semibold text-[#3F3F3F] hover:text-[#5143AD] transition-colors"
              data-testid="button-nav-pricing"
            >
              Pricing
            </button>
          </div>

          <button
            type="button"
            onClick={() => scrollToId("final-cta")}
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#5143AD] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4538a0] transition-colors"
            data-testid="button-nav-get-started"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-6 space-y-4">
            <a
              href="/what-we-test"
              className="block text-base font-semibold text-[#3F3F3F] hover:text-[#5143AD]"
              onClick={() => setMobileMenuOpen(false)}
            >
              What We Test
            </a>
            <a
              href="/how-it-works"
              className="block text-base font-semibold text-[#3F3F3F] hover:text-[#5143AD]"
              onClick={() => setMobileMenuOpen(false)}
            >
              How It Works
            </a>
            <a
              href="/for-physicians"
              className="block text-base font-semibold text-[#3F3F3F] hover:text-[#5143AD]"
              onClick={() => setMobileMenuOpen(false)}
            >
              For Physicians
            </a>
            {["Pricing"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  scrollToId(item.toLowerCase().replace(/ /g, "-"));
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left text-base font-semibold text-[#3F3F3F] hover:text-[#5143AD]"
              >
                {item}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                scrollToId("final-cta");
                setMobileMenuOpen(false);
              }}
              className="w-full mt-4 rounded-full bg-[#5143AD] px-5 py-3 text-sm font-semibold text-white"
            >
              Get Started
            </button>
          </div>
        )}
      </header>

      <main>
        {/* SECTION 2: Hero */}
        <section id="hero" className={`${sectionClass} py-16 sm:py-24`}>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <motion.div {...fadeUp} className="space-y-6" data-testid="section-hero-copy">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5143AD]" data-testid="text-hero-kicker">
                Whole Genome Sequencing · AI Insights
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-tight text-[#172732]" data-testid="text-hero-headline">
                Your complete genetic blueprint. Finally in your hands.
              </h1>
              <p className="max-w-[480px] text-lg sm:text-xl text-[#3F3F3F] leading-relaxed" data-testid="text-hero-subheadline">
                Whole genome sequencing with AI-powered insights—delivered directly to you, with results designed to share when you're ready.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToId("pricing")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#5143AD] px-6 py-3 text-base font-semibold text-white shadow-lg hover:bg-[#4538a0] transition-all hover-elevate"
                  data-testid="button-get-started-hero"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="/what-we-test"
                  className="inline-flex items-center gap-1.5 text-base font-semibold text-[#5ECAAD] hover:text-[#4bb89a] transition-colors"
                  data-testid="button-see-what-we-test-hero"
                >
                  See What We Test
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="flex flex-wrap gap-6 pt-4 text-sm text-[#3F3F3F]">
                <div className="flex items-center gap-2" data-testid="text-hero-pill-clinically-reviewed">
                  <Check className="h-4 w-4 text-[#5ECAAD]" />
                  Clinically reviewed results
                </div>
                <div className="flex items-center gap-2" data-testid="text-hero-pill-private">
                  <Check className="h-4 w-4 text-[#5ECAAD]" />
                  Your data, your control
                </div>
              </div>
            </motion.div>

            <motion.div
              {...fadeUp}
              className="relative h-[320px] lg:h-[420px] rounded-3xl overflow-hidden"
              data-testid="card-hero-visual"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#5143AD]/5 via-transparent to-[#5ECAAD]/10" />
              <RadiatingGenomicsMap />

              <div className="relative h-full flex flex-col justify-end p-6 sm:p-8">
                <div className="flex flex-wrap gap-4">
                  <div className="flex-1 min-w-[140px] rounded-2xl bg-[#172732] px-5 py-4 text-white" data-testid="card-hero-metric-completion">
                    <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/70">Genome Coverage</p>
                    <p className="mt-1 text-3xl font-extrabold">100%</p>
                    <p className="mt-1 text-xs text-white/80">Every gene. Every variant.</p>
                  </div>
                  <div className="flex-1 min-w-[140px] rounded-2xl bg-[#5143AD] px-5 py-4 text-white" data-testid="card-hero-metric-conditions">
                    <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/70">Conditions Analyzed</p>
                    <p className="mt-1 text-3xl font-extrabold">300+</p>
                    <p className="mt-1 text-xs text-white/80">Continuously updated with new science.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 3: Credibility Bar */}
        <section className="bg-[#EDEDF0] py-6">
          <div className={`${sectionClass} text-center space-y-3`}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#172732]" data-testid="text-credibility-label">
              Built for people who want to lead with foresight, not fear.
            </p>
            <p className="text-sm text-[#3F3F3F]" data-testid="text-credibility-items">
              Whole Genome Sequencing · AI-Powered Analysis · Clinically Reviewed · Your Data, Your Control
            </p>
          </div>
        </section>

        {/* SECTION 4: Problem/Stakes */}
        <section id="problem" className={`${sectionClass} py-20 sm:py-24`}>
          <motion.div {...fadeUp} className="max-w-[680px] mx-auto text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#172732]" data-testid="text-problem-headline">
              Your doctor can't protect you from what they can't see.
            </h2>
            <div className="space-y-4 text-lg text-[#3F3F3F]">
              <p data-testid="text-problem-body-1">
                Annual checkups catch problems after they start, and most DNA tests only glance at less than one percent of your genome.
              </p>
              <p data-testid="text-problem-body-2">
                Biography reads the full picture so you and your doctor can act before issues appear—not after.
              </p>
            </div>
          </motion.div>
        </section>

        {/* PATIENT TESTIMONIAL #1 - After Problem Section */}
        <section className={`${sectionClass} pb-20`} data-testid="section-testimonial-patient-1">
          <PatientTestimonial testimonial={testimonials.patient1} variant="card" />
        </section>

        {/* SECTION 6: What You Get */}
        <section id="what-we-test" className="bg-[#EDEDF0] py-20 sm:py-24">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="space-y-10">
              <div className="max-w-[720px] space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#172732]" data-testid="text-what-you-get-headline">
                  One test. A lifetime of clarity.
                </h2>
                <p className="text-lg text-[#3F3F3F]" data-testid="text-what-you-get-intro">
                  Biography Health reads one hundred percent of your genetic code—not the one to two percent most tests cover. Our AI analyzes your results against the latest research and delivers a clear, actionable report directly to you. No referrals. No confusion. Just answers.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  { num: 1, color: "#5143AD", title: "Complete", body: "Whole genome sequencing—every gene, every variant, nothing skipped." },
                  { num: 2, color: "#5ECAAD", title: "Clear", body: "AI-powered insights translated into language you can actually use." },
                  { num: 3, color: "#389CF6", title: "Yours", body: "Delivered to you. Share with your doctor when and if you choose." },
                ].map((card, index) => (
                  <motion.article
                    key={card.num}
                    {...fadeUp}
                    transition={{ ...baseTransition, delay: 0.1 * index }}
                    className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg hover-elevate transition-all"
                    data-testid={`card-what-you-get-${card.num}`}
                  >
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold mb-4"
                      style={{ backgroundColor: card.color }}
                    >
                      {card.num}
                    </div>
                    <h3 className="text-xl font-bold text-[#172732]">{card.title}</h3>
                    <p className="mt-3 text-[#3F3F3F]">{card.body}</p>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 7: What You'll Discover */}
        <section id="discover" className={`${sectionClass} py-20 sm:py-24`}>
          <motion.div {...fadeUp} className="space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-[600px] space-y-3">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#172732]" data-testid="text-discover-headline">
                  Know what's written in your DNA.
                </h2>
                <p className="text-lg text-[#3F3F3F]" data-testid="text-discover-intro">
                  Visual, intuitive categories help you understand which parts of your genome matter for today, tomorrow, and the people you love.
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToId("what-we-test")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5ECAAD] hover:text-[#4bb89a] transition-colors"
                data-testid="button-see-everything-we-test"
              >
                See Everything We Test
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { id: "disease-risk", color: "#5143AD", title: "Disease Risk", body: "Cardiac, cancer, neurological, and metabolic conditions before symptoms show up." },
                { id: "drug-response", color: "#5ECAAD", title: "Drug Response", body: "How your body processes medications—what works, what doesn't, and what to avoid." },
                { id: "carrier-status", color: "#389CF6", title: "Carrier Status", body: "Inherited variants you could pass to future generations." },
                { id: "hereditary", color: "#5143AD", title: "Hereditary Conditions", body: "Confirm what really runs in your family and what doesn't." },
                { id: "fitness", color: "#5ECAAD", title: "Fitness & Nutrition", body: "How your genes influence energy, recovery, metabolism, and nutrient needs." },
                { id: "ancestry", color: "#389CF6", title: "Ancestry", body: "A complete view of your genetic heritage, not just broad regions." },
              ].map((item, index) => (
                <motion.article
                  key={item.id}
                  {...fadeUp}
                  transition={{ ...baseTransition, delay: 0.05 * index }}
                  className="bg-white border border-[#EDEDF0] rounded-xl p-5 shadow-sm hover:shadow-md hover-elevate transition-all"
                  data-testid={`card-discover-${item.id}`}
                >
                  <span
                    className="inline-block px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider text-white mb-3"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.title}
                  </span>
                  <p className="text-sm text-[#3F3F3F]">{item.body}</p>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        {/* SECTION 8: Who This Is For */}
        <section id="who-this-is-for" className="bg-[#EDEDF0] py-20 sm:py-24">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="space-y-10">
              <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] items-center">
                <div className="relative h-64 lg:h-80 rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={FamilyHealth}
                    alt="Happy family enjoying healthy lifestyle"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#172732]/20 to-transparent" />
                </div>
                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#172732]">Is this for you?</h2>
                  <p className="text-lg text-[#3F3F3F]">
                    Biography Health is built for people who want to understand their health at the deepest level—and do something about it.
                  </p>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {[
                  { title: "You have a family history you can't ignore", body: "Heart disease, cancer, diabetes—you've seen it in your family. Now you can know if you carry the same risks." },
                  { title: "You're tired of trial-and-error prescriptions", body: "Medications affect everyone differently. Your DNA reveals which ones are likely to work for your body." },
                  { title: "You want to be proactive, not reactive", body: "You don't wait for symptoms. You want to know what's coming so you can act early." },
                  { title: "You've done consumer DNA tests and want more", body: "23andMe and Ancestry only scratch the surface. You're ready for the complete picture." },
                  { title: "You believe your health data belongs to you", body: "Not your insurance company. Not a hospital system. You." },
                ].map((item, index) => (
                  <motion.article
                    key={index}
                    {...fadeUp}
                    transition={{ ...baseTransition, delay: 0.08 * index }}
                    className="bg-white rounded-xl p-6 shadow-sm"
                    data-testid={`card-persona-${index + 1}`}
                  >
                    <h3 className="text-base font-bold text-[#172732] mb-3">{item.title}</h3>
                    <p className="text-sm text-[#3F3F3F]">{item.body}</p>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* PHYSICIAN TESTIMONIAL #1 - After "Is this for you?" */}
        <section className={`${sectionClass} py-20`} data-testid="section-testimonial-physician-1">
          <motion.div {...fadeUp} className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5143AD] text-center">
              What Physicians Are Saying
            </p>
            <PhysicianTestimonial testimonial={testimonials.physician1} showPhoto={true} />
            <p className="text-xs text-center text-[#3F3F3F]/60 italic">
              Physician testimonials collected from Biography Health network providers
            </p>
          </motion.div>
        </section>

        {/* SECTION 9: How It Works */}
        <section id="how-it-works" className="bg-[#EDEDF0] py-20 sm:py-24">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="space-y-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#172732]" data-testid="text-how-it-works-headline">
                    Simple. Private. Empowering.
                  </h2>
                  <p className="max-w-xl text-lg text-[#3F3F3F]" data-testid="text-how-it-works-intro">
                    From order to action, every step is designed to fit into your life—not the other way around.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToId("how-it-works")}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5ECAAD] hover:text-[#4bb89a] transition-colors"
                  data-testid="button-see-how-it-works"
                >
                  See How It Works
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="relative">
                <div className="hidden md:block absolute top-6 left-0 right-0 h-0.5 bg-white/50" style={{ left: "12%", right: "12%" }} />
                <ol className="grid gap-6 md:grid-cols-4" data-testid="list-how-it-works-steps">
                  {[
                    { num: 1, color: "#5143AD", title: "Order your kit", body: "Delivered discreetly to your door in days.", Icon: Package },
                    { num: 2, color: "#5ECAAD", title: "Collect your sample", body: "Simple at-home saliva collection in minutes.", Icon: TestTube },
                    { num: 3, color: "#389CF6", title: "Get your results", body: "AI-powered, clinically reviewed report in your secure account.", Icon: FileText },
                    { num: 4, color: "#5143AD", title: "Take action", body: "Use the insights on your own or with your doctor.", Icon: HeartPulse },
                  ].map((step, index) => (
                    <motion.li
                      key={step.num}
                      {...fadeUp}
                      transition={{ ...baseTransition, delay: 0.1 * index }}
                      className="relative bg-white rounded-xl border border-white/50 p-6 shadow-sm hover:shadow-md hover-elevate transition-all"
                      data-testid={`card-how-it-works-step-${step.num}`}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <span
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                          style={{ backgroundColor: step.color }}
                        >
                          {step.num}
                        </span>
                        <step.Icon className="h-6 w-6" style={{ color: step.color }} />
                      </div>
                      <h3 className="text-base font-semibold text-[#172732]">{step.title}</h3>
                      <p className="mt-2 text-sm text-[#3F3F3F]">{step.body}</p>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 10: Comparison Table */}
        <section id="comparison" className={`${sectionClass} py-20 sm:py-24`}>
          <motion.div {...fadeUp} className="space-y-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#172732] text-center" data-testid="text-comparison-headline">
              Not all DNA tests are created equal.
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-xl shadow-md overflow-hidden" data-testid="table-comparison">
                <thead>
                  <tr className="bg-[#172732] text-white">
                    <th className="px-4 py-4 text-left text-sm font-semibold">Feature</th>
                    <th className="px-4 py-4 text-center text-sm font-semibold">Consumer Tests</th>
                    <th className="px-4 py-4 text-center text-sm font-semibold">Clinical Panels</th>
                    <th className="px-4 py-4 text-center text-sm font-semibold bg-[#5143AD]/20">Biography Health</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Genome coverage", consumer: "<1%", clinical: "1–2%", biography: "100%" },
                    { feature: "Conditions analyzed", consumer: "Limited traits", clinical: "Specific genes only", biography: "300+ conditions" },
                    { feature: "Drug response", consumer: "Basic", clinical: "Sometimes", biography: "Comprehensive" },
                    { feature: "Carrier screening", consumer: "Partial", clinical: "Varies", biography: "Full" },
                    { feature: "Future-proof", consumer: "No", clinical: "No", biography: "Yes" },
                    { feature: "You own your data", consumer: "Limited", clinical: "Rarely", biography: "Completely" },
                  ].map((row, index) => (
                    <tr key={row.feature} className={index % 2 === 0 ? "bg-white" : "bg-[#F8F8F8]"}>
                      <td className="px-4 py-4 text-sm font-medium text-[#3F3F3F]">{row.feature}</td>
                      <td className="px-4 py-4 text-center text-sm text-[#3F3F3F]">{row.consumer}</td>
                      <td className="px-4 py-4 text-center text-sm text-[#3F3F3F]">{row.clinical}</td>
                      <td className="px-4 py-4 text-center text-sm font-semibold text-[#5143AD] bg-[#5143AD]/5">{row.biography}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </section>

        {/* PATIENT TESTIMONIAL #2 - After Comparison Table */}
        <section className="bg-[#EDEDF0] py-20" data-testid="section-testimonial-patient-2">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="grid gap-8 lg:grid-cols-[1.1fr_1fr] items-center">
              <PatientTestimonial testimonial={testimonials.patient2} variant="simple" />
              <div className="relative h-64 lg:h-72 rounded-xl overflow-hidden shadow-lg">
                <img
                  src={TestimonialPerson}
                  alt="Person feeling healthy and confident"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#172732]/20 to-transparent" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 12: Your Data, Your Control */}
        <section id="for-physicians" className={`${sectionClass} py-20 sm:py-24`}>
          <motion.div {...fadeUp} className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#172732]">
                Your health. Your data. Your decision.
              </h2>
              <div className="space-y-4 text-lg text-[#3F3F3F]">
                <p>
                  This is your genetic information—not your insurer's and not locked inside a hospital portal.
                </p>
                <p>
                  Keep it private, share it with your doctor, or return to it as the science evolves. Your genome stays the same; what you can do with it keeps improving.
                </p>
              </div>
            </div>
            <div className="bg-[#172732] rounded-2xl p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5ECAAD] mb-4">For You & Your Physician</p>
              <p className="text-lg mb-6">
                Exportable summaries, clinical references, and conversation guides for your next visit.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-t border-white/20 pt-4">
                  <span>Share securely</span>
                  <span className="px-3 py-1 bg-[#5ECAAD] text-[#172732] rounded-full text-xs font-semibold">You Control Access</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/20 pt-4">
                  <span>Update over time</span>
                  <span className="text-sm text-white/70">New insights, same genome.</span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 13: Trust Badges */}
        <section className="bg-[#EDEDF0] py-12">
          <div className={`${sectionClass} text-center space-y-4`}>
            <h3 className="text-xl font-bold text-[#172732]">Serious science. Simple experience.</h3>
            <p className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-[#3F3F3F]">
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#5ECAAD]" />CLIA-certified lab</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#5ECAAD]" />CAP-accredited</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#5ECAAD]" />HIPAA compliant</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#5ECAAD]" />Clinically reviewed</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#5ECAAD]" />Your data stays yours</span>
            </p>
          </div>
        </section>

        {/* PHYSICIAN TESTIMONIAL #2 - Before Pricing */}
        <section className={`${sectionClass} py-16`} data-testid="section-testimonial-physician-2">
          <motion.div {...fadeUp} className="max-w-3xl mx-auto text-center space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5143AD]">
              Trusted By Physicians
            </p>
            <blockquote>
              <span className="text-5xl text-[#5143AD]/15 font-serif" aria-hidden="true">"</span>
              <p className="text-lg sm:text-xl italic text-[#3F3F3F] leading-relaxed">
                "{testimonials.physician2.quote}"
              </p>
              <footer className="mt-6">
                <p className="font-semibold text-[#172732]">
                  — {testimonials.physician2.name}, {testimonials.physician2.title}
                </p>
                <p className="text-sm text-[#3F3F3F]">{testimonials.physician2.location}</p>
              </footer>
            </blockquote>
          </motion.div>
        </section>

        {/* SECTION 14: Pricing */}
        <section id="pricing" className={`${sectionClass} py-20 sm:py-24`}>
          <motion.div {...fadeUp} className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#172732]">
                One price. A lifetime of insights.
              </h2>
              <p className="text-lg text-[#3F3F3F]">
                Pay once for sequencing that never has to be repeated. As research advances, your existing data can unlock new reports without collecting another sample.
              </p>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl border-2 border-[#5143AD]/20 shadow-xl p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5ECAAD] mb-2">Founding Member Pricing</p>
                <p className="text-5xl font-extrabold text-[#172732]">$1,250</p>
                <p className="text-[#3F3F3F] mt-1">one-time</p>
                <p className="text-sm text-[#3F3F3F] mt-4 mb-6">
                  Includes whole genome sequencing, secure storage, and ongoing updates to your insights.
                </p>
                <button
                  type="button"
                  onClick={() => scrollToId("final-cta")}
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-[#5143AD] px-6 py-4 text-base font-semibold text-white hover:bg-[#4538a0] transition-colors"
                  data-testid="button-get-started-pricing"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <p className="text-center text-sm text-[#3F3F3F] mt-4">
                What this typically costs elsewhere: $3,000–$5,000+
              </p>
              <p className="text-center text-sm font-semibold text-[#5ECAAD] mt-2">
                Founding member pricing available for a limited time.
              </p>
            </div>
          </motion.div>
        </section>

        {/* PATIENT TESTIMONIAL #3 - Before Final CTA */}
        <section className="bg-[#5143AD]/8 py-20" data-testid="section-testimonial-patient-3">
          <div className={sectionClass}>
            <PatientTestimonial testimonial={testimonials.patient3} variant="featured" />
          </div>
        </section>

        {/* SECTION 16: Final CTA */}
        <section id="final-cta" className="relative bg-[#172732] py-20 sm:py-28 overflow-hidden">
          <BiographyRings opacity={0.15} />
          <div className={`${sectionClass} relative z-10 text-center`}>
            <motion.div {...fadeUp} className="max-w-[600px] mx-auto space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-white" data-testid="text-final-cta-headline">
                The answers are already inside you.
              </h2>
              <p className="text-lg sm:text-xl text-[#EDEDF0]" data-testid="text-final-cta-subheadline">
                One test. Every gene. Insights for life. Take the first step toward a more informed, proactive relationship with your health.
              </p>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full bg-[#5ECAAD] px-8 py-4 text-base font-semibold text-[#172732] hover:bg-[#4bb89a] transition-colors hover-elevate"
                data-testid="button-get-started-final"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
