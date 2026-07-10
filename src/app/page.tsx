'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, Search, ExternalLink, Star, Zap, Eye, ShoppingBag, TrendingUp, Music, Volume2, RotateCw } from 'lucide-react';

/* ─── CONSTANTS ──────────────────────────── */
const RETAILERS = [
  { name: "Amazon Fashion", logo: "📦", link: "https://www.amazon.in", color: "#FF9900" },
  { name: "Myntra", logo: "🏷️", link: "https://www.myntra.com", color: "#FF3F6C" },
  { name: "Ajio", logo: "👜", link: "https://www.ajio.com", color: "#3C1361" },
  { name: "Flipkart", logo: "🛒", link: "https://www.flipkart.com", color: "#2874F0" },
  { name: "Meesho", logo: "👚", link: "https://www.meesho.com", color: "#570A57" }
];

const MUSIC_PRESETS = [
  {
    id: 'tabaah',
    name: 'Tabaah Ho Gaye',
    movie: 'Kalank',
    singer: 'Shreya Ghoshal',
    outfit: 'Rose Anarkali Kurta',
    image: '/images/tabaah_kurta.jpg',
    color: '#C88D94',
    emoji: '🌸',
    audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/98/ca/f1/98caf15c-3e39-3b14-bc4a-f6d3c6901704/mzaf_7338233819056240359.plus.aac.p.m4a',
    videoUrl: '/images/tabaah_kurta.mp4'
  },
  {
    id: 'suraj',
    name: 'Suraj Hua Maddham',
    movie: 'K3G',
    singer: 'Sonu Nigam & Alka Yagnik',
    outfit: 'Royal Indigo Saree',
    image: '/images/suraj_saree.jpg',
    color: '#E1C699',
    emoji: '🌅',
    audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6f/2b/a6/6f2ba694-ce02-553f-43f4-38e5d8c89343/mzaf_7581777528418496325.plus.aac.p.m4a',
    videoUrl: '/images/suraj_saree.mp4'
  },
  {
    id: 'pal_pal',
    name: 'Pal Pal',
    movie: 'Ali Soomro & Talwiinder',
    singer: 'Afusic',
    outfit: 'Sahara Linen Gown',
    image: '/images/pal_pal_beach.jpg',
    color: '#2A52BE',
    emoji: '🌊',
    audioUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/07/50/4e/07504ebd-dcc1-07b2-fabc-4ec9f51be014/mzaf_14336876627295536674.plus.aac.p.m4a',
    videoUrl: '/images/pal_pal_beach.mp4'
  }
];

const FEATURES = [
  { icon: <Eye className="w-5 h-5" />, title: "AI Body Scanner", desc: "16-point landmark detection analyzes your unique body shape instantly", emoji: "📸" },
  { icon: <ShoppingBag className="w-5 h-5" />, title: "Virtual Try-On", desc: "See outfits on YOUR body before buying — powered by SVG layering tech", emoji: "👗" },
  { icon: <TrendingUp className="w-5 h-5" />, title: "Price Comparison", desc: "Real-time pricing across Amazon, Myntra, Ajio, Flipkart & Meesho", emoji: "📊" },
  { icon: <Zap className="w-5 h-5" />, title: "AI Stylist", desc: "Weather-smart, body-aware outfit recommendations curated just for you", emoji: "⚡" },
];

