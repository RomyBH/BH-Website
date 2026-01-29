import { motion } from "framer-motion";
import { ArrowRight, Menu, X, Package, TestTube, Dna, FileText, Check, Play, ThumbsUp, ThumbsDown, Heart, Shield, Activity, Pill, Users, Apple, Dumbbell, Globe } from "lucide-react";
import LogoMark from "@assets/BH-mark-only_1769449362776.png";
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

function DNAStringsBackground({ opacity = 0.05 }: { opacity?: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity }}>
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id="dnaStrings" x="0" y="0" width="60" height="30" patternUnits="userSpaceOnUse">
            <path d="M0 15 Q15 5 30 15 T60 15" fill="none" stroke="#5143AD" strokeWidth="1" />
            <path d="M0 15 Q15 25 30 15 T60 15" fill="none" stroke="#5ECAAD" strokeWidth="1" />
            <circle cx="15" cy="10" r="2" fill="#389CF6" />
            <circle cx="45" cy="20" r="2" fill="#5143AD" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dnaStrings)" />
      </svg>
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

const steps = [
  {
    num: 1,
    color: "#5143AD",
    Icon: Package,
    title: "Order your kit",
    description: "Your at-home collection kit arrives in 2-3 days. Everything you need is inside.",
    time: "2-3 days",
  },
  {
    num: 2,
    color: "#5ECAAD",
    Icon: TestTube,
    title: "Collect your sample",
    description: "Simple saliva collection takes about 5 minutes. No blood draw, no clinic visit. Ship it back in the prepaid box.",
    time: "5 minutes",
  },
  {
    num: 3,
    color: "#389CF6",
    Icon: Dna,
    title: "We analyze everything",
    description: "Your complete genome is sequenced and analyzed by our AI, then reviewed by our clinical team. We look at over 6 billion data points.",
    time: "4-6 weeks",
  },
  {
    num: 4,
    color: "#5143AD",
    Icon: FileText,
    title: "Get your Blueprint",
    description: "Your personalized DNAbled Blueprint arrives in your secure portal—with clear insights and actionable next steps for you and your doctor.",
    time: "Results delivered",
  },
];

const reports = [
  { name: "Ancestry", description: "Your complete genetic heritage", Icon: Globe, color: "#5143AD", link: "https://drive.google.com/file/d/1M0gnXJGQMhBjg8YbDzCXGJ01xbzJk34Q/view" },
  { name: "Fitness Genetics", description: "Exercise response and recovery", Icon: Dumbbell, color: "#5ECAAD", link: "https://drive.google.com/file/d/13wIYNRFZMWVPk_OqK756Uqlt-r0IyktB/view" },
  { name: "Nutrition Genetics", description: "How you process nutrients", Icon: Apple, color: "#389CF6", link: "https://drive.google.com/file/d/1ewFANBOdUKjb1A2Rn9uRYClqPJOQpWj-/view" },
  { name: "Disease Risk", description: "Polygenic risk scores", Icon: Shield, color: "#5143AD", link: "https://drive.google.com/file/d/1TnFam2YHFH_raCuGz79uZ9LZvQ30XTYr/view" },
  { name: "Cancer Risk", description: "Specialized cancer screening", Icon: Heart, color: "#FA8773", link: "https://drive.google.com/file/d/1I7K8PCx2y7U8Yi8qDPAfSBlCekwHI9f5/view" },
  { name: "Cardio Risk", description: "Heart and metabolic health", Icon: Activity, color: "#5ECAAD", link: "https://drive.google.com/file/d/1Z_xH5hn3CPbl-WWqo-Jbe-O29kiGT1Dz/view" },
  { name: "Drug Response", description: "150+ medications analyzed", Icon: Pill, color: "#389CF6", link: "https://drive.google.com/file/d/16Uafy3cp0k1DhVJmOs85RXq6X9O5uMrh/view" },
  { name: "Hereditary", description: "Single-gene variant analysis", Icon: Users, color: "#5143AD", link: "https://drive.google.com/file/d/1qLNQGUZo1lHkeWMFnTU0fW7_FGIWs4qz/view" },
];

const goodFitItems = [
  "You have a family history of serious conditions (heart disease, cancer, Alzheimer's, diabetes)",
  "You're currently healthy but want to stay that way",
  "You're tired of generic health advice that ignores your biology",
  "You want your doctor to have better information",
  "You're willing to act on what you learn",
];

const notFitItems = [
  "You only want ancestry information (try 23andMe)",
  "You want a quick fix without making changes",
  "You're not ready to adjust how you eat, move, or live",
  "You expect someone else to fix it for you",
];

