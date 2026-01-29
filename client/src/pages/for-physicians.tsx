import { motion } from "framer-motion";
import { ArrowRight, Menu, X, MessageCircle, Package, FileText, Stethoscope, Brain, Clock, TrendingUp, Headphones, ChevronDown, Play, Check, Mail } from "lucide-react";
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

const workflowSteps = [
  {
    num: 1,
    color: "#5143AD",
    Icon: MessageCircle,
    title: "You Recommend",
    description: "Identify patients who would benefit from comprehensive genetic insights—family history, prevention-focused, or managing complex conditions.",
  },
  {
    num: 2,
    color: "#5ECAAD",
    Icon: Package,
    title: "We Handle the Rest",
    description: "Patient orders through Biography Health. We ship the kit, process the sample, and generate the reports. Zero admin work for your team.",
  },
  {
    num: 3,
    color: "#389CF6",
    Icon: FileText,
    title: "You Get Actionable Insights",
    description: "Receive a synthesized Blueprint with prioritized recommendations—pharmacogenomics, disease risk, screening suggestions—written for clinical action.",
  },
  {
    num: 4,
    color: "#5143AD",
    Icon: Stethoscope,
    title: "You Guide the Plan",
    description: "Use the insights to personalize care plans, adjust medications, and recommend targeted screenings. You stay the quarterback.",
  },
];

const features = [
  {
    Icon: Brain,
    color: "#5ECAAD",
    title: "Clinical Decision Support",
    description: "Actionable insights, not raw data. Every Blueprint includes prioritized recommendations, PGx guidance, and screening suggestions—ready for clinical use.",
  },
  {
    Icon: Clock,
    color: "#5143AD",
    title: "Zero Workflow Burden",
    description: "We handle patient ordering, sample collection, lab processing, and report generation. Your team doesn't lift a finger.",
  },
  {
    Icon: TrendingUp,
    color: "#389CF6",
    title: "Revenue Opportunity",
    description: "Offer a premium service that deepens patient relationships and creates a new revenue stream. Patients pay Biography Health directly—no billing complexity for you.",
  },
  {
    Icon: Headphones,
    color: "#5ECAAD",
    title: "Ongoing Education & Support",
    description: "Access to our clinical team for questions, case consultations, and continuing education on genomic medicine.",
  },
];

const faqs = [
  {
    question: "How much time does this add to my workflow?",
    answer: "Almost none. Patients order directly through Biography Health. We handle collection, processing, and reporting. You receive the finished Blueprint in your portal—typically a 10-15 minute review before your patient conversation.",
  },
  {
    question: "Is this clinically valid or wellness fluff?",
    answer: "This is real genomic medicine. Whole genome sequencing from CLIA-certified, CAP-accredited labs. Reports are reviewed by our clinical team. We're not 23andMe—we're a tool for practicing physicians.",
  },
  {
    question: "What's my liability for genetic counseling?",
    answer: "You're not providing genetic counseling—you're using genetic data to inform clinical decisions, which you already do with family history and lab work. We provide resources to help you communicate findings to patients.",
  },
  {
    question: "Do I need specialized training?",
    answer: "No certification required. We provide onboarding, clinical guides, and ongoing support. Most physicians find the Blueprint intuitive—it's designed to be actionable, not academic.",
  },
  {
    question: "How do patients pay?",
    answer: "Patients pay Biography Health directly. There's no billing, coding, or insurance complexity for your practice. You can offer it as a premium service without the admin headache.",
  },
  {
    question: "Can I see a sample report?",
    answer: "Yes—schedule a demo and we'll walk you through a sample Blueprint and answer your specific questions.",
  },
];

const specialties = [
  "Primary Care",
  "Internal Medicine",
  "Family Medicine",
  "Cardiology",
  "Oncology",
  "Integrative/Functional",
  "Concierge/DPC",
  "Other",
];

const practiceTypes = [
  "Solo Practice",
  "Group Practice",
  "Hospital-Affiliated",
  "Concierge/DPC",
  "Academic",
  "Other",
];

const patientVolumes = ["<100", "100-300", "300-500", "500+"];