/* ─── MAIN COMPONENT ─────────────────────── */
export default function LandingPage() {
  const [activeSearch, setActiveSearch] = useState('Rose Petal Kurti');
  const [priceData, setPriceData] = useState<any>(null);
  const [searching, setSearching] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Music & Video Visualizer states
  const [activePlaying, setActivePlaying] = useState<string | null>(null);
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement | null }>({});
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});
  const timeoutRefs = useRef<{ [key: string]: NodeJS.Timeout | null }>({});

  /* ─── EFFECTS ─────────────────────────── */
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    handleCompareSearch('Rose Petal Kurti');
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      // Clean up all playing audios and videos
      Object.keys(audioRefs.current).forEach(key => {
        const audio = audioRefs.current[key];
        if (audio) {
          audio.pause();
          audio.currentTime = 0;
        }
        const video = videoRefs.current[key];
        if (video) {
          video.pause();
          video.currentTime = 0;
        }
        if (timeoutRefs.current[key]) {
          clearTimeout(timeoutRefs.current[key]!);
        }
      });
    };
  }, []);

  /* ─── AUDIO PLAYBACK ENGINE ───────────── */
  const handlePlayMusic = (id: string, url: string) => {
    // Stop all other playing audios first
    Object.keys(audioRefs.current).forEach(key => {
      const audio = audioRefs.current[key];
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
      if (timeoutRefs.current[key]) {
        clearTimeout(timeoutRefs.current[key]!);
        timeoutRefs.current[key] = null;
      }
    });

    // Initialize audio instance if it doesn't exist
    let audio = audioRefs.current[id];
    if (!audio) {
      audio = new Audio(url);
      audio.volume = 0.6;
      audioRefs.current[id] = audio;
    }

    // Play video
    const video = videoRefs.current[id];
    if (video) {
      video.currentTime = 0;
      video.play().catch(e => console.log("Video play blocked by browser policy:", e));
    }

    audio.currentTime = 0;
    audio.play().catch(e => console.log("Audio play blocked by browser policy:", e));
    setActivePlaying(id);

    // Set 5-second automatic timeout loop
    const timeout = setTimeout(() => {
      if (audio) {
        // Fade out slightly before stopping
        let vol = 0.6;
        const fadeInterval = setInterval(() => {
          if (vol > 0.1) {
            vol -= 0.1;
            audio.volume = vol;
          } else {
            clearInterval(fadeInterval);
            audio.pause();
            audio.currentTime = 0;
            audio.volume = 0.6; // reset volume
            const video = videoRefs.current[id];
            if (video) {
              video.pause();
              video.currentTime = 0;
            }
            setActivePlaying(null);
          }
        }, 50);
      }
    }, 5000);

    timeoutRefs.current[id] = timeout;
  };

  const handleStopMusic = (id: string) => {
    const audio = audioRefs.current[id];
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    const video = videoRefs.current[id];
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    if (timeoutRefs.current[id]) {
      clearTimeout(timeoutRefs.current[id]!);
      timeoutRefs.current[id] = null;
    }
    setActivePlaying(null);
  };

  /* ─── PRICE COMPARE ───────────────────── */
  const handleCompareSearch = async (query: string) => {
    setSearching(true);
    try {
      const res = await fetch(`/api/compare/compare-prices?item_name=${encodeURIComponent(query)}`);
      const data = await res.json();
      setPriceData(data);
    } catch {
      setPriceData({
        itemName: query, bestPrice: 999, bestRetailer: "Meesho",
        listings: [
          { retailer: "Meesho", price: 999, originalPrice: 1999, discount: "50% OFF", rating: 3.8, delivery: "Delivery in 5 days", link: "https://www.meesho.com" },
          { retailer: "Ajio", price: 1199, originalPrice: 2199, discount: "45% OFF", rating: 4.1, delivery: "Delivery in 2 days", link: "https://www.ajio.com" },
          { retailer: "Amazon", price: 1250, originalPrice: 2499, discount: "50% OFF", rating: 4.2, delivery: "Free Prime delivery", link: "https://www.amazon.in" },
          { retailer: "Flipkart", price: 1280, originalPrice: 2499, discount: "48% OFF", rating: 4.0, delivery: "Delivery in 3 days", link: "https://www.flipkart.com" },
          { retailer: "Myntra", price: 1299, originalPrice: 2499, discount: "48% OFF", rating: 4.3, delivery: "Delivery tomorrow", link: "https://www.myntra.com" }
        ]
      });
    } finally {
      setTimeout(() => setSearching(false), 800);
    }
  };

  /* ─── RENDER ──────────────────────────── */
  return (
    <div className="flex flex-col gap-0 pt-20 pb-16 overflow-hidden relative">

      {/* Cursor glow */}
      <div className="cursor-glow hidden md:block" style={{ left: mousePos.x, top: mousePos.y }} />

      {/* ══════════════════════════════════════
          SECTION 1: HERO
         ══════════════════════════════════════ */}
      <section className="relative px-6 pt-20 pb-24 flex flex-col items-center text-center max-w-5xl mx-auto z-10">
        <div className="inline-flex items-center gap-2 bg-rosegold/10 border border-rosegold/20 rounded-full px-5 py-2 mb-8 animate-slide-up neon-border">
          <Sparkles className="w-4 h-4 text-rosegold" />
          <span className="text-[10px] font-bold tracking-[0.2em] text-rosegold uppercase">
            AI-Powered Virtual Styling Room
          </span>
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold font-serif leading-[1.0] mb-8 max-w-4xl animate-slide-up-delay-1">
          <span className="bg-gradient-to-b from-luxury-text via-luxury-text to-luxury-text/60 bg-clip-text text-transparent">
            See Yourself
          </span>
          <br />
          <span className="italic font-normal bg-gradient-to-r from-rosegold via-gold to-rosegold bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient">
            Before
          </span>{' '}
          <span className="bg-gradient-to-b from-luxury-text via-luxury-text to-luxury-text/60 bg-clip-text text-transparent">
            You Shop.
          </span>
        </h1>

        <p className="text-base sm:text-xl text-luxury-text/65 max-w-2xl leading-relaxed mb-12 font-light animate-slide-up-delay-2">
          India&#39;s first AI Personal Stylist. Upload your full body photo, try clothes virtually, and compare real-time prices across 5+ major Indian marketplaces.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-5 animate-slide-up-delay-3">
          <a href="/onboarding" className="group relative bg-gradient-to-r from-rosegold to-rosegold/90 text-white text-xs font-bold tracking-[0.2em] uppercase px-14 py-5 rounded-full shadow-xl shadow-rosegold/25 hover:shadow-rosegold/40 hover:translate-y-[-3px] transition-all flex items-center gap-3 overflow-hidden">
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent spotlight-beam pointer-events-none" />
            <span className="relative z-10">Start Styling</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform relative z-10" />
          </a>
          <a href="#try-compare" className="bg-white/70 border border-white/50 text-luxury-text text-xs font-bold tracking-[0.2em] uppercase px-14 py-5 rounded-full hover:bg-white hover:translate-y-[-3px] transition-all shadow-lg">
            Compare Prices
          </a>
        </div>

        {/* Floating stats chips */}
        <div className="flex flex-wrap justify-center gap-4 mt-16 animate-slide-up-delay-3">
          {[
            { label: "Virtual Try-Ons", value: "50K+", emoji: "👗" },
            { label: "Price Saves", value: "₹2.4Cr", emoji: "💰" },
            { label: "Happy Users", value: "12K+", emoji: "💖" },
          ].map((stat, i) => (
            <div key={i} className="glass-panel px-5 py-3 rounded-2xl flex items-center gap-3 hover:translate-y-[-2px] transition-transform">
              <span className="text-xl">{stat.emoji}</span>
              <div className="text-left">
                <div className="text-sm font-bold text-luxury-text">{stat.value}</div>
                <div className="text-[9px] text-luxury-text/50 uppercase tracking-wider font-semibold">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 2: MARKETPLACE BAR
         ══════════════════════════════════════ */}
      <section className="px-6 w-full max-w-5xl mx-auto z-10 py-6">
        <div className="glass-panel p-5 rounded-[32px] border border-white/50 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl shadow-rosegold/5">
          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-rosegold flex items-center gap-2">
            <Zap className="w-3.5 h-3.5" /> Direct Market Access
          </span>
          <div className="flex flex-wrap items-center justify-center gap-5 md:gap-8">
            {RETAILERS.map((r, i) => (
              <a key={i} href={r.link} target="_blank" className="flex items-center gap-2 text-xs font-semibold text-luxury-text/60 hover:text-rosegold transition-all group">
                <span className="text-lg group-hover:scale-125 transition-transform duration-300">{r.logo}</span>
                <span className="hidden sm:inline">{r.name}</span>
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 3: MUSIC & STYLE RUNWAY PLAYGROUND
         ══════════════════════════════════════ */}
      <section className="px-6 w-full max-w-6xl mx-auto z-10 py-12">
        <div className="glass-panel p-8 sm:p-12 rounded-[48px] border border-white/30 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-rosegold/5 via-transparent to-rosegold/5 pointer-events-none" />
          
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-rosegold/10 border border-rosegold/20 rounded-full px-4 py-1.5 mb-3">
              <Music className="w-3.5 h-3.5 text-rosegold animate-spin" style={{ animationDuration: '4s' }} />
              <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-rosegold">Cinematic Sound & Style Showroom</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-luxury-text">
              Sound & Style Runway 🎵
            </h2>
            <p className="text-xs text-luxury-text/50 mt-2 max-w-md mx-auto leading-relaxed">
              Hover over the model disks below. Watch them **twirl like a record** and play their 5-second cinematic signature song preview!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {MUSIC_PRESETS.map((preset) => {
              const isPlaying = activePlaying === preset.id;
              return (
                <div
                  key={preset.id}
                  onMouseEnter={() => handlePlayMusic(preset.id, preset.audioUrl)}
                  onMouseLeave={() => handleStopMusic(preset.id)}
                  className="flex flex-col items-center bg-white/40 border border-white/20 p-6 rounded-[36px] shadow-xl hover:shadow-2xl transition-all duration-500 group relative overflow-hidden"
                >
                  {/* Glowing background card mesh */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-rosegold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Video Player in 9:16 aspect ratio */}
                  <div className="relative w-full aspect-[9/16] max-w-[200px] mb-6 rounded-2xl overflow-hidden border-4 border-white shadow-xl shadow-luxury-dark/10 flex items-center justify-center bg-black/5">
                    <video
                      src={preset.videoUrl}
                      poster={preset.image}
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                      ref={(el) => {
                        videoRefs.current[preset.id] = el;
                      }}
                    />
                    {/* Playing indicator ring */}
                    {isPlaying && (
                      <div className="absolute inset-0 border-4 border-rosegold border-t-transparent rounded-full animate-spin z-30 pointer-events-none" style={{ animationDuration: '1.5s' }} />
                    )}
                  </div>

                  {/* Song Metadata Card */}
                  <div className="text-center relative z-10 w-full">
                    <span className="text-[9px] uppercase tracking-widest text-rosegold font-bold bg-rosegold/10 px-3 py-1 rounded-full">
                      {preset.emoji} {preset.outfit}
                    </span>
                    <h3 className="text-base font-serif font-bold text-luxury-text mt-3 mb-0.5">
                      {preset.name}
                    </h3>
                    <p className="text-[10px] text-luxury-text/50">
                      {preset.movie} • {preset.singer}
                    </p>

                    {/* Audio wave dynamic visualization */}
                    <div className="h-6 flex items-center justify-center gap-1 mt-4">
                      {isPlaying ? (
                        <>
                          <div className="w-1 bg-rosegold h-4 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }} />
                          <div className="w-1 bg-gold h-5 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                          <div className="w-1 bg-rosegold h-3 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                          <div className="w-1 bg-gold h-5 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                          <div className="w-1 bg-rosegold h-4 rounded-full animate-pulse" style={{ animationDelay: '0.15s' }} />
                        </>
                      ) : (
                        <div className="flex items-center gap-1.5 text-[9px] text-luxury-text/40 font-bold uppercase tracking-wider">
                          <RotateCw className="w-3 h-3 text-luxury-text/30 animate-spin" style={{ animationDuration: '6s' }} /> Hover to spin & play
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 4: FEATURE CARDS
         ══════════════════════════════════════ */}
      <section id="features" className="px-6 max-w-5xl mx-auto w-full z-10 py-16">
        <div className="text-center mb-14">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-rosegold">Why FitWise?</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-luxury-text mt-2">Fashion, Reimagined ✨</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f, i) => (
            <div key={i} className={`glass-panel p-6 rounded-3xl tilt-card group hover:border-rosegold/30 transition-all animate-slide-up`} style={{ animationDelay: `${i * 0.12}s` }}>
              <div className="w-12 h-12 rounded-2xl bg-rosegold/10 flex items-center justify-center text-rosegold mb-4 group-hover:bg-rosegold group-hover:text-white transition-all duration-300">
                {f.icon}
              </div>
              <h4 className="text-sm font-bold text-luxury-text mb-1.5">{f.title} {f.emoji}</h4>
              <p className="text-[11px] text-luxury-text/55 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 5: PINTEREST LOOKBOOK
         ══════════════════════════════════════ */}
      <section className="px-6 max-w-6xl mx-auto w-full z-10 py-12">
        <div className="text-center mb-14">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-rosegold">Curated Collections</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-luxury-text mt-2">Interactive Lookbook 🎀</h2>
          <p className="text-xs text-luxury-text/50 mt-2">Hover to see 3D transformations. Click to enter the virtual dressing room.</p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          
          {/* Card 1: Empress Blazer */}
          <div className="break-inside-avoid glass-panel p-4 rounded-3xl cursor-pointer hover:border-rosegold/30 transition-all tilt-card group">
            <div className="relative w-full aspect-[3/4.2] rounded-2xl overflow-hidden bg-neutral-100 mb-3 shadow-inner">
              <img src="/images/empress_blazer_model.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Empress Black Blazer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[9px] font-bold text-rosegold uppercase tracking-wider">Formal 🧥</span>
              <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <a href="/onboarding" className="block w-full bg-white/90 backdrop-blur-sm text-center text-rosegold text-[10px] font-bold uppercase tracking-wider py-2.5 rounded-xl hover:bg-rosegold hover:text-white transition-all">
                  Try On Virtually →
                </a>
              </div>
            </div>
            <div className="flex justify-between items-start px-1">
              <div>
                <h4 className="text-xs font-bold text-luxury-text">Empress Black Blazer</h4>
                <p className="text-[10px] text-luxury-text/50">Gold buttons, tailored wool blend</p>
              </div>
              <span className="text-xs font-bold text-rosegold">₹2,499</span>
            </div>
            <div className="flex items-center justify-between text-[10px] text-luxury-text/40 pt-2 border-t border-luxury-text/5 mt-2 px-1">
              <span>❤️ 3.2k saves</span>
              <div className="flex gap-1">⭐⭐⭐⭐⭐</div>
            </div>
          </div>

          {/* Card 2: Anarkali Kurta */}
          <div className="break-inside-avoid glass-panel p-4 rounded-3xl cursor-pointer hover:border-rosegold/30 transition-all tilt-card group">
            <div className="relative w-full aspect-[3/4.5] rounded-2xl overflow-hidden bg-neutral-100 mb-3 shadow-inner">
              <img src="/images/anarkali_kurta_model.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Anarkali Kurta" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[9px] font-bold text-rosegold uppercase tracking-wider">Ethnic 🥻</span>
              <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <a href="/onboarding" className="block w-full bg-white/90 backdrop-blur-sm text-center text-rosegold text-[10px] font-bold uppercase tracking-wider py-2.5 rounded-xl hover:bg-rosegold hover:text-white transition-all">
                  Try On Virtually →
                </a>
              </div>
            </div>
            <div className="flex justify-between items-start px-1">
              <div>
                <h4 className="text-xs font-bold text-luxury-text">Rose Anarkali Kurta</h4>
                <p className="text-[10px] text-luxury-text/50">Hand-embroidered cotton ethnic suit</p>
              </div>
              <span className="text-xs font-bold text-rosegold">₹1,299</span>
            </div>
            <div className="flex items-center justify-between text-[10px] text-luxury-text/40 pt-2 border-t border-luxury-text/5 mt-2 px-1">
              <span>❤️ 4.8k saves</span>
              <div className="flex gap-1">⭐⭐⭐⭐⭐</div>
            </div>
          </div>

          {/* Card 3: Quote */}
          <div className="break-inside-avoid glass-panel-dark p-7 rounded-3xl relative overflow-hidden group hover:border-rosegold/40 transition-colors tilt-card">
            <div className="absolute right-[-15%] top-[-15%] w-28 h-28 bg-rosegold/10 rounded-full filter blur-2xl group-hover:bg-rosegold/20 transition-all duration-700"></div>
            <span className="text-3xl text-gold opacity-80 font-serif">&ldquo;</span>
            <p className="text-sm italic leading-relaxed text-white/90 font-serif py-4">
              Fashion is the armor to survive the reality of everyday life.<br />
              <span className="text-rosegold font-semibold">Buy less, buy perfect-fit.</span>
            </p>
            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-[9px] uppercase tracking-[0.15em] text-rosegold font-bold">FitWise Philosophy</span>
              <span className="text-sm">✨</span>
            </div>
          </div>

          {/* Card 4: Linen Trousers */}
          <div className="break-inside-avoid glass-panel p-4 rounded-3xl cursor-pointer hover:border-rosegold/30 transition-all tilt-card group">
            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-100 mb-3 shadow-inner">
              <img src="/images/linen_trousers_model.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Linen Trousers" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[9px] font-bold text-rosegold uppercase tracking-wider">Minimal 👖</span>
              <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <a href="/onboarding" className="block w-full bg-white/90 backdrop-blur-sm text-center text-rosegold text-[10px] font-bold uppercase tracking-wider py-2.5 rounded-xl hover:bg-rosegold hover:text-white transition-all">
                  Try On Virtually →
                </a>
              </div>
            </div>
            <div className="flex justify-between items-start px-1">
              <div>
                <h4 className="text-xs font-bold text-luxury-text">Sahara Linen Trousers</h4>
                <p className="text-[10px] text-luxury-text/50">Pleated, wide-leg beige pants</p>
              </div>
              <span className="text-xs font-bold text-rosegold">₹1,499</span>
            </div>
            <div className="flex items-center justify-between text-[10px] text-luxury-text/40 pt-2 border-t border-luxury-text/5 mt-2 px-1">
              <span>❤️ 2.9k saves</span>
              <div className="flex gap-1">⭐⭐⭐⭐</div>
            </div>
          </div>

          {/* Card 5: Saree gradient card */}
          <div className="break-inside-avoid glass-panel p-4 rounded-3xl cursor-pointer hover:border-rosegold/30 transition-all tilt-card group">
            <div className="relative w-full aspect-[3/3.5] bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 flex items-center justify-center rounded-2xl mb-3 shadow-inner overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.15)_0%,_transparent_70%)]"></div>
              <span className="text-7xl animate-float-slow group-hover:scale-110 transition-transform duration-700">🥻</span>
              <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[9px] font-bold text-rosegold uppercase tracking-wider">Ethnic Luxe</span>
              <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <a href="/onboarding" className="block w-full bg-white/90 backdrop-blur-sm text-center text-rosegold text-[10px] font-bold uppercase tracking-wider py-2.5 rounded-xl hover:bg-rosegold hover:text-white transition-all">
                  Try On Virtually →
                </a>
              </div>
            </div>
            <div className="flex justify-between items-start px-1">
              <div>
                <h4 className="text-xs font-bold text-luxury-text">Royal Indigo Saree</h4>
                <p className="text-[10px] text-luxury-text/50">Banarasi woven silk, gold border</p>
              </div>
              <span className="text-xs font-bold text-rosegold">₹3,499</span>
            </div>
            <div className="flex items-center justify-between text-[10px] text-luxury-text/40 pt-2 border-t border-luxury-text/5 mt-2 px-1">
              <span>❤️ 5.5k saves</span>
              <div className="flex gap-1">⭐⭐⭐⭐⭐</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 6: PRICE COMPARISON
         ══════════════════════════════════════ */}
      <section id="try-compare" className="px-6 max-w-5xl mx-auto w-full z-10 py-12">
        <div className="glass-panel p-8 md:p-12 rounded-[40px] border border-white/50 shadow-xl shadow-rosegold/5 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-56 h-56 bg-rosegold/5 rounded-full filter blur-3xl"></div>
          <div className="absolute left-0 bottom-0 w-40 h-40 bg-gold/5 rounded-full filter blur-3xl"></div>
          
          <div className="max-w-xl mb-10 relative z-10">
            <div className="inline-flex items-center gap-2 bg-rosegold/10 rounded-full px-3 py-1 mb-3">
              <TrendingUp className="w-3 h-3 text-rosegold" />
              <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-rosegold">Instant Aggregation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-luxury-text">Compare Outfit Pricing 📊</h2>
            <p className="text-xs text-luxury-text/55 mt-2 leading-relaxed">
              Select a catalog item below. We aggregate pricing, ratings, and delivery timelines across Amazon, Myntra, Ajio, Flipkart, and Meesho.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <label className="text-[10px] uppercase font-bold tracking-[0.15em] text-luxury-text/50 px-1">Curated Catalog Items</label>
              {[
                { name: 'Rose Petal Kurti', emoji: '👗' },
                { name: 'Empress Black Blazer', emoji: '🧥' },
                { name: 'Royal Indigo Saree', emoji: '🥻' },
                { name: 'Ivory Sunlit Dress', emoji: '🌸' }
              ].map((prod) => (
                <button
                  key={prod.name}
                  onClick={() => { setActiveSearch(prod.name); handleCompareSearch(prod.name); }}
                  className={`w-full text-left p-4 rounded-2xl border text-xs font-semibold flex items-center justify-between transition-all duration-300 ${
                    activeSearch === prod.name
                      ? 'bg-rosegold/10 border-rosegold text-rosegold shadow-md shadow-rosegold/10 scale-[1.02]'
                      : 'bg-white/40 border-luxury-text/5 text-luxury-text hover:bg-white/70 hover:border-luxury-text/15'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-base">{prod.emoji}</span>
                    <span>{prod.name}</span>
                  </span>
                  <span className={activeSearch === prod.name ? 'text-rosegold' : 'text-luxury-text/30'}>{activeSearch === prod.name ? '✓' : '→'}</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-white/40 border border-white/20 p-6 rounded-3xl min-h-[300px] flex flex-col justify-between">
              {searching ? (
                <div className="flex-grow flex flex-col items-center justify-center py-20 gap-3">
                  <div className="w-10 h-10 rounded-full border-2 border-rosegold border-t-transparent animate-spin" />
                  <span className="text-xs uppercase tracking-[0.15em] font-bold text-luxury-text/50">Querying pricing...</span>
                </div>
              ) : priceData ? (
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center border-b border-luxury-text/10 pb-3">
                    <div>
                      <h4 className="text-sm font-bold text-luxury-text">{priceData.itemName}</h4>
                      <span className="text-[10px] text-emerald-600 font-bold">🏆 Best: ₹{priceData.bestPrice} at {priceData.bestRetailer}</span>
                    </div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-rosegold bg-rosegold/10 px-3 py-1 rounded-full">Live</span>
                  </div>
                  <div className="flex flex-col gap-2.5 max-h-[230px] overflow-y-auto pr-1">
                    {priceData.listings.map((lst: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between text-xs border-b border-luxury-text/5 pb-2.5 group/row hover:bg-rosegold/5 rounded-xl px-2 -mx-2 transition-colors">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-bold text-luxury-text">{lst.retailer}</span>
                          <span className="text-[9px] text-luxury-text/45">{lst.delivery}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex flex-col text-right">
                            <span className="font-bold text-luxury-text">₹{lst.price}</span>
                            <span className="text-[9px] text-emerald-600 font-bold">{lst.discount}</span>
                          </div>
                          <a href={lst.link} target="_blank" className="p-2 rounded-xl bg-rosegold/10 text-rosegold hover:bg-rosegold hover:text-white transition-all">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex-grow flex flex-col items-center justify-center py-20 text-center text-luxury-text/35">
                  <Search className="w-10 h-10 mb-3" />
                  <span className="text-xs">Click a catalog item to query index pricing.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