export default function HowItWorks() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
            <a href="/what-we-test" className="text-sm font-semibold text-[#3F3F3F] hover:text-[#5143AD] transition-colors">What We Test</a>
            <a href="/how-it-works" className="text-sm font-semibold text-[#5143AD]">How It Works</a>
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
            <a href="/what-we-test" className="block text-base font-semibold text-[#3F3F3F]">What We Test</a>
            <a href="/how-it-works" className="block text-base font-semibold text-[#5143AD]">How It Works</a>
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
          <DNAStringsBackground opacity={0.05} />
          <div className={`${sectionClass} relative z-10`}>
            <motion.div {...fadeUp} className="max-w-[680px] mx-auto text-center space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5143AD]" data-testid="text-hero-eyebrow">
                How It Works
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-[#172732]" data-testid="text-hero-headline">
                From your DNA to your action plan.
              </h1>
              <p className="text-lg sm:text-xl text-[#3F3F3F] leading-relaxed" data-testid="text-hero-subheadline">
                Four simple steps to understand your complete genetic blueprint—and what to do about it.
              </p>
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

        {/* SECTION 2: The Four Steps */}
        <section className="py-20 sm:py-24 bg-white">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="relative">
              {/* Timeline connector line - desktop */}
              <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-[#EDEDF0]" style={{ left: "10%", right: "10%" }} />

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="relative text-center lg:text-left"
                  >
                    <div className="flex flex-col items-center lg:items-start">
                      {/* Step number circle */}
                      <div
                        className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg mb-4"
                        style={{ backgroundColor: step.color }}
                      >
                        {step.num}
                      </div>

                      {/* Icon */}
                      <step.Icon className="w-8 h-8 mb-3" style={{ color: step.color }} />

                      {/* Title */}
                      <h3 className="text-lg font-semibold text-[#172732] mb-2">{step.title}</h3>

                      {/* Description */}
                      <p className="text-sm text-[#3F3F3F] mb-3">{step.description}</p>

                      {/* Time indicator */}
                      <span
                        className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                        style={{ backgroundColor: `${step.color}15`, color: step.color }}
                      >
                        {step.time}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 3: Video Testimonial - Sarah's Story */}
        <section className="py-20 sm:py-24 bg-[#EDEDF0]">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="grid gap-10 lg:grid-cols-2 items-center">
              {/* YouTube Video Embed */}
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl">
                <iframe
                  src="https://www.youtube.com/embed/04eUcMsXO90"
                  title="Sarah's Story - Biography Health"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                  data-testid="video-sarah-story"
                />
              </div>

              {/* Text content */}
              <div className="space-y-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5ECAAD]">
                  Real Results
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#172732]">
                  How Sarah reversed bone loss before it became a problem.
                </h2>
                <div className="text-[#3F3F3F] space-y-4">
                  <p>
                    Sarah came to Biography Health in her 40s. Fit, active, and feeling healthy—but her family history told a different story. Osteoporosis ran in her family.
                  </p>
                  <p>
                    Standard healthcare would have told her to wait for symptoms.
                  </p>
                  <p className="font-semibold text-[#172732]">Her Blueprint revealed:</p>
                </div>
                <ul className="space-y-3">
                  {[
                    "She'd inherited the genetic risk for osteoporosis",
                    "Early scans showed bone loss had already started",
                    "Her genetics indicated she'd respond well to targeted supplements—not prescriptions",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#5ECAAD] flex-shrink-0 mt-0.5" />
                      <span className="text-[#3F3F3F]">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-[#5ECAAD]/10 border-l-4 border-[#5ECAAD] rounded-r-xl p-4">
                  <p className="text-[#172732] font-semibold">
                    "Sarah didn't just slow bone loss. She reversed it—because she didn't wait for a diagnosis."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 4: What You'll Receive */}
        <section className="py-20 sm:py-24 bg-white">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="space-y-12">
              <div className="text-center max-w-[680px] mx-auto">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#172732] mb-4">
                  Inside your complete DNAbled package.
                </h2>
                <p className="text-lg text-[#3F3F3F]">
                  One test. Eight specialized reports. One synthesized Blueprint.
                </p>
              </div>

              {/* Tier 1: Foundation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-[#5143AD]/10 via-[#389CF6]/10 to-[#5ECAAD]/10 rounded-2xl p-8 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#5143AD] flex items-center justify-center mx-auto mb-4">
                  <Dna className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#172732] mb-2">Whole Genome Sequencing</h3>
                <p className="text-[#3F3F3F] max-w-lg mx-auto">
                  Your complete genetic code—over 6 billion data points—sequenced and stored securely. This is the foundation everything else is built on.
                </p>
              </motion.div>

              {/* Tier 2: Eight Reports Grid */}
              <div>
                <p className="text-center text-sm font-semibold text-[#5143AD] uppercase tracking-wider mb-6">
                  Eight Specialized Reports
                </p>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {reports.map((report, index) => {
                    const CardContent = (
                      <>
                        <report.Icon className="w-6 h-6 mb-3" style={{ color: report.color }} />
                        <h4 className="font-semibold text-[#172732] mb-1">{report.name}</h4>
                        <p className="text-sm text-[#3F3F3F]">{report.description}</p>
                        {report.link && (
                          <span className="inline-block mt-2 text-xs font-semibold text-[#5143AD]">View Sample →</span>
                        )}
                      </>
                    );

                    return report.link ? (
                      <motion.a
                        key={report.name}
                        href={report.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-[#FAFAF8] rounded-xl p-5 border border-[#EDEDF0] hover:shadow-md hover:border-[#5143AD]/20 transition-all cursor-pointer block"
                        data-testid={`link-report-${report.name.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {CardContent}
                      </motion.a>
                    ) : (
                      <motion.div
                        key={report.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-[#FAFAF8] rounded-xl p-5 border border-[#EDEDF0] hover:shadow-md hover:border-[#5143AD]/20 transition-all"
                      >
                        {CardContent}
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Tier 3: DNAbled Blueprint */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-[#172732] rounded-2xl p-8 sm:p-10 text-center relative overflow-hidden"
              >
                <BiographyRings opacity={0.1} />
                <div className="relative z-10">
                  <div className="w-20 h-20 rounded-2xl bg-[#5ECAAD] flex items-center justify-center mx-auto mb-6">
                    <FileText className="w-10 h-10 text-[#172732]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Your DNAbled Blueprint</h3>
                  <p className="text-white/80 max-w-xl mx-auto mb-6">
                    The final synthesis that brings it all together. Your genetics combined with your health history, family history, and lab work—translated into prioritized recommendations and actionable next steps for you and your doctor.
                  </p>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 text-[#5ECAAD] font-semibold hover:underline"
                  >
                    View Sample Blueprint
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>

              {/* Bonus: Health Context */}
              <div className="text-center">
                <p className="text-sm text-[#3F3F3F] mb-4">Your genetic insights are combined with:</p>
                <div className="flex flex-wrap justify-center gap-4">
                  {[
                    "Your current health status & medications",
                    "Your family health history",
                    "Your recent lab work",
                  ].map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#EDEDF0] rounded-full text-sm text-[#3F3F3F]"
                    >
                      <Check className="w-4 h-4 text-[#5ECAAD]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 5: Is This Right For You? */}
        <section className="py-20 sm:py-24 bg-[#EDEDF0]">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="space-y-10">
              <div className="text-center max-w-[600px] mx-auto">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#172732] mb-4">
                  Is Biography Health right for you?
                </h2>
                <p className="text-lg text-[#3F3F3F]">
                  This isn't for everyone. Here's how to know if it's for you.
                </p>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                {/* Good fit card */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 border-l-4 border-[#5ECAAD] shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-[#5ECAAD] flex items-center justify-center">
                      <ThumbsUp className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-[#172732]">You're a good fit if...</h3>
                  </div>
                  <ul className="space-y-4">
                    {goodFitItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#5ECAAD] flex-shrink-0 mt-0.5" />
                        <span className="text-[#3F3F3F]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Not fit card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 border-l-4 border-[#9CA3AF] shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-[#9CA3AF] flex items-center justify-center">
                      <ThumbsDown className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-[#172732]">This isn't for you if...</h3>
                  </div>
                  <ul className="space-y-4">
                    {notFitItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <X className="w-5 h-5 text-[#9CA3AF] flex-shrink-0 mt-0.5" />
                        <span className="text-[#3F3F3F]/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 6: Trust Badges */}
        <section className="py-12 bg-white">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="text-center space-y-4">
              <h3 className="text-xl font-semibold text-[#172732]">Serious science. Simple experience.</h3>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#3F3F3F]">
                {["CLIA-certified lab", "CAP-accredited", "HIPAA compliant", "Clinically reviewed", "Your data stays yours"].map((badge) => (
                  <span key={badge} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#5ECAAD]" />
                    {badge}
                  </span>
                ))}
              </div>
              <p className="text-sm text-[#3F3F3F]/70">
                Pioneered by Dr. William Stanford in 2018 at Beverly Hills Institute for Precision Medicine
              </p>
            </motion.div>
          </div>
        </section>

        {/* SECTION 7: Pricing Reminder */}
        <section className="py-16 bg-[#172732]">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="text-center space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                One test. One price. A lifetime of insights.
              </h2>
              <p className="text-5xl font-extrabold text-white">$1,250</p>
              <p className="text-white/70">
                Founding member pricing · One-time payment · Includes all reports + ongoing updates
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="/#pricing"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5ECAAD] px-8 py-4 text-base font-semibold text-[#172732] hover:bg-[#4bb89a] transition-colors"
                  data-testid="button-get-started-pricing"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/#pricing"
                  className="text-white underline hover:text-white/80 transition-colors"
                >
                  View full pricing details →
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 8: Final CTA */}
        <section className="py-20 sm:py-24 bg-[#FAFAF8]">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="text-center max-w-[600px] mx-auto space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#172732]">
                Ready to see what your DNA reveals?
              </h2>
              <p className="text-lg text-[#3F3F3F]">
                Join thousands who've taken control of their health with complete genetic insights.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="/#pricing"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5143AD] px-8 py-4 text-base font-semibold text-white hover:bg-[#4538a0] transition-colors shadow-lg"
                  data-testid="button-get-started-final"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="mailto:contact@biographyhealth.com"
                  className="text-[#5143AD] font-semibold hover:underline"
                >
                  Have questions? Contact us →
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
