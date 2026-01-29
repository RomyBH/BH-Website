import { motion } from "framer-motion";
import { ArrowRight, Menu, X, Heart, Pill, Dna, Users, Dumbbell, Apple, Globe, ChevronDown, ChevronRight, Star, Check } from "lucide-react";
import LogoMark from "@assets/BH-mark-only_1769449362776.png";
import { useState } from "react";
// NOTE: Next.js prerender/SSR doesn't have a global `location`.
// `wouter` depends on it, so we use plain anchors for compatibility.
import Footer from "../components/Footer";

const baseTransition = { duration: 0.6 } as const;

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: baseTransition,
};

const sectionClass = "relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

function RadiatingGenomicsMap({ opacity = 0.08 }: { opacity?: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity }}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
        {[...Array(10)].map((_, ring) => (
          <div
            key={ring}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
            style={{
              width: `${(ring + 1) * 80}px`,
              height: `${(ring + 1) * 80}px`,
              borderColor: ring % 3 === 0 ? '#5143AD' : ring % 3 === 1 ? '#5ECAAD' : '#389CF6',
            }}
          />
        ))}
      </div>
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
    </div>
  );
}

const categories = [
  { id: "disease-risk", label: "Disease Risk", Icon: Heart, color: "#5ECAAD" },
  { id: "drug-response", label: "Drug Response", Icon: Pill, color: "#5143AD" },
  { id: "carrier-screening", label: "Carrier Screening", Icon: Dna, color: "#389CF6" },
  { id: "hereditary", label: "Hereditary Conditions", Icon: Users, color: "#5143AD" },
  { id: "fitness", label: "Fitness & Performance", Icon: Dumbbell, color: "#5ECAAD" },
  { id: "nutrition", label: "Nutrition & Metabolism", Icon: Apple, color: "#389CF6" },
  { id: "ancestry", label: "Ancestry", Icon: Globe, color: "#5143AD" },
];

const featuredConditions = [
  { name: "BRCA1 & BRCA2", tag: "Cancer Risk", tagColor: "#5143AD", description: "Genes associated with significantly elevated risk of breast and ovarian cancer. Knowing your status can guide screening and prevention." },
  { name: "APOE (Alzheimer's Risk)", tag: "Neurological", tagColor: "#389CF6", description: "The APOE gene is the strongest genetic risk factor for late-onset Alzheimer's disease. Understanding your variant informs lifestyle and planning." },
  { name: "Lynch Syndrome", tag: "Cancer Risk", tagColor: "#5143AD", description: "A hereditary condition that increases risk of colon, endometrial, and other cancers. Early detection enables life-saving surveillance." },
  { name: "MTHFR Variants", tag: "Metabolic", tagColor: "#5ECAAD", description: "Affects how your body processes folate and B vitamins. Linked to cardiovascular risk, pregnancy complications, and mental health." },
  { name: "Factor V Leiden", tag: "Cardiovascular", tagColor: "#FA8773", description: "The most common inherited blood clotting disorder. Critical to know before surgery, pregnancy, or starting certain medications." },
  { name: "Familial Hypercholesterolemia", tag: "Cardiovascular", tagColor: "#FA8773", description: "Causes dangerously high cholesterol from birth. Often undiagnosed until a cardiac event. Genetic testing is the only definitive diagnosis." },
  { name: "Hereditary Hemochromatosis", tag: "Metabolic", tagColor: "#5ECAAD", description: "Causes iron overload that can damage organs over time. Highly treatable when caught early through genetic testing." },
  { name: "Pharmacogenomics", tag: "Medications", tagColor: "#5143AD", description: "Includes genes like CYP2D6, CYP2C19, and others that determine how you metabolize 150+ common medications." },
];

interface CategorySectionProps {
  id: string;
  Icon: React.ElementType;
  color: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

function CategorySection({ id, Icon, color, title, description, children }: CategorySectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <motion.div {...fadeUp} className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
            <Icon className="w-6 h-6" style={{ color }} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#172732]">{title}</h3>
            <p className="text-[#3F3F3F] mt-1 max-w-2xl">{description}</p>
          </div>
        </div>
        {children}
      </motion.div>
    </section>
  );
}

