import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Kreonex | AI-Powered Social Media Marketing Agency",
  description: "Kreonex is a next-gen AI SMM agency offering agentic DM funnels, predictive trend analysis, hyper-personalized video outreach, sentiment management, multi-language localization, UGC synthesis, and omnichannel ghostwriting. Dominate social media in 2026.",
  keywords: ["AI SMM", "social media marketing", "agentic AI", "DM funnels", "trend analysis", "UGC", "content localization", "ghostwriting engine", "Kreonex"],
  openGraph: {
    title: "Kreonex | AI-Powered Social Media Marketing",
    description: "7 pillars of viral dominance powered by autonomous AI agents. Transform your brand reach overnight.",
    type: "website",
    locale: "en_US",
    siteName: "Kreonex",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kreonex | AI-Powered Social Media Marketing",
    description: "7 pillars of viral dominance powered by autonomous AI agents.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} font-sans bg-[#050010] text-white overflow-x-hidden`}>
        {/* Background Ambient Lights */}
        <div className="glow-orb orb-1 fixed pointer-events-none"></div>
        <div className="glow-orb orb-2 fixed pointer-events-none"></div>
        <div className="glow-orb orb-3 fixed pointer-events-none"></div>
        <div className="glow-orb orb-4 fixed pointer-events-none"></div>

        <nav className="fixed w-full z-50 flex items-center justify-between px-4 sm:px-8 py-3 sm:py-5 bg-[#050010]/80 backdrop-blur-xl border-b border-white/10">
          <div className="font-outfit font-black text-xl sm:text-2xl tracking-widest text-gradient">KREONEX.</div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-semibold hover:text-[#00ffff] transition-colors">Solutions</a>
            <a href="#transformations" className="text-sm font-semibold hover:text-[#00ffff] transition-colors">Creative Lab</a>
            <a href="#cta" className="px-4 sm:px-6 py-2 rounded-full font-semibold text-sm text-black bg-gradient-to-r from-[#00ffff] to-[#8942ff] hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,255,255,0.4)] transition-all">
              Get Audit
            </a>
          </div>
        </nav>

        <main className="pt-16 sm:pt-24 overflow-x-hidden">{children}</main>

        <footer className="border-t border-white/10 relative overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#8942ff]/15 blur-[120px] rounded-full pointer-events-none"></div>

          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-16 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
              {/* Brand Column */}
              <div className="space-y-4">
                <p className="font-outfit font-black text-2xl tracking-widest bg-gradient-to-r from-[#00ffff] via-[#8942ff] to-[#ff0055] bg-clip-text text-transparent">KREONEX.</p>
                <p className="text-white/50 text-sm leading-relaxed font-medium">
                  Next-gen AI-powered Social Media Marketing agency. We make brands go viral using autonomous AI agents.
                </p>
              </div>

              {/* Quick Links */}
              <div className="space-y-4">
                <h4 className="font-outfit font-bold text-sm uppercase tracking-wider text-white/80">Quick Links</h4>
                <ul className="space-y-2.5">
                  <li><a href="#features" className="text-white/40 hover:text-[#00ffff] transition-colors text-sm font-medium">Solutions</a></li>
                  <li><a href="#transformations" className="text-white/40 hover:text-[#00ffff] transition-colors text-sm font-medium">Creative Lab</a></li>
                  <li><a href="#cta" className="text-white/40 hover:text-[#00ffff] transition-colors text-sm font-medium">Get Free Audit</a></li>
                </ul>
              </div>

              {/* Contact Info */}
              <div className="space-y-4">
                <h4 className="font-outfit font-bold text-sm uppercase tracking-wider text-white/80">Contact Us</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-[#00ffff] text-sm mt-0.5">📞</span>
                    <a href="tel:+916296103605" className="text-white/50 hover:text-white text-sm font-medium transition-colors">+91 6296103605</a>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#ff0055] text-sm mt-0.5">✉️</span>
                    <div className="space-y-1">
                      <a href="mailto:info@kreonex.com" className="block text-white/50 hover:text-white text-sm font-medium transition-colors">info@kreonex.com</a>
                      <a href="mailto:kreonextech@gmail.com" className="block text-white/50 hover:text-white text-sm font-medium transition-colors">kreonextech@gmail.com</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#8942ff] text-sm mt-0.5">📍</span>
                    <p className="text-white/50 text-sm font-medium">Bagdogra, Siliguri<br />West Bengal, India</p>
                  </li>
                </ul>
              </div>

              {/* Social / CTA */}
              <div className="space-y-4">
                <h4 className="font-outfit font-bold text-sm uppercase tracking-wider text-white/80">Stay Connected</h4>
                <p className="text-white/40 text-sm font-medium">Follow us on social media and see the AI magic in action.</p>
                <a href="#cta" className="inline-block px-5 py-2.5 rounded-full font-bold text-sm text-black bg-gradient-to-r from-[#00ffff] to-[#8942ff] hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,255,0.4)] transition-all">
                  Claim Your Free Audit →
                </a>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-white/30 text-xs font-medium">© 2026 Kreonex Technologies. All Rights Reserved.</p>
              <div className="flex items-center gap-6">
                <a href="#" className="text-white/30 hover:text-white/60 text-xs font-medium transition-colors">Privacy Policy</a>
                <a href="#" className="text-white/30 hover:text-white/60 text-xs font-medium transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
