'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, UserCheck, Eye, Compass, Heart, Share2, 
  Download, ZoomIn, ZoomOut, ShoppingCart, Send, Info,
  CloudRain, Sun, Thermometer, MessageSquare, RefreshCw, Layers, Upload
} from 'lucide-react';

// Garments database mapping to backend IDs
// Helper to perform photorealistic canvas blending for built-in catalog garments
function blendGarmentsClientSide(
  userImgSrc: string,
  garmentImgSrc: string,
  garmentId: string,
  onComplete: (dataUrl: string) => void
) {
  const imgUser = new Image();
  const imgGarment = new Image();
  let loadedCount = 0;
  
  const checkLoaded = () => {
    loadedCount++;
    if (loadedCount === 2) {
      processBlend();
    }
  };
  
  imgUser.crossOrigin = "anonymous";
  imgGarment.crossOrigin = "anonymous";
  imgUser.onload = checkLoaded;
  imgGarment.onload = checkLoaded;
  imgUser.onerror = () => {
    imgUser.src = "/images/anarkali_kurta_model.png"; 
  };
  imgGarment.onerror = () => {
    onComplete(userImgSrc);
  };
  
  imgUser.src = userImgSrc;
  imgGarment.src = garmentImgSrc;
  
  const processBlend = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 900;
    const ctx = canvas.getContext('2d');
    if (!ctx) return onComplete(userImgSrc);
    
    ctx.drawImage(imgUser, 0, 0, canvas.width, canvas.height);
    
    const gCanvas = document.createElement('canvas');
    gCanvas.width = canvas.width;
    gCanvas.height = canvas.height;
    const gCtx = gCanvas.getContext('2d');
    if (!gCtx) return onComplete(userImgSrc);
    
    gCtx.save();
    gCtx.beginPath();
    
    const W = gCanvas.width;
    const H = gCanvas.height;
    let path: [number, number][] = [];
    
    if (garmentId === 'pink_kurti' || garmentId === 'kurti') {
      path = [
        [0.26 * W, 0.20 * H], [0.38 * W, 0.02 * H], [0.62 * W, 0.02 * H],
        [0.74 * W, 0.20 * H], [0.88 * W, 0.45 * H], [0.74 * W, 0.48 * H],
        [0.70 * W, 0.35 * H], [0.72 * W, 0.98 * H], [0.28 * W, 0.98 * H],
        [0.30 * W, 0.35 * H], [0.26 * W, 0.48 * H], [0.12 * W, 0.45 * H]
      ];
    } else if (garmentId === 'black_blazer' || garmentId === 'blazer') {
      path = [
        [0.20 * W, 0.22 * H], [0.36 * W, 0.01 * H], [0.64 * W, 0.01 * H],
        [0.80 * W, 0.22 * H], [0.88 * W, 0.50 * H], [0.78 * W, 0.52 * H],
        [0.74 * W, 0.45 * H], [0.76 * W, 0.98 * H], [0.24 * W, 0.98 * H],
        [0.26 * W, 0.45 * H], [0.22 * W, 0.52 * H], [0.12 * W, 0.50 * H]
      ];
    } else if (garmentId === 'blue_saree' || garmentId === 'saree') {
      path = [
        [0.32 * W, 0.02 * H], [0.68 * W, 0.02 * H], [0.88 * W, 0.32 * H],
        [0.96 * W, 0.98 * H], [0.04 * W, 0.98 * H], [0.12 * W, 0.32 * H]
      ];
    } else if (garmentId === 'cream_dress' || garmentId === 'dress') {
      path = [
        [0.28 * W, 0.12 * H], [0.72 * W, 0.12 * H], [0.82 * W, 0.32 * H],
        [0.84 * W, 0.70 * H], [0.16 * W, 0.70 * H], [0.18 * W, 0.32 * H]
      ];
    } else if (garmentId === 'beige_pants' || garmentId === 'trousers') {
      path = [
        [0.24 * W, 0.15 * H], [0.76 * W, 0.15 * H], [0.86 * W, 0.98 * H],
        [0.54 * W, 0.98 * H], [0.50 * W, 0.48 * H], [0.46 * W, 0.98 * H],
        [0.14 * W, 0.98 * H]
      ];
    }
    
    if (path.length > 0) {
      gCtx.moveTo(path[0][0], path[0][1]);
      for (let i = 1; i < path.length; i++) {
        gCtx.lineTo(path[i][0], path[i][1]);
      }
      gCtx.closePath();
      gCtx.clip();
    }
    
    gCtx.drawImage(imgGarment, 0, 0, W, H);
    gCtx.restore();
    
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 5;
    ctx.drawImage(gCanvas, 0, 0, canvas.width, canvas.height);
    ctx.restore();
    
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha = 0.25;
    ctx.drawImage(imgUser, 0, 0, canvas.width, canvas.height);
    ctx.restore();
    
    onComplete(canvas.toDataURL('image/jpeg', 0.92));
  };
}