const interests = [
  "Pharmacogenomics",
  "Disease risk prevention",
  "New revenue stream",
  "Patient retention",
  "Offering cutting-edge care",
  "Other",
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-[#EDEDF0]">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex items-center justify-between text-left"
        data-testid={`button-faq-${question.slice(0, 20).toLowerCase().replace(/\s+/g, "-")}`}
      >
        <span className="text-lg font-semibold text-[#172732] pr-4">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-[#5143AD] flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <div className="pb-5 pr-8">
          <p className="text-[#3F3F3F]">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function ForPhysicians() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    practiceName: "",
    specialty: "",
    practiceType: "",
    patientVolume: "",
    interests: [] as string[],
    additionalInfo: "",
  });

  const handleInterestChange = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your interest! We'll reach out within 1 business day.");
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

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
            <a href="/how-it-works" className="text-sm font-semibold text-[#3F3F3F] hover:text-[#5143AD] transition-colors">How It Works</a>
            <a href="/for-physicians" className="text-sm font-semibold text-[#5143AD]">For Physicians</a>
            <a href="/#pricing" className="text-sm font-semibold text-[#3F3F3F] hover:text-[#5143AD] transition-colors">Pricing</a>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("schedule-demo")}
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#5143AD] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4538a0] transition-colors"
            data-testid="button-nav-schedule-demo"
          >
            Schedule a Demo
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
            <a href="/what-we-test" className="block text-base font-semibold text-[#3F3F3F]">What We Test</a>
            <a href="/how-it-works" className="block text-base font-semibold text-[#3F3F3F]">How It Works</a>
            <a href="/for-physicians" className="block text-base font-semibold text-[#5143AD]">For Physicians</a>
            <a href="/#pricing" className="block text-base font-semibold text-[#3F3F3F]">Pricing</a>
            <button
              type="button"
              onClick={() => {
                scrollToSection("schedule-demo");
                setMobileMenuOpen(false);
              }}
              className="block w-full mt-4 rounded-full bg-[#5143AD] px-5 py-3 text-sm font-semibold text-white text-center"
            >
              Schedule a Demo
            </button>
          </div>
        )}
      </header>

      <main>
        {/* SECTION 1: Hero */}
        <section className="relative py-20 sm:py-28 overflow-hidden">
          <BiographyRings opacity={0.08} />
          <div className={sectionClass}>
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <motion.div {...fadeUp} className="space-y-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5143AD]" data-testid="text-hero-eyebrow">
                  For Physicians
                </p>
                <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-[#172732]" data-testid="text-hero-headline">
                  Give your patients the complete picture. Without the complexity.
                </h1>
                <p className="text-lg sm:text-xl text-[#3F3F3F] leading-relaxed max-w-[520px]" data-testid="text-hero-subheadline">
                  Biography Health handles the sequencing, analysis, and reporting. You stay in the driver's seat—with actionable insights that help you practice truly preventive medicine.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection("schedule-demo")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#5143AD] px-8 py-4 text-base font-semibold text-white hover:bg-[#4538a0] transition-colors shadow-lg"
                    data-testid="button-schedule-demo-hero"
                  >
                    Schedule a Demo
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("video-section")}
                    className="inline-flex items-center gap-2 text-[#5ECAAD] font-semibold hover:underline"
                    data-testid="button-watch-video-hero"
                  >
                    Watch How It Works →
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#5143AD]/10 via-[#389CF6]/10 to-[#5ECAAD]/10 overflow-hidden shadow-xl">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-24 h-24 rounded-full bg-[#5143AD]/20 flex items-center justify-center mx-auto mb-4">
                        <Stethoscope className="w-12 h-12 text-[#5143AD]" />
                      </div>
                      <p className="text-[#172732] font-semibold">Physician-Patient Collaboration</p>
                      <p className="text-sm text-[#3F3F3F] mt-2">Empowering better care through complete genetic insights</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 2: The Problem You're Solving */}
        <section className="py-20 sm:py-24 bg-[#EDEDF0]">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="max-w-[700px] mx-auto text-center space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172732]">
                The science of medicine is outpacing the practice of medicine.
              </h2>
              <p className="text-lg text-[#3F3F3F] leading-relaxed">
                Genomic medicine is no longer experimental—it's standard of care for prevention. But most practices don't have the infrastructure, expertise, or time to offer it.
              </p>
              <p className="text-lg text-[#3F3F3F] leading-relaxed">
                Biography Health closes that gap. We give you the tools to offer whole genome sequencing without adding complexity to your workflow.
              </p>
              <div className="flex flex-wrap justify-center gap-8 pt-6">
                {[
                  { value: "100%", label: "Genome coverage" },
                  { value: "300+", label: "Conditions analyzed" },
                  { value: "150+", label: "Medications in PGx panel" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-3xl font-extrabold text-[#5143AD]">{stat.value}</p>
                    <p className="text-sm text-[#3F3F3F]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 3: How It Works for Your Practice */}
        <section className="py-20 sm:py-24 bg-white">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#172732] mb-4">
                Simple integration. Powerful results.
              </h2>
              <p className="text-lg text-[#3F3F3F]">
                Here's how Biography Health fits into your practice:
              </p>
            </motion.div>

            <div className="relative">
              <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-[#EDEDF0]" style={{ left: "10%", right: "10%" }} />

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {workflowSteps.map((step, index) => (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="relative text-center"
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg mb-4"
                        style={{ backgroundColor: step.color }}
                      >
                        {step.num}
                      </div>
                      <step.Icon className="w-8 h-8 mb-3" style={{ color: step.color }} />
                      <h3 className="text-lg font-semibold text-[#172732] mb-2">{step.title}</h3>
                      <p className="text-sm text-[#3F3F3F]">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Video — See It In Action */}
        <section id="video-section" className="py-20 sm:py-24 bg-[#FAFAF8]">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="max-w-[800px] mx-auto text-center space-y-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5ECAAD]">
                See It In Action
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172732]">
                Watch how Biography Health works with physician partners.
              </h2>

              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl bg-[#172732]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    type="button"
                    className="w-20 h-20 rounded-full bg-[#5ECAAD] flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                    data-testid="button-play-physician-video"
                  >
                    <Play className="w-8 h-8 text-white ml-1" fill="white" />
                  </button>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#172732] to-transparent opacity-40" />
              </div>

              <blockquote className="text-lg italic text-[#3F3F3F]">
                "Biography Health handles the complexity so I can focus on what I do best—taking care of my patients."
              </blockquote>
            </motion.div>
          </div>
        </section>

        {/* SECTION 5: What Physicians Get */}
        <section className="py-20 sm:py-24 bg-white">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#172732]">
                What you get as a partner.
              </h2>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#FAFAF8] rounded-xl p-6 border border-[#EDEDF0] hover:shadow-lg transition-shadow"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${feature.color}15` }}
                  >
                    <feature.Icon className="w-6 h-6" style={{ color: feature.color }} />
                  </div>
                  <h3 className="text-lg font-semibold text-[#172732] mb-2">{feature.title}</h3>
                  <p className="text-sm text-[#3F3F3F]">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: Physician Testimonial */}
        <section className="py-20 sm:py-24 bg-[#EDEDF0]">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="max-w-[800px] mx-auto text-center space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5143AD]">
                From Our Physician Partners
              </p>
              <blockquote className="text-xl sm:text-2xl italic text-[#3F3F3F] leading-relaxed">
                "Biography Health has transformed how I practice preventive medicine. I can offer my patients something no one else in my area can—and the insights have changed outcomes. The pharmacogenomics alone has been invaluable."
              </blockquote>
              <div className="pt-4">
                <p className="font-semibold text-[#172732]">— Dr. Philip Bretsky, MD</p>
                <p className="text-sm text-[#3F3F3F]">Board-certified Internist, Santa Monica, CA</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 7: FAQ */}
        <section className="py-20 sm:py-24 bg-white">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="max-w-[800px] mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#172732] text-center mb-12">
                Questions physicians ask us.
              </h2>
              <div className="border-t border-[#EDEDF0]">
                {faqs.map((faq) => (
                  <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 8: Schedule a Demo - Calendly */}
        <section id="schedule-demo" className="py-20 sm:py-24 bg-[#FAFAF8]">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="grid gap-12 lg:grid-cols-2 items-start">
              <div className="space-y-6">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#172732]">
                  See if Biography Health is right for your practice.
                </h2>
                <div className="text-[#3F3F3F] space-y-4">
                  <p>Schedule a 20-minute call with our physician partnerships team. We'll walk you through:</p>
                  <ul className="space-y-2">
                    {[
                      "How the platform works",
                      "Sample patient reports",
                      "Integration with your workflow",
                      "Revenue and pricing model",
                      "Answers to your specific questions",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#5ECAAD] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-[#3F3F3F]/70 pt-4">
                    No pressure. No obligation. Just a conversation to see if it's a fit.
                  </p>
                </div>
              </div>

              {/* Calendly Embed */}
              <div className="bg-white rounded-2xl shadow-lg border border-[#EDEDF0] overflow-hidden">
                <iframe
                  src="https://calendly.com/biographyhealth/physician-demo"
                  title="Schedule a Demo with Biography Health"
                  className="w-full min-h-[630px]"
                  data-testid="calendly-embed"
                />
              </div>
            </motion.div>

            <p className="text-center text-sm text-[#3F3F3F] mt-8">
              Prefer email? Reach us at{" "}
              <a href="mailto:physicians@biographyhealth.com" className="text-[#5143AD] hover:underline">
                physicians@biographyhealth.com
              </a>
            </p>
          </div>
        </section>

        {/* SECTION 9: Alternative Intake Form */}
        <section className="py-20 sm:py-24 bg-white">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="max-w-[700px] mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#172732] mb-4">
                  Or tell us about your practice
                </h2>
                <p className="text-[#3F3F3F]">
                  Can't find a time that works? Fill out this form and we'll reach out within 1 business day.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg border border-[#EDEDF0] space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-[#172732] mb-1">First Name *</label>
                    <input
                      type="text"
                      id="firstName"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-[#EDEDF0] focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all"
                      data-testid="input-first-name"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-[#172732] mb-1">Last Name *</label>
                    <input
                      type="text"
                      id="lastName"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-[#EDEDF0] focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all"
                      data-testid="input-last-name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#172732] mb-1">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-[#EDEDF0] focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all"
                    data-testid="input-email"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-[#172732] mb-1">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-[#EDEDF0] focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all"
                    data-testid="input-phone"
                  />
                </div>

                <div>
                  <label htmlFor="practiceName" className="block text-sm font-semibold text-[#172732] mb-1">Practice Name *</label>
                  <input
                    type="text"
                    id="practiceName"
                    required
                    value={formData.practiceName}
                    onChange={(e) => setFormData({ ...formData, practiceName: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-[#EDEDF0] focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all"
                    data-testid="input-practice-name"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="specialty" className="block text-sm font-semibold text-[#172732] mb-1">Your Specialty</label>
                    <select
                      id="specialty"
                      value={formData.specialty}
                      onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-[#EDEDF0] focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all bg-white"
                      data-testid="select-specialty"
                    >
                      <option value="">Select...</option>
                      {specialties.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="practiceType" className="block text-sm font-semibold text-[#172732] mb-1">Practice Type</label>
                    <select
                      id="practiceType"
                      value={formData.practiceType}
                      onChange={(e) => setFormData({ ...formData, practiceType: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-[#EDEDF0] focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all bg-white"
                      data-testid="select-practice-type"
                    >
                      <option value="">Select...</option>
                      {practiceTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="patientVolume" className="block text-sm font-semibold text-[#172732] mb-1">Patients per month?</label>
                  <select
                    id="patientVolume"
                    value={formData.patientVolume}
                    onChange={(e) => setFormData({ ...formData, patientVolume: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-[#EDEDF0] focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all bg-white"
                    data-testid="select-patient-volume"
                  >
                    <option value="">Select...</option>
                    {patientVolumes.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#172732] mb-2">What interests you most?</label>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {interests.map((interest) => (
                      <label key={interest} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.interests.includes(interest)}
                          onChange={() => handleInterestChange(interest)}
                          className="w-4 h-4 rounded border-[#EDEDF0] text-[#5143AD] focus:ring-[#5143AD]"
                          data-testid={`checkbox-interest-${interest.toLowerCase().replace(/\s+/g, "-")}`}
                        />
                        <span className="text-sm text-[#3F3F3F]">{interest}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="additionalInfo" className="block text-sm font-semibold text-[#172732] mb-1">Anything else?</label>
                  <textarea
                    id="additionalInfo"
                    rows={3}
                    value={formData.additionalInfo}
                    onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-[#EDEDF0] focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all resize-none"
                    data-testid="textarea-additional-info"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#5143AD] px-8 py-4 text-base font-semibold text-white hover:bg-[#4538a0] transition-colors shadow-lg"
                  data-testid="button-submit-demo-request"
                >
                  Request a Demo
                  <ArrowRight className="h-4 w-4" />
                </button>

                <p className="text-center text-sm text-[#3F3F3F]/70">
                  We'll reach out within 1 business day to schedule a conversation.
                </p>
              </form>
            </motion.div>
          </div>
        </section>

        {/* SECTION 10: Provider Directory Teaser */}
        <section className="py-8 bg-[#172732]">
          <div className={sectionClass}>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <p className="text-white/90 text-sm">
                <span className="font-semibold">Coming soon:</span> The Biography Health Provider Directory — connecting patients with physicians who offer comprehensive genomic care.
              </p>
              <button
                type="button"
                className="text-[#5ECAAD] text-sm font-semibold hover:underline whitespace-nowrap"
              >
                Apply for early access →
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 11: Final CTA */}
        <section className="py-20 sm:py-24 bg-[#5ECAAD]/10">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="text-center max-w-[600px] mx-auto space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#172732]">
                Ready to offer your patients something more?
              </h2>
              <p className="text-lg text-[#3F3F3F]">
                Join the physicians who are practicing truly preventive medicine.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection("schedule-demo")}
                className="inline-flex items-center gap-2 rounded-full bg-[#5143AD] px-8 py-4 text-base font-semibold text-white hover:bg-[#4538a0] transition-colors shadow-lg"
                data-testid="button-schedule-demo-final"
              >
                Schedule a Demo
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