interface ConditionGroupProps {
  title: string;
  conditions: { name: string; featured?: boolean }[];
  defaultOpen?: boolean;
}

function ConditionGroup({ title, conditions, defaultOpen = false }: ConditionGroupProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-[#EDEDF0] rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-5 py-4 bg-white hover:bg-[#FAFAF8] transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="font-semibold text-[#172732]">{title}</span>
          <span className="text-xs text-[#3F3F3F] bg-[#EDEDF0] px-2 py-0.5 rounded-full">{conditions.length}</span>
        </div>
        {isOpen ? <ChevronDown className="w-5 h-5 text-[#3F3F3F]" /> : <ChevronRight className="w-5 h-5 text-[#3F3F3F]" />}
      </button>
      {isOpen && (
        <div className="px-5 pb-4 bg-white">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {conditions.map((condition) => (
              <div key={condition.name} className="flex items-center gap-2 text-sm text-[#3F3F3F]">
                {condition.featured && <Star className="w-3.5 h-3.5 text-[#E8C742] fill-[#E8C742]" />}
                <span>{condition.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function WhatWeTest() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("disease-risk");

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#3F3F3F]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <nav className={`${sectionClass} flex items-center justify-between py-4`} aria-label="Main navigation">
          <a href="/" className="flex items-center gap-2" data-testid="button-nav-logo-home">
            <img src={LogoMark} alt="Biography Health" className="h-8 w-8" />
            <span className="text-lg font-semibold text-[#172732]">
              Biography <span className="font-extrabold">Health</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="/what-we-test" className="text-sm font-semibold text-[#5143AD]">What We Test</a>
            <a href="/how-it-works" className="text-sm font-semibold text-[#3F3F3F] hover:text-[#5143AD] transition-colors">How It Works</a>
            <a href="/for-physicians" className="text-sm font-semibold text-[#3F3F3F] hover:text-[#5143AD] transition-colors">For Physicians</a>
            <a href="/#pricing" className="text-sm font-semibold text-[#3F3F3F] hover:text-[#5143AD] transition-colors">Pricing</a>
          </div>

          <a
            href="/#pricing"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#5143AD] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4538a0] transition-colors"
            data-testid="button-nav-get-started"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </a>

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
            <a href="/what-we-test" className="block text-base font-semibold text-[#5143AD]">What We Test</a>
            <a href="/how-it-works" className="block text-base font-semibold text-[#3F3F3F]">How It Works</a>
            <a href="/for-physicians" className="block text-base font-semibold text-[#3F3F3F]">For Physicians</a>
            <a href="/#pricing" className="block text-base font-semibold text-[#3F3F3F]">Pricing</a>
            <a href="/#pricing" className="block w-full mt-4 rounded-full bg-[#5143AD] px-5 py-3 text-sm font-semibold text-white text-center">
              Get Started
            </a>
          </div>
        )}
      </header>

      <main>
        {/* SECTION 1: Hero */}
        <section className="relative py-20 sm:py-28 overflow-hidden">
          <RadiatingGenomicsMap opacity={0.06} />
          <div className={`${sectionClass} relative z-10`}>
            <motion.div {...fadeUp} className="max-w-[720px] mx-auto text-center space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5143AD]" data-testid="text-hero-eyebrow">
                Whole Genome Sequencing
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[48px] font-extrabold leading-tight text-[#172732]" data-testid="text-hero-headline">
                What one test reveals.
              </h1>
              <p className="text-lg sm:text-xl text-[#3F3F3F] leading-relaxed max-w-[680px] mx-auto" data-testid="text-hero-subheadline">
                Most DNA tests read less than 2% of your genome. We read all of it—over 6 billion data points analyzed for disease risk, drug response, hereditary conditions, and more.
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="mt-12 grid gap-6 sm:grid-cols-3 max-w-3xl mx-auto">
              {[
                { number: "100%", label: "Genome Coverage", subtext: "Every gene. Every variant." },
                { number: "300+", label: "Conditions Analyzed", subtext: "Disease risk, carrier status, hereditary" },
                { number: "150+", label: "Medications", subtext: "Pharmacogenomic drug response" },
              ].map((stat, index) => (
                <div key={stat.label} className="bg-white rounded-xl shadow-md p-6 text-center" data-testid={`card-stat-${index + 1}`}>
                  <p className="text-4xl font-extrabold text-[#5143AD]">{stat.number}</p>
                  <p className="text-sm font-semibold text-[#172732] mt-1">{stat.label}</p>
                  <p className="text-xs text-[#3F3F3F] mt-1">{stat.subtext}</p>
                </div>
              ))}
            </motion.div>

            <motion.div {...fadeUp} className="mt-10 text-center">
              <a
                href="/#pricing"
                className="inline-flex items-center gap-2 rounded-full bg-[#5143AD] px-8 py-4 text-base font-semibold text-white hover:bg-[#4538a0] transition-colors shadow-lg"
                data-testid="button-get-started-hero"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: Featured Conditions */}
        <section className="bg-white py-20 sm:py-24">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="space-y-10">
              <div className="max-w-[680px]">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#172732]" data-testid="text-featured-headline">
                  The risks you've wondered about. Now you can know.
                </h2>
                <p className="text-lg text-[#3F3F3F] mt-4" data-testid="text-featured-subheadline">
                  These are some of the most searched genetic conditions—and they're all included in your Biography Health report.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {featuredConditions.map((condition, index) => (
                  <motion.article
                    key={condition.name}
                    {...fadeUp}
                    transition={{ ...baseTransition, delay: 0.05 * index }}
                    className="bg-[#FAFAF8] rounded-xl p-5 shadow-sm hover:shadow-md transition-all border border-[#EDEDF0]"
                    data-testid={`card-featured-condition-${index + 1}`}
                  >
                    <span
                      className="inline-block px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider text-white mb-3"
                      style={{ backgroundColor: condition.tagColor }}
                    >
                      {condition.tag}
                    </span>
                    <h3 className="text-base font-semibold text-[#172732] mb-2">{condition.name}</h3>
                    <p className="text-sm text-[#3F3F3F] leading-relaxed">{condition.description}</p>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 3: Comparison - Dramatic Full-Width Visual */}
        <section className="relative bg-[#172732] py-20 sm:py-24 overflow-hidden" data-testid="section-comparison">
          {/* Background Radiating Genomics Map */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] opacity-[0.12]">
              {[...Array(10)].map((_, ring) => (
                <div
                  key={ring}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
                  style={{
                    width: `${(ring + 1) * 80}px`,
                    height: `${(ring + 1) * 80}px`,
                    borderColor: ring % 3 === 0 ? '#5143AD' : ring % 3 === 1 ? '#5ECAAD' : '#389CF6',
                  }}
                />
              ))}
              {[...Array(20)].map((_, i) => {
                const angle = (i / 20) * Math.PI * 2;
                const radius = 120 + (i % 4) * 60;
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
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Floating Brand Ring Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <svg className="absolute top-10 left-10 w-24 h-24 opacity-[0.15]" viewBox="0 0 100 100" aria-hidden="true">
              <path d="M50 10 A40 40 0 0 1 90 50" fill="none" stroke="#5143AD" strokeWidth="6" strokeLinecap="round" />
            </svg>
            <svg className="absolute bottom-20 left-1/4 w-16 h-16 opacity-[0.12]" viewBox="0 0 100 100" aria-hidden="true">
              <path d="M50 15 A35 35 0 0 1 85 50" fill="none" stroke="#5ECAAD" strokeWidth="5" strokeLinecap="round" />
            </svg>
            <svg className="absolute top-1/3 right-16 w-20 h-20 opacity-[0.1]" viewBox="0 0 100 100" aria-hidden="true">
              <path d="M50 20 A30 30 0 0 1 80 50" fill="none" stroke="#389CF6" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <svg className="absolute bottom-16 right-1/3 w-14 h-14 opacity-[0.15]" viewBox="0 0 100 100" aria-hidden="true">
              <path d="M50 25 A25 25 0 0 1 75 50" fill="none" stroke="#5143AD" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>

          <div className={`${sectionClass} relative z-10`}>
            <motion.div {...fadeUp} className="space-y-12">
              <div className="text-center max-w-[700px] mx-auto">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Not all DNA tests see the same thing.
                </h2>
                <p className="text-lg text-white/70">
                  Most genetic tests only scratch the surface. Here's what they're missing.
                </p>
              </div>

              <div className="max-w-[900px] mx-auto space-y-6">
                {[
                  { label: "Consumer DNA Tests", sublabel: "23andMe, Ancestry", percent: 1, color: "#6B7280" },
                  { label: "Clinical Gene Panels", sublabel: "Doctor-ordered tests", percent: 2, color: "#9CA3AF" },
                  { label: "Biography Health", sublabel: "Whole Genome Sequencing", percent: 100, highlight: true },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        {item.highlight ? (
                          <span className="w-6 h-6 rounded-full bg-[#5ECAAD] flex items-center justify-center">
                            <Check className="w-4 h-4 text-[#172732]" />
                          </span>
                        ) : (
                          <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                            <X className="w-3.5 h-3.5 text-red-400/70" />
                          </span>
                        )}
                        <span className={item.highlight ? "text-white font-semibold" : "text-white/60"}>
                          {item.label}
                        </span>
                        <span className="text-white/40 text-xs hidden sm:inline">
                          ({item.sublabel})
                        </span>
                      </div>
                      <span className={`font-bold ${item.highlight ? "text-[#5ECAAD] text-xl" : "text-white/60"}`}>
                        {item.percent === 1 ? "<1%" : item.percent === 2 ? "1-2%" : "100%"}
                      </span>
                    </div>
                    <div className="relative h-14 sm:h-16 bg-white/10 rounded-xl overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: index * 0.2 + 0.3, ease: "easeOut" }}
                        className={`absolute inset-y-0 left-0 rounded-xl ${
                          item.highlight 
                            ? "bg-gradient-to-r from-[#5ECAAD] via-[#389CF6] to-[#5143AD] shadow-[0_0_30px_rgba(94,202,173,0.6)]" 
                            : ""
                        }`}
                        style={!item.highlight ? { backgroundColor: item.color } : undefined}
                      >
                        {/* DNA Helix Pattern for Biography Health bar */}
                        {item.highlight && (
                          <svg className="absolute inset-0 w-full h-full opacity-25" preserveAspectRatio="none" aria-hidden="true">
                            <defs>
                              <pattern id="dnaPattern" x="0" y="0" width="40" height="16" patternUnits="userSpaceOnUse">
                                <path d="M0 8 Q10 2 20 8 T40 8" fill="none" stroke="white" strokeWidth="1.5" />
                                <path d="M0 8 Q10 14 20 8 T40 8" fill="none" stroke="white" strokeWidth="1.5" />
                                <circle cx="10" cy="5" r="1.5" fill="white" />
                                <circle cx="30" cy="11" r="1.5" fill="white" />
                              </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#dnaPattern)" />
                          </svg>
                        )}
                      </motion.div>
                      {/* Shimmer effect for Biography Health */}
                      {item.highlight && (
                        <motion.div
                          initial={{ x: "-100%" }}
                          whileInView={{ x: "200%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 2, delay: 1.8, ease: "easeInOut" }}
                          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="grid gap-6 md:grid-cols-3 max-w-[900px] mx-auto pt-8">
                {[
                  { title: "Consumer DNA Tests", text: "Entertainment genetics. Good for ancestry curiosity, not health decisions.", negative: true },
                  { title: "Clinical Panels", text: "Looks at specific genes your doctor ordered. Misses everything else.", negative: true },
                  { title: "Biography Health", text: "Every gene. Every variant. Nothing left to chance.", highlight: true },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.8 }}
                    className={`text-center p-6 rounded-xl ${
                      item.highlight 
                        ? "bg-gradient-to-br from-[#5ECAAD]/20 to-[#389CF6]/10 border border-[#5ECAAD]/40" 
                        : "bg-white/5"
                    }`}
                  >
                    <span className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3 ${
                      item.highlight 
                        ? "bg-[#5ECAAD]" 
                        : "bg-white/10"
                    }`}>
                      {item.highlight ? (
                        <Check className="w-5 h-5 text-[#172732]" />
                      ) : (
                        <X className="w-5 h-5 text-red-400/70" />
                      )}
                    </span>
                    <h3 className={`font-semibold mb-2 ${item.highlight ? "text-[#5ECAAD]" : "text-white/60"}`}>
                      {item.title}
                    </h3>
                    <p className={`text-sm ${item.highlight ? "text-white/90" : "text-white/50"}`}>
                      {item.text}
                    </p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 1.2 }}
                className="text-center pt-4"
              >
                <p className="text-white/50 text-sm max-w-xl mx-auto">
                  That tiny bar is what most DNA tests analyze. The rest? Unknown. Untested.
                  Potentially life-changing information—left on the table.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 4: Full Category Breakdown */}
        <section className="py-20 sm:py-24">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="mb-12 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#172732]">
                Everything we analyze.
              </h2>
              <p className="text-lg text-[#3F3F3F] mt-4 max-w-2xl mx-auto">
                Organized by category, here's the complete scope of what your Biography Health report covers.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-[240px_1fr] gap-8">
              {/* Sticky Sidebar */}
              <aside className="hidden lg:block">
                <nav className="sticky top-24 space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat.id);
                        scrollToId(cat.id);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        activeCategory === cat.id 
                          ? "bg-[#5143AD] text-white" 
                          : "bg-white text-[#3F3F3F] hover:bg-[#EDEDF0]"
                      }`}
                    >
                      <cat.Icon className="w-5 h-5" />
                      {cat.label}
                    </button>
                  ))}
                </nav>
              </aside>

              {/* Mobile Category Tabs */}
              <div className="lg:hidden overflow-x-auto pb-4 -mx-4 px-4">
                <div className="flex gap-2 min-w-max">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat.id);
                        scrollToId(cat.id);
                      }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                        activeCategory === cat.id 
                          ? "bg-[#5143AD] text-white" 
                          : "bg-white text-[#3F3F3F] border border-[#EDEDF0]"
                      }`}
                    >
                      <cat.Icon className="w-4 h-4" />
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Content */}
              <div className="space-y-16">
                {/* Disease Risk */}
                <CategorySection
                  id="disease-risk"
                  Icon={Heart}
                  color="#5ECAAD"
                  title="Disease Risk"
                  description="Polygenic risk scores analyze hundreds to thousands of genetic variants to estimate your predisposition to complex diseases. These aren't diagnoses—they're insights that help you and your doctor prioritize prevention."
                >
                  <div className="space-y-4">
                    <ConditionGroup
                      title="Cancer Risk"
                      defaultOpen={true}
                      conditions={[
                        { name: "Breast Cancer", featured: true },
                        { name: "Prostate Cancer", featured: true },
                        { name: "Colorectal Cancer", featured: true },
                        { name: "Lung Cancer" },
                        { name: "Ovarian Cancer" },
                        { name: "Melanoma" },
                        { name: "Pancreatic Cancer" },
                        { name: "Bladder Cancer" },
                        { name: "Thyroid Cancer" },
                        { name: "Kidney Cancer" },
                        { name: "Endometrial Cancer" },
                        { name: "Gastric Cancer" },
                      ]}
                    />
                    <ConditionGroup
                      title="Cardiovascular"
                      conditions={[
                        { name: "Coronary Artery Disease", featured: true },
                        { name: "Atrial Fibrillation", featured: true },
                        { name: "Heart Failure" },
                        { name: "Stroke" },
                        { name: "Peripheral Artery Disease" },
                        { name: "Aortic Aneurysm" },
                        { name: "Venous Thromboembolism" },
                      ]}
                    />
                    <ConditionGroup
                      title="Neurological"
                      conditions={[
                        { name: "Alzheimer's Disease", featured: true },
                        { name: "Parkinson's Disease" },
                        { name: "Multiple Sclerosis" },
                        { name: "Migraine" },
                        { name: "Epilepsy" },
                      ]}
                    />
                    <ConditionGroup
                      title="Metabolic"
                      conditions={[
                        { name: "Type 2 Diabetes", featured: true },
                        { name: "Obesity Risk" },
                        { name: "Non-Alcoholic Fatty Liver Disease" },
                        { name: "Gout" },
                      ]}
                    />
                    <ConditionGroup
                      title="Autoimmune"
                      conditions={[
                        { name: "Rheumatoid Arthritis" },
                        { name: "Lupus (SLE)" },
                        { name: "Celiac Disease" },
                        { name: "Inflammatory Bowel Disease" },
                        { name: "Psoriasis" },
                      ]}
                    />
                    <ConditionGroup
                      title="Other"
                      conditions={[
                        { name: "Chronic Kidney Disease" },
                        { name: "Osteoporosis" },
                        { name: "Age-Related Macular Degeneration" },
                        { name: "Glaucoma" },
                      ]}
                    />
                  </div>
                </CategorySection>

                {/* Drug Response */}
                <CategorySection
                  id="drug-response"
                  Icon={Pill}
                  color="#5143AD"
                  title="Drug Response"
                  description="Your genes affect how you metabolize medications—meaning standard doses might be too much, too little, or simply ineffective for your body. We analyze your response to 150+ medications across major drug classes."
                >
                  <div className="bg-[#5143AD]/5 rounded-xl p-5 mb-6">
                    <p className="text-sm text-[#172732] font-medium">Key genes analyzed:</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {["CYP2D6", "CYP2C19", "CYP2C9", "CYP3A4", "CYP1A2", "VKORC1", "SLCO1B1", "DPYD", "TPMT", "UGT1A1", "HLA-B"].map((gene, i) => (
                        <span key={gene} className={`px-3 py-1 rounded-full text-xs font-medium ${i < 2 ? "bg-[#5143AD] text-white" : "bg-white text-[#3F3F3F]"}`}>
                          {gene} {i < 2 && <Star className="w-3 h-3 inline ml-1" />}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <ConditionGroup
                      title="Pain Management"
                      defaultOpen={true}
                      conditions={[
                        { name: "Codeine", featured: true },
                        { name: "Tramadol" },
                        { name: "Oxycodone" },
                        { name: "Hydrocodone" },
                        { name: "NSAIDs (ibuprofen response)" },
                      ]}
                    />
                    <ConditionGroup
                      title="Mental Health"
                      conditions={[
                        { name: "SSRIs (Prozac, Zoloft, Lexapro)", featured: true },
                        { name: "SNRIs (Effexor, Cymbalta)" },
                        { name: "Tricyclic antidepressants" },
                        { name: "Benzodiazepines" },
                        { name: "Antipsychotics" },
                      ]}
                    />
                    <ConditionGroup
                      title="Cardiovascular"
                      conditions={[
                        { name: "Warfarin", featured: true },
                        { name: "Clopidogrel (Plavix)", featured: true },
                        { name: "Statins", featured: true },
                        { name: "Beta blockers" },
                        { name: "ACE inhibitors" },
                      ]}
                    />
                    <ConditionGroup
                      title="Oncology"
                      conditions={[
                        { name: "5-Fluorouracil" },
                        { name: "Capecitabine" },
                        { name: "Tamoxifen" },
                        { name: "Thiopurines" },
                      ]}
                    />
                    <ConditionGroup
                      title="Anesthesia"
                      conditions={[
                        { name: "Succinylcholine sensitivity" },
                        { name: "Malignant hyperthermia risk" },
                      ]}
                    />
                  </div>
                  <div className="bg-[#E8C742]/10 rounded-xl p-5 mt-6 border-l-4 border-[#E8C742]">
                    <p className="text-sm text-[#172732]">
                      <strong>Nearly 99% of people</strong> have at least one genetic variant affecting how they respond to medications. Most will never know until a drug doesn't work—or causes serious side effects.
                    </p>
                  </div>
                </CategorySection>

                {/* Carrier Screening */}
                <CategorySection
                  id="carrier-screening"
                  Icon={Dna}
                  color="#389CF6"
                  title="Carrier Screening"
                  description="You can carry a genetic variant without ever showing symptoms—but you could pass it to your children. Carrier screening identifies recessive conditions you may carry."
                >
                  <div className="space-y-4">
                    <ConditionGroup
                      title="Most Common Carrier Conditions"
                      defaultOpen={true}
                      conditions={[
                        { name: "Cystic Fibrosis", featured: true },
                        { name: "Sickle Cell Disease", featured: true },
                        { name: "Tay-Sachs Disease", featured: true },
                        { name: "Spinal Muscular Atrophy (SMA)", featured: true },
                        { name: "Fragile X Syndrome", featured: true },
                        { name: "Beta Thalassemia" },
                        { name: "Alpha Thalassemia" },
                        { name: "Phenylketonuria (PKU)" },
                        { name: "Gaucher Disease" },
                        { name: "Canavan Disease" },
                        { name: "Familial Dysautonomia" },
                        { name: "Bloom Syndrome" },
                        { name: "Fanconi Anemia" },
                        { name: "Niemann-Pick Disease" },
                        { name: "Pompe Disease" },
                        { name: "Wilson Disease" },
                        { name: "Galactosemia" },
                      ]}
                    />
                  </div>
                  <button
                    type="button"
                    className="mt-4 text-sm font-semibold text-[#389CF6] flex items-center gap-1 hover:underline"
                  >
                    + View all 200+ carrier conditions screened
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <div className="bg-[#389CF6]/10 rounded-xl p-5 mt-6 border-l-4 border-[#389CF6]">
                    <p className="text-sm text-[#172732]">
                      <strong>80% of babies</strong> born with recessive genetic conditions have no known family history. Carrier screening is the only way to know your status before it matters.
                    </p>
                  </div>
                </CategorySection>

                {/* Hereditary Conditions */}
                <CategorySection
                  id="hereditary"
                  Icon={Users}
                  color="#5143AD"
                  title="Hereditary Conditions"
                  description="Single-gene variants that can directly cause or significantly increase risk for specific conditions. Unlike polygenic scores, these are definitive genetic findings."
                >
                  <div className="space-y-4">
                    <ConditionGroup
                      title="Hereditary Cancers"
                      defaultOpen={true}
                      conditions={[
                        { name: "BRCA1/BRCA2 (Breast/Ovarian Cancer)", featured: true },
                        { name: "Lynch Syndrome (MLH1, MSH2, MSH6, PMS2)", featured: true },
                        { name: "Li-Fraumeni Syndrome (TP53)" },
                        { name: "Familial Adenomatous Polyposis (APC)" },
                        { name: "MUTYH-Associated Polyposis" },
                        { name: "Cowden Syndrome (PTEN)" },
                        { name: "Hereditary Diffuse Gastric Cancer (CDH1)" },
                      ]}
                    />
                    <ConditionGroup
                      title="Cardiovascular"
                      conditions={[
                        { name: "Familial Hypercholesterolemia (LDLR, APOB, PCSK9)", featured: true },
                        { name: "Hypertrophic Cardiomyopathy", featured: true },
                        { name: "Dilated Cardiomyopathy" },
                        { name: "Arrhythmogenic Right Ventricular Cardiomyopathy" },
                        { name: "Long QT Syndrome" },
                        { name: "Brugada Syndrome" },
                        { name: "Marfan Syndrome" },
                        { name: "Loeys-Dietz Syndrome" },
                      ]}
                    />
                    <ConditionGroup
                      title="Neurological"
                      conditions={[
                        { name: "APOE4 (Alzheimer's Risk)", featured: true },
                        { name: "Huntington's Disease" },
                        { name: "Hereditary Neuropathies (Charcot-Marie-Tooth)" },
                      ]}
                    />
                    <ConditionGroup
                      title="Metabolic"
                      conditions={[
                        { name: "Hereditary Hemochromatosis", featured: true },
                        { name: "Wilson Disease" },
                        { name: "Alpha-1 Antitrypsin Deficiency" },
                        { name: "Fabry Disease" },
                      ]}
                    />
                    <ConditionGroup
                      title="Blood Disorders"
                      conditions={[
                        { name: "Factor V Leiden", featured: true },
                        { name: "Prothrombin G20210A" },
                        { name: "Hemophilia A & B" },
                      ]}
                    />
                    <ConditionGroup
                      title="Connective Tissue"
                      conditions={[
                        { name: "Ehlers-Danlos Syndrome" },
                        { name: "Osteogenesis Imperfecta" },
                      ]}
                    />
                  </div>
                </CategorySection>

                {/* Fitness & Performance */}
                <CategorySection
                  id="fitness"
                  Icon={Dumbbell}
                  color="#5ECAAD"
                  title="Fitness & Performance"
                  description="Genetic insights into how your body responds to exercise, recovers from training, and builds muscle."
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      "Muscle fiber composition (power vs. endurance)",
                      "VO2 max potential",
                      "Recovery speed",
                      "Injury risk (ACL, Achilles)",
                      "Caffeine metabolism & athletic performance",
                      "Lactate clearance",
                      "Muscle damage susceptibility",
                      "Aerobic capacity",
                      "Strength potential",
                      "Exercise motivation (genetic component)",
                    ].map((trait) => (
                      <div key={trait} className="flex items-center gap-2 text-sm text-[#3F3F3F] bg-white rounded-lg p-3 border border-[#EDEDF0]">
                        <div className="w-2 h-2 rounded-full bg-[#5ECAAD]" />
                        {trait}
                      </div>
                    ))}
                  </div>
                </CategorySection>

                {/* Nutrition & Metabolism */}
                <CategorySection
                  id="nutrition"
                  Icon={Apple}
                  color="#389CF6"
                  title="Nutrition & Metabolism"
                  description="How your body processes nutrients, vitamins, and dietary components—personalized to your genetics."
                >
                  <div className="space-y-4">
                    <ConditionGroup
                      title="Vitamin & Mineral Processing"
                      defaultOpen={true}
                      conditions={[
                        { name: "Vitamin D metabolism" },
                        { name: "Vitamin B12 absorption" },
                        { name: "Folate metabolism (MTHFR)", featured: true },
                        { name: "Iron absorption" },
                        { name: "Calcium metabolism" },
                        { name: "Omega-3 conversion" },
                      ]}
                    />
                    <ConditionGroup
                      title="Macronutrient Response"
                      conditions={[
                        { name: "Carbohydrate sensitivity" },
                        { name: "Fat metabolism" },
                        { name: "Protein utilization" },
                        { name: "Saturated fat response" },
                      ]}
                    />
                    <ConditionGroup
                      title="Food Sensitivities"
                      conditions={[
                        { name: "Lactose intolerance", featured: true },
                        { name: "Gluten sensitivity (HLA-DQ2/DQ8)" },
                        { name: "Caffeine metabolism", featured: true },
                        { name: "Alcohol flush reaction" },
                        { name: "Bitter taste perception" },
                      ]}
                    />
                    <ConditionGroup
                      title="Metabolic Traits"
                      conditions={[
                        { name: "Obesity risk" },
                        { name: "Weight loss response to diet types" },
                        { name: "Appetite regulation" },
                        { name: "Blood sugar response" },
                      ]}
                    />
                  </div>
                </CategorySection>

                {/* Ancestry */}
                <CategorySection
                  id="ancestry"
                  Icon={Globe}
                  color="#5143AD"
                  title="Ancestry"
                  description="A complete view of your genetic heritage—not just broad continental regions, but detailed population analysis."
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      "Continental ancestry breakdown",
                      "Regional population analysis",
                      "Ancestry composition over time",
                      "Maternal haplogroup (mitochondrial DNA)",
                      "Paternal haplogroup (Y-chromosome)",
                      "Neanderthal ancestry percentage",
                      "Migration patterns",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-[#3F3F3F] bg-white rounded-lg p-3 border border-[#EDEDF0]">
                        <div className="w-2 h-2 rounded-full bg-[#5143AD]" />
                        {item}
                      </div>
                    ))}
                  </div>
                </CategorySection>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative bg-[#172732] py-20 sm:py-28 overflow-hidden">
          <BiographyRings opacity={0.15} />
          <div className={`${sectionClass} relative z-10 text-center`}>
            <motion.div {...fadeUp} className="max-w-[600px] mx-auto space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                One test. Every answer.
              </h2>
              <p className="text-lg sm:text-xl text-[#EDEDF0]">
                Get your complete genetic blueprint and unlock insights that last a lifetime.
              </p>
              <a
                href="/#pricing"
                className="inline-flex items-center gap-2 rounded-full bg-[#5ECAAD] px-8 py-4 text-base font-semibold text-[#172732] hover:bg-[#4bb89a] transition-colors"
                data-testid="button-get-started-final"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