// Helper to remove solid background and blend custom garments
function blendCustomGarmentClientSide(
  userImgSrc: string,
  garmentImgSrc: string,
  onComplete: (dataUrl: string) => void
) {
  const imgUser = new Image();
  const imgGarment = new Image();
  let loadedCount = 0;
  
  const checkLoaded = () => {
    loadedCount++;
    if (loadedCount === 2) {
      processBlend();
    }
  };
  
  imgUser.crossOrigin = "anonymous";
  imgGarment.crossOrigin = "anonymous";
  imgUser.onload = checkLoaded;
  imgGarment.onload = checkLoaded;
  imgUser.src = userImgSrc;
  imgGarment.src = garmentImgSrc;
  
  const processBlend = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 900;
    const ctx = canvas.getContext('2d');
    if (!ctx) return onComplete(userImgSrc);
    
    ctx.drawImage(imgUser, 0, 0, canvas.width, canvas.height);
    
    const gCanvas = document.createElement('canvas');
    gCanvas.width = imgGarment.naturalWidth || 600;
    gCanvas.height = imgGarment.naturalHeight || 900;
    const gCtx = gCanvas.getContext('2d');
    if (!gCtx) return onComplete(userImgSrc);
    
    gCtx.drawImage(imgGarment, 0, 0, gCanvas.width, gCanvas.height);
    const imgData = gCtx.getImageData(0, 0, gCanvas.width, gCanvas.height);
    const data = imgData.data;
    
    const corners = [
      [0, 0], [gCanvas.width - 1, 0], [0, gCanvas.height - 1], [gCanvas.width - 1, gCanvas.height - 1]
    ];
    let rSum = 0, gSum = 0, bSum = 0;
    corners.forEach(([x, y]) => {
      const idx = (y * gCanvas.width + x) * 4;
      rSum += data[idx];
      gSum += data[idx+1];
      bSum += data[idx+2];
    });
    const bgR = rSum / 4;
    const bgG = gSum / 4;
    const bgB = bSum / 4;
    
    const tolerance = 45;
    for (let i = 0; i < data.length; i += 4) {
      const dist = Math.sqrt((data[i] - bgR)**2 + (data[i+1] - bgG)**2 + (data[i+2] - bgB)**2);
      if (dist < tolerance) {
        data[i+3] = 0; 
      }
    }
    gCtx.putImageData(imgData, 0, 0);
    
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.18)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 4;
    
    const gW = 280;
    const gH = 400;
    const gX = (canvas.width - gW) / 2;
    const gY = 160; 
    
    ctx.drawImage(gCanvas, gX, gY, gW, gH);
    ctx.restore();
    
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha = 0.20;
    ctx.drawImage(imgUser, 0, 0, canvas.width, canvas.height);
    ctx.restore();
    
    onComplete(canvas.toDataURL('image/jpeg', 0.92));
  };
}

