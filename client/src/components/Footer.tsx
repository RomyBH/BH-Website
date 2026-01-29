import { useState } from "react";
import LogoMark from "@assets/BH-mark-only_1769626441207.png";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#172732] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Column 1 - Brand */}
          <div className="lg:col-span-1">
            <a href="/" className="inline-block mb-4">
              <div className="flex items-center gap-2">
                <img src={LogoMark} alt="Biography Health" className="h-8 w-8" />
                <span className="text-xl font-bold tracking-tight">Biography Health</span>
              </div>
            </a>
            <p className="text-[#5ECAAD] font-semibold text-sm mb-3">Your complete genetic story.</p>
            <p className="text-[#EDEDF0]/70 text-sm leading-relaxed">
              Whole genome sequencing with AI-powered insights to help you understand your health risks and optimize your wellness journey.
            </p>
          </div>

          {/* Column 2 - Product */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-3">
              <li>
                <a href="/what-we-test" className="text-[#EDEDF0] hover:text-[#5ECAAD] transition-colors text-sm">
                  What We Test
                </a>
              </li>
              <li>
                <a href="/how-it-works" className="text-[#EDEDF0] hover:text-[#5ECAAD] transition-colors text-sm">
                  How It Works
                </a>
              </li>
              <li>
                <a href="/pricing" className="text-[#EDEDF0] hover:text-[#5ECAAD] transition-colors text-sm">
                  Pricing
                </a>
              </li>
              <li>
                <a href="/for-physicians" className="text-[#EDEDF0] hover:text-[#5ECAAD] transition-colors text-sm">
                  For Physicians
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Company */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <a href="/about" className="text-[#EDEDF0] hover:text-[#5ECAAD] transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="/privacy" className="text-[#EDEDF0] hover:text-[#5ECAAD] transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="text-[#EDEDF0] hover:text-[#5ECAAD] transition-colors text-sm">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Support */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-3">
              <li>
                <a href="/contact" className="text-[#EDEDF0] hover:text-[#5ECAAD] transition-colors text-sm">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/faq" className="text-[#EDEDF0] hover:text-[#5ECAAD] transition-colors text-sm">
                  FAQs
                </a>
              </li>
              <li>
                <a href="mailto:support@biographyhealth.com" className="text-[#EDEDF0] hover:text-[#5ECAAD] transition-colors text-sm">
                  support@biographyhealth.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5 - Newsletter */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Newsletter</h4>
            <p className="text-[#EDEDF0]/70 text-sm mb-4">Get health insights in your inbox</p>
            {subscribed ? (
              <div className="bg-[#5ECAAD]/20 border border-[#5ECAAD] rounded-lg p-3 text-center">
                <p className="text-[#5ECAAD] text-sm font-medium">Thanks for subscribing!</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:border-[#5ECAAD] focus:ring-1 focus:ring-[#5ECAAD] outline-none transition-all text-sm"
                  required
                  data-testid="input-newsletter-email"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 rounded-lg bg-[#5ECAAD] text-[#172732] font-semibold text-sm hover:bg-[#4db89a] transition-colors"
                  data-testid="button-newsletter-subscribe"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[#EDEDF0]/60 text-sm">
              © 2025 Biography Health. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="/privacy" className="text-[#EDEDF0]/60 hover:text-[#5ECAAD] transition-colors text-sm">
                Privacy Policy
              </a>
              <span className="text-[#EDEDF0]/30">|</span>
              <a href="/terms" className="text-[#EDEDF0]/60 hover:text-[#5ECAAD] transition-colors text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
