import { motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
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

const sectionClass = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";

const leadershipTeam = [
  {
    name: "Bill Turpin",
    title: "CEO & Co-Founder",
    initials: "BT",
    bio: "Bill has spent 30 years at the forefront of technology—from personal computing to the internet to cloud platforms. He was a founding CEO of four startups, including one that invented the JavaScript programming language, and held senior roles at Netscape, Borland, and Texas Instruments. He's advised venture funds like Kleiner Perkins and Redpoint, and was featured in Ben Horowitz's book 'The Hard Thing About Hard Things.' After decades in Silicon Valley, Bill saw healthcare as the next frontier for transformation. He partnered with Dr. Stanford to build Biography Health—bringing the same approach that revolutionized computing to the way we understand and act on our health.",
  },
  {
    name: "Dr. William Stanford, MD, PhD, FACP",
    title: "Chief Medical Officer & Co-Founder",
    initials: "WS",
    bio: "Dr. Stanford's path to precision medicine was unconventional. He started as an aerospace engineer at Texas Instruments before pivoting to medicine, completing the MD/PhD physician-scientist program at UCLA. He spent 15 years practicing hospital medicine at Cedars-Sinai, serving as attending physician for over 100,000 patients, and was elected by his peers as Clinical Chief of General Internal Medicine. In 2018, he completed certification in genetics and genomics through Stanford University and founded the Beverly Hills Institute for Precision Medicine. His clinical experience showed him that the tools existed to prevent disease—they just weren't reaching patients. Biography Health is his answer to that problem.",
  },
  {
    name: "Lucy Janoyan, MHA, NHA",
    title: "Chief Operating Officer",
    initials: "LJ",
    bio: "Lucy brings over 20 years of healthcare operations experience to Biography Health. She previously served as Chief Operating Officer at CHE Behavioral Health Services, one of the largest behavioral health providers in the country, where she led clinical operations, product development, and strategic growth across all 50 states. Before CHE, she held senior leadership roles at Kaiser Permanente, Sava Senior Care, and Longwood Management Services. She holds a Master's in Health Administration from USC and is a licensed Nursing Home Administrator. At Biography Health, she ensures that our clinical operations deliver on our promise of accessible, high-quality precision medicine.",
  },
  {
    name: "Yelena Bykhovskaya, PhD",
    title: "Chief Scientific Officer",
    initials: "YB",
    bio: "Dr. Bykhovskaya is a geneticist with deep expertise in genomic research and variant analysis. She spent her career at Cedars-Sinai Medical Center, where she served as Principal Scientist in the Cornea Genetic Eye Institute and the Regenerative Medicine Institute. Her research has focused on the genetic underpinnings of disease, including genome-wide association studies and RNA sequencing. She's published extensively in peer-reviewed journals and brings rigorous scientific standards to everything Biography Health delivers. If your report says something, it's because the science supports it.",
  },
];

const medicalAdvisors = [
  {
    name: "Dr. Philip Bretsky, MD, PhD, MPH, FACP",
    title: "Medical Advisor",
    initials: "PB",
    bio: "Dr. Bretsky is a board-certified internist in Santa Monica with a PhD in Epidemiology from USC and an MPH from Yale. His research spans Alzheimer's disease, cardiovascular risk factors, and cancer epidemiology. He's received the Irving Lasker Award for research from USC Keck School of Medicine and the Scholar-In-Training Award from the American Association of Cancer Research.",
  },
  {
    name: "Dr. Kat Schmolly, MD",
    title: "Medical Advisor",
    initials: "KS",
    bio: "Dr. Schmolly is an internal medicine physician at Dartmouth Health and a US Air Force veteran who served as a flight medic. She earned her medical degree from UCLA's David Geffen School of Medicine on a Leaders of Tomorrow scholarship. She's the founder of zebraMD, an AI platform for diagnosing rare and genetic diseases, and has received an NSF Small Business Innovation Research Grant for her work.",
  },
];

export default function About() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#3F3F3F]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#EDEDF0]">
        <nav className={`${sectionClass} flex items-center justify-between h-16 md:h-20`}>
          <a href="/" className="flex items-center gap-2">
            <img src={LogoMark} alt="Biography Health" className="h-8 w-8" />
            <span className="text-lg font-semibold text-[#172732]">Biography <span className="font-extrabold">Health</span></span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="/what-we-test" className="text-sm font-medium text-[#3F3F3F] hover:text-[#5143AD] transition-colors">What We Test</a>
            <a href="/how-it-works" className="text-sm font-medium text-[#3F3F3F] hover:text-[#5143AD] transition-colors">How It Works</a>
            <a href="/for-physicians" className="text-sm font-medium text-[#3F3F3F] hover:text-[#5143AD] transition-colors">For Physicians</a>
            <a href="/about" className="text-sm font-medium text-[#5143AD] transition-colors">About</a>
            <a href="/contact" className="text-sm font-medium text-[#3F3F3F] hover:text-[#5143AD] transition-colors">Contact</a>
            <a
              href="/#pricing"
              className="inline-flex items-center gap-2 rounded-full bg-[#5143AD] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4538a0] transition-colors"
              data-testid="nav-cta"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-[#EDEDF0] py-4">
            <div className={`${sectionClass} flex flex-col gap-4`}>
              <a href="/what-we-test" className="text-sm font-medium text-[#3F3F3F]">What We Test</a>
              <a href="/how-it-works" className="text-sm font-medium text-[#3F3F3F]">How It Works</a>
              <a href="/for-physicians" className="text-sm font-medium text-[#3F3F3F]">For Physicians</a>
              <a href="/about" className="text-sm font-medium text-[#5143AD]">About</a>
              <a href="/contact" className="text-sm font-medium text-[#3F3F3F]">Contact</a>
              <a
                href="/#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5143AD] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* SECTION 1: Hero */}
        <section className="relative py-20 md:py-28 bg-white overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="dna-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M30 0 Q45 15 30 30 Q15 45 30 60" stroke="#5143AD" strokeWidth="1" fill="none" />
                  <path d="M30 0 Q15 15 30 30 Q45 45 30 60" stroke="#5ECAAD" strokeWidth="1" fill="none" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#dna-pattern)" />
            </svg>
          </div>

          <div className={`${sectionClass} relative z-10 text-center`}>
            <motion.p
              {...fadeUp}
              className="text-xs font-bold uppercase tracking-[0.2em] text-[#5143AD] mb-4"
            >
              About Us
            </motion.p>

            <motion.h1
              {...fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#172732] leading-tight max-w-4xl mx-auto mb-6"
            >
              We believe your doctor shouldn't have to wait for you to get sick.
            </motion.h1>

            <motion.p
              {...fadeUp}
              className="text-lg md:text-xl text-[#3F3F3F] max-w-2xl mx-auto leading-relaxed"
            >
              Biography Health exists because modern medicine is reactive. We're building something different—a way to see what's coming and act before it arrives.
            </motion.p>
          </div>
        </section>

        {/* SECTION 2: The Origin Story */}
        <section className="py-20 md:py-28 bg-white">
          <div className={sectionClass}>
            <motion.h2
              {...fadeUp}
              className="text-2xl md:text-3xl font-bold text-[#172732] text-center mb-12"
            >
              How we got here.
            </motion.h2>

            <motion.div
              {...fadeUp}
              className="max-w-3xl mx-auto space-y-6 text-[#3F3F3F] text-lg leading-[1.8]"
            >
              <p>
                In 2018, Dr. William Stanford faced a question that would change the direction of his career.
              </p>

              <p>
                After 15 years practicing hospital medicine at Cedars-Sinai—caring for over 100,000 patients—he kept seeing the same pattern: people arrived sick, and medicine scrambled to catch up. Heart attacks that could have been predicted. Cancers caught too late. Medications that didn't work because no one knew how the patient would metabolize them.
              </p>

              <p>
                He wondered: <em className="text-[#5143AD] font-semibold">what if we could see this coming?</em>
              </p>

              <p>
                That year, Dr. Stanford completed certification in genetics and genomics through Stanford University and founded the Beverly Hills Institute for Precision Medicine. He began offering something different—comprehensive genetic analysis combined with family history, lifestyle, and lab data—to help patients and their doctors get ahead of disease instead of chasing it.
              </p>

              <p>
                The results were remarkable. Patients discovered risks they never knew they had. Doctors finally had the information they needed to practice truly preventive care.
              </p>

              <p>
                But there was a problem: this level of care was only available to a handful of patients who could find their way to a specialized practice.
              </p>

              <div className="py-8 my-8 border-y border-[#EDEDF0]">
                <p className="text-2xl font-semibold italic text-[#5143AD] text-center">
                  "What if we could see this coming?"
                </p>
              </div>

              <p>
                Meanwhile, tech veteran Bill Turpin was working on a different piece of the puzzle. After decades building companies at the forefront of computing—from personal computers to the internet to cloud platforms—he saw an opportunity to bring the same transformation to healthcare. His vision: a platform that could centralize and make sense of a person's complete health picture.
              </p>

              <p>
                When Bill and Dr. Stanford met, the pieces clicked.
              </p>

              <p>
                Dr. Stanford had the clinical expertise and the proof that precision medicine worked. Bill had the technology vision and the experience scaling transformative ideas. Together, they saw a way to bring comprehensive genomic medicine to everyone—not just the privileged few who could access a specialized practice.
              </p>

              <p className="font-semibold text-[#172732]">
                Biography Health was born.
              </p>
            </motion.div>
          </div>
        </section>

        {/* SECTION 3: What We Believe */}
        <section className="py-20 md:py-28 bg-[#EDEDF0]">
          <div className={sectionClass}>
            <motion.h2
              {...fadeUp}
              className="text-2xl md:text-3xl font-bold text-[#172732] text-center mb-12"
            >
              What we believe.
            </motion.h2>

            <motion.div
              {...fadeUp}
              className="max-w-3xl mx-auto space-y-8 text-[#3F3F3F] text-lg leading-[1.8]"
            >
              <p>
                We believe the current model of healthcare is backwards.
              </p>

              <p>
                Most medicine waits for something to go wrong, then reacts. You get a diagnosis, then you get treatment. But by that point, the damage is often done—and the options are limited.
              </p>

              <p>
                We believe there's a better way.
              </p>

              <div className="pl-6 border-l-4 border-[#5ECAAD]">
                <p className="font-bold text-[#172732] mb-2">Your genetics don't change, but what you know about them can.</p>
                <p>
                  Your DNA contains information about disease risks, drug responses, and inherited conditions—insights that could guide decisions for the rest of your life. But most people never access this information. And when they do, it's often fragmented, incomplete, or disconnected from anyone who can help them act on it.
                </p>
                <p className="mt-4">
                  We built Biography Health to close that gap.
                </p>
              </div>

              <div className="pl-6 border-l-4 border-[#5143AD]">
                <p className="font-bold text-[#172732] mb-2">Your data belongs to you.</p>
                <p>
                  This isn't a footnote in a privacy policy. It's a founding principle. We don't sell your genetic data. We don't share it without your explicit consent. And if you ever choose to contribute to research, you should be compensated—not exploited.
                </p>
              </div>

              <div className="pl-6 border-l-4 border-[#5ECAAD]">
                <p className="font-bold text-[#172732] mb-2">Prevention beats treatment.</p>
                <p>
                  The best healthcare isn't the most advanced treatment for a disease you already have. It's never getting that disease in the first place. Whole genome sequencing, combined with your family history and health data, gives you and your doctor the information to make that possible.
                </p>
              </div>

              <div className="pl-6 border-l-4 border-[#5143AD]">
                <p className="font-bold text-[#172732] mb-2">Your doctor should have better tools.</p>
                <p>
                  We're not replacing physicians. We're arming them with insights they've never had access to before—pharmacogenomics that prevent adverse drug reactions, risk scores that prioritize screenings, hereditary findings that change the conversation. We believe precision medicine should be in the hands of every primary care doctor, not locked away in academic centers.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 4: Leadership Team */}
        <section className="py-20 md:py-28 bg-white">
          <div className={sectionClass}>
            <motion.h2
              {...fadeUp}
              className="text-2xl md:text-3xl font-bold text-[#172732] text-center mb-4"
            >
              The team behind Biography Health.
            </motion.h2>

            <motion.p
              {...fadeUp}
              className="text-lg text-[#3F3F3F] text-center max-w-2xl mx-auto mb-16"
            >
              We're physicians, scientists, technologists, and operators who believe healthcare can be fundamentally better. Here's who we are.
            </motion.p>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {leadershipTeam.map((member, index) => (
                <motion.div
                  key={member.name}
                  {...fadeUp}
                  transition={{ ...baseTransition, delay: index * 0.1 }}
                  className="bg-[#FAFAF8] rounded-2xl p-8 border border-[#EDEDF0]"
                >
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-32 h-32 rounded-full bg-[#EDEDF0] border-2 border-[#5ECAAD] flex items-center justify-center mx-auto sm:mx-0">
                        <span className="text-3xl font-bold text-[#172732]">{member.initials}</span>
                      </div>
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="text-xl font-bold text-[#172732] mb-1">{member.name}</h3>
                      <p className="text-[#5143AD] font-semibold text-sm mb-4">{member.title}</p>
                      <p className="text-[#3F3F3F] text-sm leading-relaxed">{member.bio}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: Medical Advisors */}
        <section className="py-20 md:py-28 bg-[#EDEDF0]">
          <div className={sectionClass}>
            <motion.h2
              {...fadeUp}
              className="text-2xl md:text-3xl font-bold text-[#172732] text-center mb-4"
            >
              Our Medical Advisors
            </motion.h2>

            <motion.p
              {...fadeUp}
              className="text-lg text-[#3F3F3F] text-center max-w-2xl mx-auto mb-12"
            >
              Our advisors bring clinical expertise across internal medicine, epidemiology, genetics, and AI-driven diagnostics.
            </motion.p>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {medicalAdvisors.map((advisor, index) => (
                <motion.div
                  key={advisor.name}
                  {...fadeUp}
                  transition={{ ...baseTransition, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 border border-[#EDEDF0]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 rounded-full bg-[#EDEDF0] border-2 border-[#5ECAAD] flex items-center justify-center">
                        <span className="text-xl font-bold text-[#172732]">{advisor.initials}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-[#172732] mb-1">{advisor.name}</h3>
                      <p className="text-[#5143AD] font-semibold text-xs mb-3">{advisor.title}</p>
                      <p className="text-[#3F3F3F] text-sm leading-relaxed">{advisor.bio}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: Our Providers */}
        <section className="py-16 md:py-20 bg-white">
          <div className={sectionClass}>
            <motion.div
              {...fadeUp}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-xl md:text-2xl font-semibold text-[#172732] mb-4">
                Meet the physicians in our network.
              </h2>
              <p className="text-[#3F3F3F] text-lg leading-relaxed mb-6">
                We work with a growing network of physicians trained in precision medicine who can help you act on your results. Whether you need a doctor who understands genomics or want to share your results with your own physician, we can help.
              </p>
              <a
                href="/for-physicians"
                className="inline-flex items-center gap-2 text-[#5ECAAD] font-semibold hover:text-[#4db89a] transition-colors"
              >
                View Our Provider Network
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* SECTION 7: Final CTA */}
        <section className="py-20 md:py-28 bg-[#172732]">
          <div className={sectionClass}>
            <motion.div
              {...fadeUp}
              className="text-center"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Ready to see what your DNA reveals?
              </h2>
              <p className="text-[#EDEDF0] text-lg max-w-xl mx-auto mb-8">
                Join the people taking control of their health with complete genetic insights.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="/#pricing"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5ECAAD] px-8 py-4 text-base font-semibold text-[#172732] hover:bg-[#4db89a] transition-colors"
                  data-testid="cta-get-started"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="/contact"
                  className="text-white underline hover:text-[#5ECAAD] transition-colors"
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
