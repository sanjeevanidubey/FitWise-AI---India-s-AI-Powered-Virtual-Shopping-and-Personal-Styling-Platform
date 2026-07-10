import type { Metadata } from "next";
import "./globals.css";
import FooterSignature from "./components/FooterSignature";
import ThemeToggle from "./components/ThemeToggle";

export const metadata: Metadata = {
  title: "FitWise AI - Virtual Try-On & Personal Fashion Stylist",
  description: "India's first AI Personal Fashion Assistant. Upload your body photo and virtually try-on clothing across top Indian retailers before you buy.",
  keywords: ["Virtual Try-On", "AI Stylist", "Online Shopping", "Indian Fashion", "Body Analysis", "Myntra Ajio Price Compare"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col selection:bg-rosegold selection:text-white" style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}>
        
        {/* Ambient background glows */}
        <div className="ambient-glow glow-rosegold top-[-10%] left-[-10%] animate-pulse-soft"></div>
        <div className="ambient-glow glow-lavender top-[30%] right-[-10%]"></div>
        <div className="ambient-glow glow-gold bottom-[-10%] left-[20%] animate-pulse-soft"></div>

        {/* Global Navigation Header */}
        <header className="sticky top-0 z-50 glass-panel border-b border-white/20 px-6 py-4 flex items-center justify-between transition-all duration-300">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-widest font-serif bg-gradient-to-r from-rosegold to-gold bg-clip-text text-transparent">
                FITWISE AI
              </span>
              <span className="bg-rosegold/10 text-rosegold text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full tracking-wider">
                MVP
              </span>
            </a>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            <a href="/" className="hover:text-rosegold transition-colors">Home</a>
            <a href="/onboarding" className="hover:text-rosegold transition-colors">AI Onboarding</a>
            <a href="/dashboard" className="hover:text-rosegold transition-colors">My Stylist Portal</a>
            <a href="#features" className="hover:text-rosegold transition-colors">Features</a>
          </nav>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <a 
              href="/onboarding" 
              className="bg-rosegold text-white text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-rosegold/90 transition-all shadow-md shadow-rosegold/10 tracking-wider hover:translate-y-[-1px] active:translate-y-[0]"
            >
              START STYLING
            </a>
          </div>
        </header>

        {/* Core Content View */}
        <main className="flex-grow flex flex-col">
          {children}
        </main>

        {/* Premium Footer */}
        <footer className="glass-panel border-t border-white/20 mt-auto py-12 px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-lg font-bold tracking-widest font-serif text-rosegold">
                FITWISE AI
              </span>
              <p className="text-xs text-luxury-text/70 leading-relaxed max-w-[240px]">
                Redefining the shopping landscape with instant virtual try-ons and personal styling designed for the modern Indian woman.
              </p>
            </div>
            <div>
              <h4 className="text-xs uppercase font-bold tracking-widest text-rosegold mb-4">Platform</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-luxury-text/80">
                <li><a href="/onboarding" className="hover:text-rosegold transition-colors">AI Onboarding Wizard</a></li>
                <li><a href="/dashboard" className="hover:text-rosegold transition-colors">Body Landmark Scanner</a></li>
                <li><a href="/dashboard" className="hover:text-rosegold transition-colors">Virtual Dressing Room</a></li>
                <li><a href="/dashboard" className="hover:text-rosegold transition-colors">Capsule Wardrobe Matcher</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase font-bold tracking-widest text-rosegold mb-4">Partners</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-luxury-text/80">
                <li><a href="https://www.myntra.com" target="_blank" className="hover:text-rosegold transition-colors">Myntra Fashion</a></li>
                <li><a href="https://www.ajio.com" target="_blank" className="hover:text-rosegold transition-colors">Ajio Trends</a></li>
                <li><a href="https://www.nykaafashion.com" target="_blank" className="hover:text-rosegold transition-colors">Nykaa Fashion Luxe</a></li>
                <li><a href="https://www.amazon.in" target="_blank" className="hover:text-rosegold transition-colors">Amazon Fashion India</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase font-bold tracking-widest text-rosegold mb-4">Security & Consent</h4>
              <p className="text-xs text-luxury-text/70 leading-relaxed mb-3">
                Your body measurements and photos remain 100% private. We never sell your styling uploads.
              </p>
              <span className="inline-block bg-emerald-500/10 text-emerald-600 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                Privacy Guarded
              </span>
            </div>
          </div>

          {/* Bottom bar with signature */}
          <div className="max-w-6xl mx-auto border-t border-white/20 mt-10 pt-6 flex flex-col items-center gap-6 text-[11px] text-luxury-text/60">
            
            {/* Centered premium developer badge */}
            <FooterSignature />

            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
              <span>© 2026 FitWise AI Technologies Private Limited. All rights reserved.</span>
              <div className="flex gap-6">
                <a href="#" className="hover:underline hover:text-rosegold transition-colors">Privacy Policy</a>
                <a href="#" className="hover:underline hover:text-rosegold transition-colors">Terms of Use</a>
                <a href="#" className="hover:underline hover:text-rosegold transition-colors">Cookie Preferences</a>
              </div>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}