const CATALOG = [
  { id: "pink_kurti", name: "Rose Petal Kurti", category: "Traditional", price: "₹1,199", color: "#C88D94", emoji: "👗", desc: "Elegant cotton kurti with neck embroidery" },
  { id: "black_blazer", name: "Empress Black Blazer", category: "Formal", price: "₹2,499", color: "#1A1A1A", emoji: "🧥", desc: "Structured wool blazer with golden buttons" },
  { id: "blue_saree", name: "Royal Indigo Saree", category: "Traditional", price: "₹3,499", color: "#2A52BE", emoji: "🥻", desc: "Banarasi silk saree with traditional borders" },
  { id: "cream_dress", name: "Ivory Sunlit Dress", category: "Western", price: "₹1,890", color: "#FFFDD0", emoji: "👗", desc: "Linen summer dress with side slit" },
  { id: "beige_pants", name: "Sahara Linen Trousers", category: "Western", price: "₹1,499", color: "#E1C699", emoji: "👖", desc: "Wide-leg pleated linen pants" }
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('scanner');
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [bodyShape, setBodyShape] = useState('Hourglass');
  
  // Body Scanner States
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const [heightInput, setHeightInput] = useState(162);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Stylist States
  const [stylistData, setStylistData] = useState<any>(null);
  const [selectedSkinTone, setSelectedSkinTone] = useState('Wheatish');

  // Try-On States
  const [selectedGarment, setSelectedGarment] = useState(CATALOG[0]);
  const [tryOnImage, setTryOnImage] = useState<string | null>(null);
  const [loadingTryOn, setLoadingTryOn] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [sliderPosition, setSliderPosition] = useState(50);
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  // Custom Studio Upload States
  const [customBodyPreview, setCustomBodyPreview] = useState<string | null>(null);
  const [customGarmentPreview, setCustomGarmentPreview] = useState<string | null>(null);
  const bodyUploaderRef = useRef<HTMLInputElement>(null);
  const garmentUploaderRef = useRef<HTMLInputElement>(null);

  // Price Comparison States
  const [comparisonData, setComparisonData] = useState<any>(null);

  // Wardrobe / Mix Match States
  const [wardrobeItems, setWardrobeItems] = useState<string[]>([
    "Cream Cotton Top", "White Sneakers", "Gold Earrings", "Black Suede Heels"
  ]);
  const [newWardrobeItem, setNewWardrobeItem] = useState('');
  const [selectedMixMatch, setSelectedMixMatch] = useState<string[]>([]);
  const [mixMatchResult, setMixMatchResult] = useState<any>(null);

  // Weather States
  const [temperature, setTemperature] = useState(28);
  const [weatherCondition, setWeatherCondition] = useState('Sunny');
  const [weatherResult, setWeatherResult] = useState<any>(null);

  // Chatbot States
  const [chatMessages, setChatMessages] = useState<any[]>([
    { sender: 'bot', text: "Hello! I am your FitWise AI Fashion Assistant. Ask me anything about outfit formulas, sizing, or styling advice." }
  ]);
  const [chatInput, setChatInput] = useState('');

  // Wishlist States
  const [wishlist, setWishlist] = useState<any[]>([]);

  const toggleSelection = (item: string, list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>) => {
    if (list.includes(item)) {
      setList(list.filter(x => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  // Load local settings on mount
  useEffect(() => {
    const rawPhoto = localStorage.getItem("fitwise_user_raw_photo");
    if (rawPhoto) {
      setUserPhoto(rawPhoto);
      setCustomBodyPreview(rawPhoto);
    } else {
      setUserPhoto("silhouette");
    }

    const savedShape = localStorage.getItem("fitwise_body_shape");
    if (savedShape) {
      setBodyShape(savedShape);
    }

    const savedGarment = localStorage.getItem("fitwise_custom_garment_photo");
    if (savedGarment) {
      setCustomGarmentPreview(savedGarment);
    }
    
    // Auto-trigger styling recommendations
    fetchStylistRecs(savedShape || 'Hourglass', 'Wheatish');
    fetchWeatherSuggestions(28, 'Sunny');

    // Auto run try-on after states settle
    setTimeout(() => {
      const activeBody = rawPhoto || "silhouette";
      if (rawPhoto && savedGarment) {
        runCustomTryOn(rawPhoto, savedGarment);
      } else {
        handleTryOnWithImages(activeBody, selectedGarment);
      }
    }, 500);
  }, []);

  // Fetch Stylist Recommendations
  const fetchStylistRecs = async (shape: string, skin: string) => {
    try {
      const res = await fetch(`/api/stylist/recommendations?body_shape=${shape}&skin_tone=${skin}`);
      const data = await res.json();
      setStylistData(data);
    } catch (err) {
      // Mock fallback
      setStylistData({
        bodyShape: shape,
        skinTone: skin,
        undertone: "Warm Golden",
        colorPalette: {
          best_colors: ["Rose Gold", "Ivory Cream", "Teal Blue"],
          reason: "Earth tones bring out your natural golden skin pigments."
        },
        outfits: [
          {
            id: "outfit_1",
            name: "Premium Indowestern Fusion",
            score: 94,
            items: { top: "Belted Kurti", bottom: "Wide Trousers", footwear: "Juttis", bag: "Tote Bag", accessory: "Gold Hoops" },
            reasoning: "The belted fit balances your hourglass curves. Rose gold items pair with your warm golden undertones.",
            metrics: { colorHarmony: "94%", bodyCompatibility: "96%", occasionScore: "92%" }
          }
        ]
      });
    }
  };

  // Run Body Landmark Scan Simulation
  const runScanner = async () => {
    setScanning(true);
    setScanResult(null);
    
    // Simulate API call
    try {
      // Get base photo file from state
      let blob = null;
      if (userPhoto && userPhoto !== "silhouette") {
        const fetchRes = await fetch(userPhoto);
        blob = await fetchRes.blob();
      }
      
      const formData = new FormData();
      if (blob) {
        formData.append("file", blob, "user_photo.jpg");
      } else {
        // Fallback file
        const dummyCanvas = document.createElement("canvas");
        dummyCanvas.width = 100;
        dummyCanvas.height = 100;
        const dummyBlob = await new Promise<Blob | null>((resolve) => dummyCanvas.toBlob(resolve));
        if (dummyBlob) formData.append("file", dummyBlob, "dummy.jpg");
      }
      formData.append("height", String(heightInput));

      const res = await fetch("/api/ai/analyze-body", {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      
      // Update canvas preview if desired
      setScanResult(data);
      setBodyShape(data.bodyShape);
      localStorage.setItem("fitwise_body_shape", data.bodyShape);
      fetchStylistRecs(data.bodyShape, selectedSkinTone);
    } catch (err) {
      // Mock result fallback
      setTimeout(() => {
        setScanResult({
          bodyShape: "Hourglass",
          measurements: {
            shoulderWidth: "38.4 cm",
            waist: "68.0 cm",
            hip: "94.2 cm",
            legLength: "77.8 cm",
            torsoRatio: "1 : 1.12"
          },
          clothingSize: "M (UK 10)",
          postureScore: "94%",
          confidenceScore: "95%"
        });
        setBodyShape("Hourglass");
        fetchStylistRecs("Hourglass", selectedSkinTone);
      }, 2000);
    } finally {
      setTimeout(() => setScanning(false), 2000);
    }
  };

  // Run Try-On Blending with Client-side Canvas Compositor
  const handleTryOnWithImages = (body: string, garment: any) => {
    setLoadingTryOn(true);
    setTryOnImage(null);
    fetchPriceComparison(garment.name);

    const garmentImageMap: Record<string, string> = {
      pink_kurti: "/images/rose_petal_kurti.png",
      black_blazer: "/images/empress_black_blazer.png",
      blue_saree: "/images/royal_indigo_saree.png",
      cream_dress: "/images/ivory_sunlit_dress.png",
      beige_pants: "/images/sahara_linen_trousers.png"
    };

    const garmentSrc = garmentImageMap[garment.id] || "/images/rose_petal_kurti.png";
    let basePhoto = body;
    if (!basePhoto || basePhoto === "silhouette") {
      basePhoto = "/images/anarkali_kurta_model.png"; 
    }

    try {
      blendGarmentsClientSide(basePhoto, garmentSrc, garment.id, (blendedDataUrl) => {
        setTryOnImage(blendedDataUrl);
        setLoadingTryOn(false);
      });
    } catch (err) {
      console.error(err);
      setTimeout(() => {
        setTryOnImage(garmentSrc);
        setLoadingTryOn(false);
      }, 1000);
    }
  };

  const handleTryOn = async (garment: any) => {
    setSelectedGarment(garment);
    const bodyPhoto = customBodyPreview || userPhoto || "silhouette";
    handleTryOnWithImages(bodyPhoto, garment);
  };

  // Custom Studio Blending Handlers
  const handleCustomBodyUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setCustomBodyPreview(base64);
        setUserPhoto(base64);
        localStorage.setItem("fitwise_user_raw_photo", base64);
        
        if (customGarmentPreview) {
          runCustomTryOn(base64, customGarmentPreview);
        } else {
          handleTryOnWithImages(base64, selectedGarment);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCustomGarmentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setCustomGarmentPreview(base64);
        localStorage.setItem("fitwise_custom_garment_photo", base64);
        
        const bodyPhoto = customBodyPreview || userPhoto;
        if (bodyPhoto && bodyPhoto !== "silhouette") {
          runCustomTryOn(bodyPhoto, base64);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const runCustomTryOn = (body: string, garment: string) => {
    setLoadingTryOn(true);
    setTryOnImage(null);
    try {
      blendCustomGarmentClientSide(body, garment, (blendedDataUrl) => {
        setTryOnImage(blendedDataUrl);
        setLoadingTryOn(false);
      });
    } catch (err) {
      console.error(err);
      setTimeout(() => {
        setTryOnImage(garment);
        setLoadingTryOn(false);
      }, 1000);
    }
  };

  // Fetch Prices Comparison
  const fetchPriceComparison = async (itemName: string) => {
    try {
      const res = await fetch(`/api/compare/compare-prices?item_name=${encodeURIComponent(itemName)}`);
      const data = await res.json();
      setComparisonData(data);
    } catch (err) {
      setComparisonData({
        itemName,
        bestPrice: 1199,
        bestRetailer: "Ajio",
        listings: [
          { retailer: "Ajio", price: 1199, originalPrice: 2199, discount: "45% OFF", rating: 4.1, delivery: "Delivery in 2 days", link: "https://www.ajio.com" },
          { retailer: "Myntra", price: 1299, originalPrice: 2499, discount: "48% OFF", rating: 4.3, delivery: "Delivery tomorrow", link: "https://www.myntra.com" },
          { retailer: "Amazon", price: 1250, originalPrice: 2499, discount: "50% OFF", rating: 4.2, delivery: "Free Prime delivery", link: "https://www.amazon.in" }
        ]
      });
    }
  };

  // Fetch Weather recommendations
  const fetchWeatherSuggestions = async (temp: number, cond: string) => {
    try {
      const res = await fetch(`/api/stylist/weather-suggestions?temp=${temp}&condition=${cond}`);
      const data = await res.json();
      setWeatherResult(data);
    } catch (err) {
      setWeatherResult({
        temperature: `${temp}°C`,
        condition: cond,
        outfitSuggestions: [
          { item: "Mulmul Cotton Kurti", reason: "Extremely breathable fabric for warm days." },
          { item: "Linen palazzo pants", reason: "Allows maximum airflow." }
        ],
        stylingTip: "Stick to soft pastels to reflect heat."
      });
    }
  };

  // Mix & Match Combination Generator
  const runMixMatch = async () => {
    if (selectedMixMatch.length < 2) return;
    try {
      const res = await fetch("/api/stylist/mix-match", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: selectedMixMatch })
      });
      const data = await res.json();
      setMixMatchResult(data);
    } catch (err) {
      setMixMatchResult({
        selectedItems: selectedMixMatch,
        combinations: [
          { comboId: "combo_1", name: "Premium Indowestern Look", score: 92, description: `Combining ${selectedMixMatch.join(' and ')} creates a beautiful layered contrast.`, stylingTip: "Add gold hoops to highlight the neckline." }
        ]
      });
    }
  };

  // Send message to assistant chatbot
  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { sender: 'user', text: chatInput };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');

    // Generate response
    setTimeout(() => {
      let botText = "That's a lovely choice. For your body shape, I would recommend layering a cropped structure blazer over a neutral silk cami to balance the dimensions.";
      if (chatInput.toLowerCase().includes("budget") || chatInput.toLowerCase().includes("₹")) {
        botText = "I found 3 great kurtis on Ajio matching that budget. They feature warm rose-gold tones which align beautifully with your wheatish undertone.";
      }
      setChatMessages(prev => [...prev, { sender: 'bot', text: botText }]);
    }, 1000);
  };

  // Handle Try-on before/after slider click & drag
  const handleTouchSlider = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleSliderMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) {
      handleTouchSlider(e.clientX);
    }
  };

  const handleSliderTouch = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleTouchSlider(e.touches[0].clientX);
    }
  };

  const addToWishlist = (garment: any) => {
    if (wishlist.find(x => x.id === garment.id)) return;
    setWishlist([...wishlist, garment]);
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 z-10">
      
      {/* 1. Header Tab Controls (Left Sidebar) */}
      <div className="lg:col-span-3 flex flex-col gap-4">
        <div className="glass-panel p-6 rounded-[28px] border border-white/40 flex flex-col gap-2">
          <span className="text-[9px] uppercase font-bold tracking-widest text-rosegold px-3">Styling Portal</span>
          <h2 className="text-lg font-serif font-bold text-luxury-text px-3 mb-4">FitWise Portal</h2>
          
          {[
            { id: 'scanner', label: 'AI Body Analysis', icon: UserCheck },
            { id: 'stylist', label: 'AI Stylist & Palette', icon: Sparkles },
            { id: 'tryon', label: 'Virtual try-on', icon: Eye },
            { id: 'wardrobe', label: 'Capsule Wardrobe', icon: Layers },
            { id: 'weather', label: 'Weather styling', icon: Thermometer },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === 'tryon') handleTryOn(selectedGarment);
                }}
                className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-semibold tracking-wide flex items-center gap-3 transition-all ${
                  activeTab === tab.id 
                    ? 'bg-rosegold text-white shadow-md shadow-rosegold/10' 
                    : 'text-luxury-text/75 hover:bg-white/40'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Quick User summary */}
        <div className="glass-panel p-6 rounded-[28px] border border-white/40 flex flex-col gap-3">
          <h3 className="text-xs uppercase font-bold tracking-wider text-rosegold">Active Profile</h3>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs">
              <span className="text-luxury-text/60">Estimated Shape:</span>
              <span className="font-bold text-luxury-text">{bodyShape}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-luxury-text/60">Skin Undertone:</span>
              <span className="font-bold text-luxury-text">{selectedSkinTone}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-luxury-text/60">Target Size:</span>
              <span className="font-bold text-luxury-text">UK 10 (M)</span>
            </div>
          </div>
          <div className="border-t border-luxury-text/10 pt-3">
            <label className="text-[10px] font-bold text-luxury-text/60 uppercase tracking-wide block mb-1.5">Switch Undertone</label>
            <div className="grid grid-cols-3 gap-1.5">
              {['Wheatish', 'Fair', 'Dusky'].map((tone) => (
                <button
                  key={tone}
                  onClick={() => {
                    setSelectedSkinTone(tone);
                    fetchStylistRecs(bodyShape, tone);
                  }}
                  className={`py-1.5 rounded-lg text-[9px] font-bold border transition-all ${
                    selectedSkinTone === tone 
                      ? 'bg-rosegold/10 border-rosegold text-rosegold' 
                      : 'bg-white/30 border-luxury-text/5 text-luxury-text/70'
                  }`}
                >
                  {tone}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main content panels (Center / Right Workspace) */}
      <div className="lg:col-span-9 flex flex-col gap-8">
        
        {/* TAB 1: AI Body Analysis */}
        {activeTab === 'scanner' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 flex flex-col gap-4">
              <div className="glass-panel p-6 rounded-[32px] border border-white/40 flex flex-col gap-4">
                <h3 className="text-base font-serif font-bold text-luxury-text">Skeletal Body Scan</h3>
                <div className="relative w-full h-[380px] rounded-2xl bg-neutral-100 overflow-hidden flex items-center justify-center border border-luxury-text/5">
                  
                  {scanning && (
                    <div className="absolute inset-0 bg-black/10 z-20 flex flex-col items-center justify-center gap-3">
                      <RefreshCw className="w-8 h-8 text-white animate-spin" />
                      <span className="text-xs font-bold text-white uppercase tracking-wider">Mapping Landmarks...</span>
                    </div>
                  )}

                  {scanResult ? (
                    <img src={scanResult.scannedImage} className="w-full h-full object-contain" alt="Scanned skeleton overlay" />
                  ) : userPhoto && userPhoto !== "silhouette" ? (
                    <img src={userPhoto} className="w-full h-full object-contain" alt="User upload" />
                  ) : (
                    <div className="flex flex-col items-center gap-3 text-luxury-text/40">
                      <span className="text-6xl">👤</span>
                      <span className="text-xs font-semibold">Ready to Scan</span>
                    </div>
                  )}

                  {/* Scanning glowing overlay line */}
                  {scanning && (
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rosegold to-transparent opacity-85 shadow-[0_0_15px_#C88D94] animate-[bounce_2s_infinite]"></div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-semibold text-luxury-text/70 uppercase">Height (cm)</label>
                    <input 
                      type="number" 
                      value={heightInput} 
                      onChange={(e) => setHeightInput(Number(e.target.value))}
                      className="w-20 bg-white border border-luxury-text/10 rounded-xl px-2.5 py-1.5 text-xs text-center" 
                    />
                  </div>
                  <button
                    onClick={runScanner}
                    disabled={scanning}
                    className="bg-rosegold text-white text-xs font-bold px-6 py-3 rounded-full hover:bg-rosegold/90 transition-all flex items-center gap-1.5 shadow-md shadow-rosegold/10"
                  >
                    <Sparkles className="w-4 h-4" />
                    {scanning ? "Scanning..." : "Scan Body Ratios"}
                  </button>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-6">
              {scanResult ? (
                <div className="glass-panel p-6 rounded-[32px] border border-white/40 flex flex-col gap-5">
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-rosegold">Scan results</span>
                    <h3 className="text-xl font-serif font-bold text-luxury-text mt-0.5">Ratio Metrics</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/40 border border-white/20 p-4 rounded-2xl">
                      <span className="text-[10px] font-bold text-luxury-text/50 uppercase tracking-wide block">Body Shape</span>
                      <span className="text-base font-serif font-bold text-rosegold mt-1 block">{scanResult.bodyShape}</span>
                    </div>
                    <div className="bg-white/40 border border-white/20 p-4 rounded-2xl">
                      <span className="text-[10px] font-bold text-luxury-text/50 uppercase tracking-wide block">Confidence</span>
                      <span className="text-base font-serif font-bold text-rosegold mt-1 block">{scanResult.confidenceScore}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <h4 className="text-xs uppercase font-bold tracking-wide text-luxury-text/80">Measurements</h4>
                    <div className="flex flex-col gap-2">
                      {Object.entries(scanResult.measurements).map(([key, val]: any) => (
                        <div key={key} className="flex justify-between text-xs border-b border-luxury-text/5 pb-2">
                          <span className="text-luxury-text/60 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                          <span className="font-semibold text-luxury-text">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white/50 border border-rosegold/20 rounded-2xl p-4 flex items-start gap-3">
                    <Info className="w-4 h-4 text-rosegold shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-luxury-text">Sizing Recommendation</h4>
                      <p className="text-[11px] text-luxury-text/70 mt-0.5 leading-relaxed">
                        Based on your {scanResult.measurements.waist} waist and {scanResult.measurements.hip} hip ratio, you suit a <strong>{scanResult.clothingSize}</strong> size.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="glass-panel p-6 rounded-[32px] border border-white/40 flex flex-col items-center justify-center text-center py-16 gap-3">
                  <span className="text-4xl text-rosegold/30">📏</span>
                  <h3 className="text-sm font-bold text-luxury-text">No Scan Data</h3>
                  <p className="text-xs text-luxury-text/60 max-w-[200px]">Click 'Scan Body Ratios' to evaluate and estimate fitting details.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: AI Stylist & Recommendations */}
        {activeTab === 'stylist' && (
          <div className="flex flex-col gap-8">
            {stylistData && (
              <>
                {/* Undertone color palette harmony */}
                <div className="glass-panel p-8 rounded-[32px] border border-white/40 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-8 flex flex-col gap-3">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-rosegold">Color Undertone matching</span>
                    <h3 className="text-2xl font-serif font-bold text-luxury-text">
                      Your Undertone is <span className="text-rosegold">{stylistData.undertone}</span>
                    </h3>
                    <p className="text-xs text-luxury-text/70 leading-relaxed max-w-xl">
                      {stylistData.colorPalette.reason} Your best matching colors include:
                    </p>
                    
                    <div className="flex gap-3 mt-2">
                      {stylistData.colorPalette.best_colors.map((c: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-2 bg-white/40 border border-white/10 px-3 py-1.5 rounded-full text-[10px] font-bold">
                          <span className="w-3.5 h-3.5 rounded-full border border-white/40" style={{ backgroundColor: CATALOG.find(g => g.name.includes(c))?.color || '#C88D94' }} />
                          <span>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-4 bg-white/50 border border-white/20 p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-2">
                    <span className="text-3xl font-serif font-bold text-rosegold">96/100</span>
                    <span className="text-[10px] font-bold text-luxury-text/50 uppercase tracking-widest">Color Match Score</span>
                  </div>
                </div>

                {/* Outfit suggestions */}
                <div className="flex flex-col gap-4">
                  <h3 className="text-lg font-serif font-bold text-luxury-text">Stylist Curated Formulas</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {stylistData.outfits.map((outfit: any, idx: number) => (
                      <div key={outfit.id} className="glass-panel p-6 rounded-[32px] border border-white/40 flex flex-col justify-between gap-6 hover:border-rosegold/40 transition-colors">
                        <div className="flex flex-col gap-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="text-sm font-bold tracking-wide text-luxury-text">{outfit.name}</h4>
                              <span className="text-[9px] uppercase font-bold tracking-widest text-rosegold/80 block mt-0.5">Formula {idx + 1}</span>
                            </div>
                            <span className="bg-rosegold/10 text-rosegold text-xs font-bold px-2.5 py-1 rounded-full uppercase">
                              Score: {outfit.score}/100
                            </span>
                          </div>

                          <div className="flex flex-col gap-2.5">
                            {Object.entries(outfit.items).map(([k, v]: any) => (
                              <div key={k} className="flex justify-between text-xs">
                                <span className="text-luxury-text/60 capitalize">{k}:</span>
                                <span className="font-semibold text-luxury-text">{v}</span>
                              </div>
                            ))}
                          </div>

                          <p className="text-[11px] text-luxury-text/70 leading-relaxed bg-white/30 border border-white/10 p-3.5 rounded-xl mt-2">
                            {outfit.reasoning}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-luxury-text/10 pt-4 mt-2">
                          <div className="flex gap-2">
                            <span className="text-[9px] text-luxury-text/50 uppercase font-bold">Harmony: {outfit.metrics.colorHarmony}</span>
                            <span className="text-[9px] text-luxury-text/50 uppercase font-bold">Fit: {outfit.metrics.bodyCompatibility}</span>
                          </div>
                          
                          <button
                            onClick={() => {
                              // Switch to try-on
                              const catItem = CATALOG.find(x => x.name.includes(outfit.items.top)) || CATALOG[0];
                              handleTryOn(catItem);
                              setActiveTab('tryon');
                            }}
                            className="bg-rosegold text-white text-[10px] font-bold tracking-wider px-4 py-2 rounded-full uppercase hover:bg-rosegold/90 transition-colors flex items-center gap-1"
                          >
                            Try Outfit <Eye className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* TAB 3: Virtual Try-On Playground */}
        {activeTab === 'tryon' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left Column: Try-on visual previewer */}
            <div className="md:col-span-7 flex flex-col gap-4">
              <div className="glass-panel p-6 rounded-[32px] border border-white/40 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-serif font-bold text-luxury-text">AI Fitting Preview</h3>
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg hover:bg-white/30 text-luxury-text/75" onClick={() => setZoomLevel(z => Math.max(0.75, z - 0.15))}>
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-white/30 text-luxury-text/75" onClick={() => setZoomLevel(z => Math.min(1.5, z + 0.15))}>
                      <ZoomIn className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Split Slider Previewer */}
                <div 
                  ref={sliderContainerRef}
                  onMouseMove={handleSliderMove}
                  onTouchMove={handleSliderTouch}
                  className="relative w-full h-[380px] rounded-2xl bg-neutral-100 overflow-hidden flex items-center justify-center border border-luxury-text/5 cursor-ew-resize split-slider-container"
                >
                  {loadingTryOn && (
                    <div className="absolute inset-0 bg-black/10 z-20 flex flex-col items-center justify-center gap-3">
                      <RefreshCw className="w-8 h-8 text-white animate-spin" />
                      <span className="text-xs font-bold text-white uppercase tracking-wider">Fitting Garment...</span>
                    </div>
                  )}

                  {/* Base Photo (Shown on the Left side of slider) */}
                  <div className="absolute inset-0 w-full h-full flex items-center justify-center" style={{ transform: `scale(${zoomLevel})` }}>
                    {userPhoto && userPhoto !== "silhouette" ? (
                      <img src={userPhoto} className="w-full h-full object-contain pointer-events-none" alt="Base body" />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-luxury-text/30">
                        <span className="text-6xl">👤</span>
                        <span className="text-xs">Original Photo</span>
                      </div>
                    )}
                  </div>

                  {/* Blended / Overlayed Photo (Shown on the Right side of slider) */}
                  {tryOnImage && (
                    <div 
                      className="absolute inset-0 h-full overflow-hidden flex items-center justify-center"
                      style={{ 
                        width: `${100 - sliderPosition}%`, 
                        left: `${sliderPosition}%`,
                        transform: `scale(${zoomLevel})`
                      }}
                    >
                      {/* Sub-container containing the Try-On result, offset negatively to maintain alignment */}
                      <div 
                        className="absolute top-0 h-full flex items-center justify-center"
                        style={{ 
                          width: `${sliderContainerRef.current?.getBoundingClientRect().width}px`,
                          right: 0
                        }}
                      >
                        {tryOnImage === "mock" ? (
                          <div className="relative w-full h-full flex items-center justify-center">
                            {/* Stylized vector representation overlay */}
                            <img src={userPhoto || ""} className="w-full h-full object-contain opacity-80" alt="Mock silhouette" />
                            <div className="absolute w-[200px] h-[300px] rounded-xl flex items-center justify-center opacity-85" style={{ backgroundColor: `${selectedGarment.color}dd` }}>
                              <span className="text-5xl text-white">{selectedGarment.emoji}</span>
                            </div>
                          </div>
                        ) : (
                          <img src={tryOnImage} className="w-full h-full object-contain pointer-events-none" alt="Try on result" />
                        )}
                      </div>
                    </div>
                  )}

                  {/* Split Divider bar */}
                  {tryOnImage && (
                    <div 
                      className="absolute top-0 bottom-0 w-0.5 bg-rosegold z-10 shadow-[0_0_10px_#C88D94]"
                      style={{ left: `${sliderPosition}%` }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-rosegold text-white border border-white flex items-center justify-center text-xs shadow-md">
                        ↔
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-luxury-text/10 pt-4">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => addToWishlist(selectedGarment)}
                      className="p-3 rounded-full bg-white/50 border border-luxury-text/10 hover:bg-white text-luxury-text/70 hover:text-rosegold transition-all"
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                    <button className="p-3 rounded-full bg-white/50 border border-luxury-text/10 hover:bg-white text-luxury-text/70 transition-all">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>

                  <a
                    href={tryOnImage && tryOnImage !== "mock" ? tryOnImage : undefined}
                    download={`${selectedGarment.id}_tryon.jpg`}
                    className="bg-rosegold text-white text-xs font-bold px-6 py-3 rounded-full hover:bg-rosegold/90 transition-all flex items-center gap-1.5 shadow-md shadow-rosegold/10"
                  >
                    <Download className="w-4 h-4" />
                    Download Fit
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Garment catalogue & Price comparison */}
            <div className="md:col-span-5 flex flex-col gap-6">
              
              {/* Custom Try-On Studio Upload Section */}
              <div className="glass-panel p-6 rounded-[32px] border border-white/40 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-rosegold animate-pulse" />
                    <h4 className="text-xs uppercase font-bold tracking-wide text-luxury-text/80">Custom Try-On Studio</h4>
                  </div>
                  {(customBodyPreview || customGarmentPreview) && (
                    <button 
                      onClick={() => {
                        setCustomBodyPreview(null);
                        setCustomGarmentPreview(null);
                        setUserPhoto("silhouette");
                        localStorage.removeItem("fitwise_user_raw_photo");
                        localStorage.removeItem("fitwise_custom_garment_photo");
                        setTryOnImage(null);
                      }}
                      className="text-[9px] font-bold text-rosegold hover:underline uppercase tracking-wider transition-colors"
                    >
                      Clear Uploads
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Upload 1: Full Body Photo */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold text-luxury-text/60 uppercase block">1. Full Body Photo</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      ref={bodyUploaderRef} 
                      onChange={handleCustomBodyUpload} 
                      className="hidden" 
                    />
                    <div 
                      onClick={() => bodyUploaderRef.current?.click()}
                      className="h-28 border border-dashed border-rosegold/25 rounded-2xl bg-white/20 hover:bg-white/40 transition-all flex flex-col items-center justify-center p-2 text-center cursor-pointer group relative overflow-hidden"
                    >
                      {customBodyPreview ? (
                        <img src={customBodyPreview} className="w-full h-full object-cover rounded-xl" alt="Body preview" />
                      ) : (
                        <>
                          <div className="p-2 rounded-full bg-rosegold/5 text-rosegold group-hover:scale-105 transition-transform mb-1">
                            <Upload className="w-4 h-4" />
                          </div>
                          <span className="text-[9px] font-bold text-luxury-text uppercase tracking-wider leading-none">Upload Body</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Upload 2: Garment Image */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold text-luxury-text/60 uppercase block">2. Garment Image</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      ref={garmentUploaderRef} 
                      onChange={handleCustomGarmentUpload} 
                      className="hidden" 
                    />
                    <div 
                      onClick={() => garmentUploaderRef.current?.click()}
                      className="h-28 border border-dashed border-rosegold/25 rounded-2xl bg-white/20 hover:bg-white/40 transition-all flex flex-col items-center justify-center p-2 text-center cursor-pointer group relative overflow-hidden"
                    >
                      {customGarmentPreview ? (
                        <img src={customGarmentPreview} className="w-full h-full object-cover rounded-xl" alt="Garment preview" />
                      ) : (
                        <>
                          <div className="p-2 rounded-full bg-rosegold/5 text-rosegold group-hover:scale-105 transition-transform mb-1">
                            <Upload className="w-4 h-4" />
                          </div>
                          <span className="text-[9px] font-bold text-luxury-text uppercase tracking-wider leading-none">Upload Garment</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {customBodyPreview && customGarmentPreview && (
                  <button
                    onClick={() => runCustomTryOn(customBodyPreview, customGarmentPreview)}
                    className="w-full bg-rosegold text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-rosegold/90 transition-all flex items-center justify-center gap-1.5 shadow-md shadow-rosegold/10"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    GENERATE TRY-ON
                  </button>
                )}
              </div>

              {/* Garment Selector */}
              <div className="glass-panel p-6 rounded-[32px] border border-white/40 flex flex-col gap-3">
                <h4 className="text-xs uppercase font-bold tracking-wide text-luxury-text/80">Select Garment</h4>
                <div className="flex flex-col gap-2.5 max-h-[170px] overflow-y-auto pr-1">
                  {CATALOG.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleTryOn(item)}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
                        selectedGarment.id === item.id
                          ? 'bg-rosegold/10 border-rosegold text-rosegold'
                          : 'bg-white/30 border-luxury-text/5 text-luxury-text hover:bg-white/50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">{item.emoji}</span>
                        <div>
                          <span className="block font-bold">{item.name}</span>
                          <span className="text-[9px] text-luxury-text/50 uppercase tracking-wider">{item.category}</span>
                        </div>
                      </div>
                      <span className="font-bold">{item.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price comparison panel */}
              {comparisonData ? (
                <div className="glass-panel p-6 rounded-[32px] border border-white/40 flex flex-col gap-4">
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-emerald-600 block">Best Deal Found</span>
                    <h3 className="text-sm font-bold text-luxury-text">{comparisonData.itemName} Prices</h3>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {comparisonData.listings.map((lst: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between text-xs border-b border-luxury-text/5 pb-2">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-bold text-luxury-text">{lst.retailer}</span>
                          <span className="text-[9px] text-luxury-text/50">{lst.delivery}</span>
                        </div>
                        <div className="flex items-center gap-3 text-right">
                          <div className="flex flex-col">
                            <span className="font-bold text-luxury-text">₹{lst.price}</span>
                            <span className="text-[9px] text-emerald-600 font-bold">{lst.discount}</span>
                          </div>
                          <a
                            href={lst.link}
                            target="_blank"
                            className="p-2 rounded-lg bg-rosegold/10 text-rosegold hover:bg-rosegold hover:text-white transition-colors"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="glass-panel p-6 rounded-[32px] border border-white/40 flex flex-col items-center justify-center text-center py-10 gap-2">
                  <span className="text-2xl text-rosegold/30">🏷️</span>
                  <span className="text-xs text-luxury-text/60">Select garment to load pricing indices.</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: Capsule Wardrobe & Mix Match */}
        {activeTab === 'wardrobe' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-6 flex flex-col gap-6">
              <div className="glass-panel p-6 rounded-[32px] border border-white/40 flex flex-col gap-4">
                <h3 className="text-base font-serif font-bold text-luxury-text">My Digital Closet</h3>
                <p className="text-xs text-luxury-text/60 leading-relaxed">
                  Input clothes you already own to let our styling coordinator automatically blend them with recommended items.
                </p>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newWardrobeItem}
                    onChange={(e) => setNewWardrobeItem(e.target.value)}
                    placeholder="e.g. Denim jacket"
                    className="flex-grow bg-white border border-luxury-text/10 rounded-xl px-4 py-2.5 text-xs"
                  />
                  <button
                    onClick={() => {
                      if (!newWardrobeItem.trim()) return;
                      setWardrobeItems([...wardrobeItems, newWardrobeItem.trim()]);
                      setNewWardrobeItem('');
                    }}
                    className="bg-rosegold text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-rosegold/95"
                  >
                    Add
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mt-2">
                  {wardrobeItems.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 bg-white/40 border border-white/10 px-3.5 py-2 rounded-full text-xs text-luxury-text/80">
                      <span>{item}</span>
                      <button 
                        onClick={() => setWardrobeItems(wardrobeItems.filter((_, i) => i !== idx))}
                        className="text-luxury-text/40 hover:text-rosegold font-bold"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-6 flex flex-col gap-6">
              <div className="glass-panel p-6 rounded-[32px] border border-white/40 flex flex-col gap-4">
                <h3 className="text-base font-serif font-bold text-luxury-text">Mix & Match Mixer</h3>
                <span className="text-xs text-luxury-text/60">Choose 2 or more closet items to generate formulas:</span>

                <div className="flex flex-col gap-2 max-h-[140px] overflow-y-auto">
                  {wardrobeItems.map((item, idx) => {
                    const isSel = selectedMixMatch.includes(item);
                    return (
                      <button
                        key={idx}
                        onClick={() => toggleSelection(item, selectedMixMatch, setSelectedMixMatch)}
                        className={`w-full text-left p-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between transition-colors ${
                          isSel 
                            ? 'bg-rosegold/10 border-rosegold text-rosegold' 
                            : 'bg-white/30 border-luxury-text/5 text-luxury-text/70'
                        }`}
                      >
                        <span>{item}</span>
                        <span>{isSel ? '✓' : '+'}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={runMixMatch}
                  disabled={selectedMixMatch.length < 2}
                  className={`w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                    selectedMixMatch.length >= 2
                      ? 'bg-rosegold text-white shadow-md shadow-rosegold/10'
                      : 'bg-neutral-100 text-luxury-text/30 cursor-not-allowed'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                  Generate Combinations
                </button>

                {mixMatchResult && (
                  <div className="border-t border-luxury-text/10 pt-4 mt-2">
                    <h4 className="text-xs font-bold text-rosegold">{mixMatchResult.combinations[0].name}</h4>
                    <p className="text-[11px] text-luxury-text/70 leading-relaxed mt-1">{mixMatchResult.combinations[0].description}</p>
                    <span className="text-[10px] text-luxury-text/50 italic mt-2 block">Styling Tip: {mixMatchResult.combinations[0].stylingTip}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: Weather Styling Recommendations */}
        {activeTab === 'weather' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 flex flex-col gap-6">
              <div className="glass-panel p-6 rounded-[32px] border border-white/40 flex flex-col gap-4">
                <h3 className="text-base font-serif font-bold text-luxury-text">Set Local Weather</h3>
                
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-luxury-text/70 uppercase">Temperature (°C)</label>
                  <div className="flex items-center gap-3">
                    <input 
                      type="range" 
                      min="10" 
                      max="42" 
                      value={temperature}
                      onChange={(e) => {
                        setTemperature(Number(e.target.value));
                        fetchWeatherSuggestions(Number(e.target.value), weatherCondition);
                      }}
                      className="flex-grow accent-rosegold" 
                    />
                    <span className="text-xs font-bold">{temperature}°C</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <label className="text-xs font-bold text-luxury-text/70 uppercase">Conditions</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Sunny', 'Rainy', 'Cold'].map((cond) => (
                      <button
                        key={cond}
                        onClick={() => {
                          setWeatherCondition(cond);
                          fetchWeatherSuggestions(temperature, cond);
                        }}
                        className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                          weatherCondition === cond 
                            ? 'bg-rosegold border-rosegold text-white' 
                            : 'bg-white/30 border-luxury-text/10 text-luxury-text/70'
                        }`}
                      >
                        {cond}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 flex flex-col gap-6">
              {weatherResult ? (
                <div className="glass-panel p-6 rounded-[32px] border border-white/40 flex flex-col gap-4">
                  <div className="flex items-center justify-between border-b border-luxury-text/5 pb-3">
                    <div>
                      <span className="text-[9px] uppercase font-bold tracking-widest text-rosegold">Weather response</span>
                      <h4 className="text-sm font-bold text-luxury-text">Styling suggestions</h4>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-luxury-text/60">
                      {weatherCondition === 'Rainy' ? <CloudRain className="w-4 h-4 text-sky-500" /> : <Sun className="w-4 h-4 text-amber-500" />}
                      <span>{weatherResult.temperature} - {weatherResult.condition}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    {weatherResult.outfitSuggestions.map((sug: any, idx: number) => (
                      <div key={idx} className="flex flex-col gap-0.5 bg-white/40 border border-white/10 p-3.5 rounded-xl">
                        <span className="text-xs font-bold text-luxury-text">{sug.item}</span>
                        <span className="text-[10px] text-luxury-text/60 leading-relaxed mt-0.5">{sug.reason}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-rosegold/5 border border-rosegold/10 rounded-2xl p-4 mt-2">
                    <span className="text-[10px] font-bold text-rosegold uppercase block">General Tip</span>
                    <p className="text-[11px] text-luxury-text/70 leading-relaxed mt-0.5">{weatherResult.stylingTip}</p>
                  </div>
                </div>
              ) : (
                <div className="glass-panel p-6 rounded-[32px] border border-white/40 flex items-center justify-center py-16">
                  <span className="text-xs text-luxury-text/50">Adjust weather dials to compute.</span>
                </div>
              )}
            </div>
          </div>
        )}

      </div>

      {/* 3. Floating AI Chatbot Drawer (Right bottom) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
        <details className="group open:w-[320px] w-auto transition-all">
          <summary className="list-none cursor-pointer flex items-center justify-center w-14 h-14 rounded-full bg-rosegold text-white shadow-xl shadow-rosegold/30 hover:bg-rosegold/95 hover:translate-y-[-1px] transition-all">
            <MessageSquare className="w-5 h-5 group-open:hidden" />
            <span className="hidden group-open:block font-bold text-xs">×</span>
          </summary>
          
          <div className="glass-panel border border-white/40 rounded-[24px] shadow-2xl p-4 mt-3 flex flex-col gap-4 max-h-[380px] bg-cream">
            <div className="border-b border-luxury-text/5 pb-2">
              <span className="text-[9px] uppercase font-bold tracking-widest text-rosegold">Stylist Assistant</span>
              <h4 className="text-xs font-bold text-luxury-text">FitWise Chat</h4>
            </div>

            <div className="flex-grow overflow-y-auto max-h-[220px] flex flex-col gap-2.5 pr-1 text-xs">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`max-w-[85%] p-3 rounded-2xl leading-relaxed ${
                  msg.sender === 'bot' 
                    ? 'bg-white/60 text-luxury-text border border-white/20 self-start rounded-tl-none' 
                    : 'bg-rosegold text-white self-end rounded-tr-none'
                }`}>
                  {msg.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleChatSubmit} className="flex gap-2 border-t border-luxury-text/5 pt-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about fitting or colors..."
                className="flex-grow bg-white border border-luxury-text/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-rosegold/30"
              />
              <button
                type="submit"
                className="p-2 bg-rosegold text-white rounded-xl hover:bg-rosegold/95 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </details>
      </div>

    </div>
  );
}
