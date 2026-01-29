import { motion } from "framer-motion";
import { ArrowRight, Menu, X, HelpCircle, LifeBuoy, Stethoscope, Mail, Clock, Calendar, MapPin, Check, Loader2 } from "lucide-react";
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

const contactOptions = [
  {
    Icon: HelpCircle,
    color: "#5ECAAD",
    title: "Have questions first?",
    description: "Not sure if Biography Health is right for you? Want to understand more before committing? We're happy to help.",
    action: "scroll",
  },
  {
    Icon: LifeBuoy,
    color: "#5143AD",
    title: "Need support?",
    description: "Questions about your results, your account, or next steps? Our team is here for you.",
    action: "scroll",
  },
  {
    Icon: Stethoscope,
    color: "#389CF6",
    title: "Professional inquiries",
    description: "Interested in partnering with Biography Health or offering it to your patients?",
    action: "link",
    href: "/for-physicians",
  },
];

const topics = [
  "Questions about Biography Health",
  "Help me decide if this is right for me",
  "I'm ready to get started",
  "Questions about my results",
  "Account or technical support",
  "Physician partnership inquiry",
  "Media or press inquiry",
  "Other",
];

export default function Contact() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    topic: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [humanVerified, setHumanVerified] = useState(false);

  const scrollToForm = () => {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.topic) {
      newErrors.topic = "Please select a topic";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message";
    }
    if (!humanVerified) {
      newErrors.human = "Please confirm you're not a robot";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setFormState("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormState("success");
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  const isFormValid = formData.firstName && formData.lastName && formData.email && formData.topic && formData.message && humanVerified;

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
        <section className="py-16 sm:py-20 bg-white">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="max-w-[560px] mx-auto text-center space-y-4">
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-[#172732]" data-testid="text-hero-headline">
                We're here to help.
              </h1>
              <p className="text-lg text-[#3F3F3F] leading-relaxed" data-testid="text-hero-subheadline">
                Have a question about Biography Health? Reach out and we'll get back to you within one business day.
              </p>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: Contact Options */}
        <section className="py-12 bg-white">
          <div className={sectionClass}>
            <div className="grid gap-6 md:grid-cols-3">
              {contactOptions.map((option, index) => (
                <motion.div
                  key={option.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {option.action === "link" ? (
                    <a
                      href={option.href!}
                      className="block bg-white rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all border-t-4 cursor-pointer"
                      style={{ borderTopColor: option.color }}
                      data-testid={`card-${option.title.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <option.Icon className="w-8 h-8 mb-4" style={{ color: option.color }} />
                      <h3 className="text-lg font-semibold text-[#172732] mb-2">{option.title}</h3>
                      <p className="text-sm text-[#3F3F3F]">{option.description}</p>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={scrollToForm}
                      className="w-full text-left bg-white rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all border-t-4 cursor-pointer"
                      style={{ borderTopColor: option.color }}
                      data-testid={`card-${option.title.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <option.Icon className="w-8 h-8 mb-4" style={{ color: option.color }} />
                      <h3 className="text-lg font-semibold text-[#172732] mb-2">{option.title}</h3>
                      <p className="text-sm text-[#3F3F3F]">{option.description}</p>
                    </button>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: Contact Form + Contact Info */}
        <section id="contact-form" className="py-16 sm:py-20 bg-[#EDEDF0]">
          <div className={sectionClass}>
            <motion.div {...fadeUp} className="grid gap-12 lg:grid-cols-5">
              {/* Form - 60% */}
              <div className="lg:col-span-3">
                {formState === "success" ? (
                  <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
                    <div className="w-16 h-16 rounded-full bg-[#5ECAAD] flex items-center justify-center mx-auto mb-6">
                      <Check className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#172732] mb-4">Message sent!</h2>
                    <p className="text-[#3F3F3F] mb-6">
                      Thanks for reaching out. We've received your message and will get back to you within one business day.
                    </p>
                    <a
                      href="/"
                      className="inline-flex items-center gap-2 text-[#5143AD] font-semibold hover:underline"
                    >
                      Back to homepage
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-[#172732] mb-6">Send us a message.</h2>

                    {formState === "error" && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                        <p className="text-red-600 text-sm">
                          Something went wrong. Please try again or email us directly at{" "}
                          <a href="mailto:support@biographyhealth.com" className="underline">
                            support@biographyhealth.com
                          </a>
                        </p>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="firstName" className="block text-sm font-semibold text-[#172732] mb-1">
                            First Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="firstName"
                            placeholder="First name"
                            value={formData.firstName}
                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                            className={`w-full px-4 py-3 rounded-lg border ${errors.firstName ? "border-red-400" : "border-[#EDEDF0]"} focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all`}
                            data-testid="input-first-name"
                          />
                          {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                        </div>
                        <div>
                          <label htmlFor="lastName" className="block text-sm font-semibold text-[#172732] mb-1">
                            Last Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="lastName"
                            placeholder="Last name"
                            value={formData.lastName}
                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                            className={`w-full px-4 py-3 rounded-lg border ${errors.lastName ? "border-red-400" : "border-[#EDEDF0]"} focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all`}
                            data-testid="input-last-name"
                          />
                          {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-[#172732] mb-1">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full px-4 py-3 rounded-lg border ${errors.email ? "border-red-400" : "border-[#EDEDF0]"} focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all`}
                          data-testid="input-email"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-[#172732] mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          placeholder="(555) 555-5555"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-[#EDEDF0] focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all"
                          data-testid="input-phone"
                        />
                        <p className="text-xs text-[#3F3F3F]/60 mt-1">Optional — if you'd prefer a call back</p>
                      </div>

                      <div>
                        <label htmlFor="topic" className="block text-sm font-semibold text-[#172732] mb-1">
                          What can we help with? <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="topic"
                          value={formData.topic}
                          onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                          className={`w-full px-4 py-3 rounded-lg border ${errors.topic ? "border-red-400" : "border-[#EDEDF0]"} focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all bg-white`}
                          data-testid="select-topic"
                        >
                          <option value="">Select a topic...</option>
                          {topics.map((topic) => (
                            <option key={topic} value={topic}>{topic}</option>
                          ))}
                        </select>
                        {errors.topic && <p className="text-red-500 text-sm mt-1">{errors.topic}</p>}
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-semibold text-[#172732] mb-1">
                          Your Message <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="message"
                          rows={5}
                          placeholder="How can we help you?"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className={`w-full px-4 py-3 rounded-lg border ${errors.message ? "border-red-400" : "border-[#EDEDF0]"} focus:border-[#5143AD] focus:ring-2 focus:ring-[#5143AD]/20 outline-none transition-all resize-none`}
                          data-testid="textarea-message"
                        />
                        {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                      </div>

                      <div className={`p-4 rounded-lg border ${errors.human ? "border-red-400 bg-red-50" : "border-[#EDEDF0] bg-[#FAFAF8]"}`}>
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={humanVerified}
                            onChange={(e) => setHumanVerified(e.target.checked)}
                            className="w-5 h-5 rounded border-[#EDEDF0] text-[#5143AD] focus:ring-[#5143AD]"
                            data-testid="checkbox-human-verification"
                          />
                          <span className="text-sm text-[#3F3F3F]">I'm not a robot</span>
                        </label>
                        {errors.human && <p className="text-red-500 text-sm mt-2">{errors.human}</p>}
                      </div>

                      <button
                        type="submit"
                        disabled={formState === "submitting" || !isFormValid}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#5143AD] px-8 py-4 text-base font-semibold text-white hover:bg-[#4538a0] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        data-testid="button-submit"
                      >
                        {formState === "submitting" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          "Send Message"
                        )}
                      </button>
                    </form>
                  </div>
                )}
              </div>

              {/* Contact Info - 40% */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <h3 className="text-xl font-semibold text-[#172732] mb-6">Other ways to reach us</h3>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#5ECAAD]/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-[#5ECAAD]" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#172732]">Email</p>
                        <a
                          href="mailto:support@biographyhealth.com"
                          className="text-[#5143AD] hover:underline"
                        >
                          support@biographyhealth.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#5143AD]/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-[#5143AD]" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#172732]">Response time</p>
                        <p className="text-[#3F3F3F]">Within 1 business day</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#389CF6]/10 flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-5 h-5 text-[#389CF6]" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#172732]">Office hours</p>
                        <p className="text-[#3F3F3F]">Monday – Friday, 9am – 5pm PT</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#172732]/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-[#172732]" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#172732]">Mailing address</p>
                        <p className="text-[#3F3F3F]">
                          Biography Health<br />
                          Beverly Hills, CA
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 4: Quick Links */}
        <section className="py-12 bg-white">
          <div className={sectionClass}>
            <div className="text-center">
              <p className="text-[#172732] font-semibold mb-4">Looking for quick answers?</p>
              <div className="flex flex-wrap justify-center gap-6">
                <a href="/how-it-works" className="text-[#5ECAAD] font-semibold hover:underline">
                  How It Works →
                </a>
                <a href="/what-we-test" className="text-[#5ECAAD] font-semibold hover:underline">
                  What We Test →
                </a>
                <a href="/for-physicians" className="text-[#5ECAAD] font-semibold hover:underline">
                  For Physicians →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: Ready to Get Started CTA */}
        <section className="py-12 bg-[#172732]">
          <div className={sectionClass}>
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold text-white">
                Ready to get your complete genetic blueprint?
              </h2>
              <p className="text-[#EDEDF0]">
                No more questions? Start your journey today.
              </p>
              <a
                href="/#pricing"
                className="inline-flex items-center gap-2 rounded-full bg-[#5ECAAD] px-8 py-4 text-base font-semibold text-[#172732] hover:bg-[#4bb89a] transition-colors"
                data-testid="button-get-started-cta"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
