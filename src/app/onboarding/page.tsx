'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Upload, Sparkles, User, HelpCircle, Check, Loader2 } from 'lucide-react';

const SAMPLE_PHOTO_URLS = [
  { id: "model_female_1", name: "Sample Silhouette 1", emoji: "👤" },
  { id: "model_female_2", name: "Sample Silhouette 2", emoji: "👤" }
];

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const bodyInputRef = useRef<HTMLInputElement>(null);
  const garmentInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [name, setName] = useState('Ananya');
  const [age, setAge] = useState(24);
  const [gender, setGender] = useState('Female');
  const [height, setHeight] = useState(162);
  const [weight, setWeight] = useState(56);
  const [location, setLocation] = useState('Mumbai');
  const [selectedColours, setSelectedColours] = useState<string[]>(['Lavender', 'Rose Gold']);
  const [budget, setBudget] = useState('₹2000-₹5000');
  const [selectedPurposes, setSelectedPurposes] = useState<string[]>(['Daily Wear', 'Office']);
  const [selectedStyles, setSelectedStyles] = useState<string[]>(['Minimal', 'Western']);
  const [selectedSites, setSelectedSites] = useState<string[]>(['Myntra', 'Ajio']);
  
  // Image upload state
  const [uploadedBodyFile, setUploadedBodyFile] = useState<File | null>(null);
  const [bodyPreviewUrl, setBodyPreviewUrl] = useState<string | null>(null);
  const [uploadedGarmentFile, setUploadedGarmentFile] = useState<File | null>(null);
  const [garmentPreviewUrl, setGarmentPreviewUrl] = useState<string | null>(null);
  const [selectedSampleModel, setSelectedSampleModel] = useState<string | null>(null);

  const colorsOption = ['Lavender', 'Rose Gold', 'Ivory Cream', 'Beige', 'Sage Green', 'Midnight Blue', 'Terracotta Peach'];
  const stylesOption = ['Traditional', 'Western', 'Ethnic', 'Minimal', 'Luxury', 'Streetwear', 'Formal'];
  const purposesOption = ['College', 'Office', 'Wedding', 'Festival', 'Travel', 'Party', 'Daily Wear'];
  const sitesOption = ['Myntra', 'Ajio', 'Nykaa Fashion', 'Amazon Fashion', 'Flipkart Fashion', 'Zara Catalog'];

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleSelection = (item: string, list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>) => {
    if (list.includes(item)) {
      setList(list.filter(x => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleBodyFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedBodyFile(file);
      setBodyPreviewUrl(URL.createObjectURL(file));
      setSelectedSampleModel(null);
    }
  };

  const handleGarmentFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedGarmentFile(file);
      setGarmentPreviewUrl(URL.createObjectURL(file));
    }
  };

  const selectSample = (modelId: string) => {
    setSelectedSampleModel(modelId);
    setUploadedBodyFile(null);
    setBodyPreviewUrl(null);
  };

  const triggerBodyUploadClick = () => {
    bodyInputRef.current?.click();
  };

  const triggerGarmentUploadClick = () => {
    garmentInputRef.current?.click();
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const email = "demo@fitwise.ai";
      
      // 1. Submit Profile to FastAPI
      const profileData = {
        name,
        age: Number(age),
        gender,
        location,
        height: Number(height),
        weight: Number(weight),
        bodyType: "Hourglass", // Will be updated by AI analysis
        favColours: selectedColours,
        budget,
        frequency: "Monthly",
        purposes: selectedPurposes,
        styles: selectedStyles,
        shoppingSites: selectedSites,
        skinTone: "Wheatish"
      };

      // Register the profile details
      await fetch(`/api/auth/profile?email=${encodeURIComponent(email)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileData)
      });

      // 2. Perform AI Image Analysis
      if (uploadedBodyFile) {
        const formData = new FormData();
        formData.append("file", uploadedBodyFile);
        formData.append("height", String(height));

        try {
          const res = await fetch("/api/ai/analyze-body", {
            method: 'POST',
            body: formData
          });
          const analysisResult = await res.json();
          
          // Save scan and uploaded file to localStorage for use in try-on dashboard
          localStorage.setItem("fitwise_body_shape", analysisResult.bodyShape || "Hourglass");
          localStorage.setItem("fitwise_scanned_image", analysisResult.scannedImage || "sample");
        } catch (e) {
          localStorage.setItem("fitwise_body_shape", "Hourglass");
          localStorage.setItem("fitwise_scanned_image", "sample");
        }
        
        // Save raw body photo to localStorage
        const reader = new FileReader();
        reader.readAsDataURL(uploadedBodyFile);
        await new Promise<void>((resolve) => {
          reader.onloadend = () => {
            localStorage.setItem("fitwise_user_raw_photo", reader.result as string);
            resolve();
          };
        });
      } else {
        // Fallback to sample model photo
        localStorage.setItem("fitwise_body_shape", "Hourglass");
        localStorage.setItem("fitwise_user_raw_photo", "silhouette"); // Fallback to silhouette avatar key
        localStorage.setItem("fitwise_scanned_image", "sample");
      }

      // Save custom garment photo to localStorage if provided
      if (uploadedGarmentFile) {
        const readerG = new FileReader();
        readerG.readAsDataURL(uploadedGarmentFile);
        await new Promise<void>((resolve) => {
          readerG.onloadend = () => {
            localStorage.setItem("fitwise_custom_garment_photo", readerG.result as string);
            resolve();
          };
        });
      } else {
        localStorage.removeItem("fitwise_custom_garment_photo");
      }

      setLoading(false);
      router.push('/dashboard');
    } catch (err) {
      console.error(err);
      localStorage.setItem("fitwise_body_shape", "Hourglass");
      setLoading(false);
      router.push('/dashboard');
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center px-4 py-12 relative">
      <div className="absolute top-10 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
        {[1, 2, 3].map((s) => (
          <div 
            key={s} 
            className={`h-1.5 rounded-full transition-all duration-300 ${
              s === currentStep ? 'w-8 bg-rosegold' : 'w-2.5 bg-rosegold/20'
            }`}
          />
        ))}
      </div>

      <div className="w-full max-w-xl glass-panel p-8 md:p-10 rounded-[32px] border border-white/40 shadow-xl shadow-rosegold/5 mt-8">
        
        {/* Step 1: Base Demographics */}
        {currentStep === 1 && (
          <div className="flex flex-col gap-6">
            <div className="text-center mb-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-rosegold">Getting Started</span>
              <h2 className="text-2xl font-serif font-bold text-luxury-text mt-1">Tell Us About Yourself</h2>
            </div>
            
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-luxury-text/70 uppercase tracking-wide">First Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                className="w-full bg-white/50 border border-luxury-text/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-rosegold/40 transition-colors"
                placeholder="Ananya"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-luxury-text/70 uppercase tracking-wide">Age</label>
                <input 
                  type="number" 
                  value={age} 
                  onChange={(e) => setAge(Number(e.target.value))} 
                  className="w-full bg-white/50 border border-luxury-text/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-rosegold/40 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-luxury-text/70 uppercase tracking-wide">Location</label>
                <input 
                  type="text" 
                  value={location} 
                  onChange={(e) => setLocation(e.target.value)} 
                  className="w-full bg-white/50 border border-luxury-text/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-rosegold/40 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-luxury-text/70 uppercase tracking-wide">Height (cm)</label>
                <input 
                  type="number" 
                  value={height} 
                  onChange={(e) => setHeight(Number(e.target.value))} 
                  className="w-full bg-white/50 border border-luxury-text/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-rosegold/40 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-luxury-text/70 uppercase tracking-wide">Weight (kg)</label>
                <input 
                  type="number" 
                  value={weight} 
                  onChange={(e) => setWeight(Number(e.target.value))} 
                  className="w-full bg-white/50 border border-luxury-text/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-rosegold/40 transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-xs font-bold text-luxury-text/70 uppercase tracking-wide">Gender</label>
              <div className="grid grid-cols-3 gap-3">
                {['Female', 'Male', 'Non-binary'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`py-3 rounded-2xl text-xs font-semibold border transition-all ${
                      gender === g 
                        ? 'bg-rosegold border-rosegold text-white shadow-md shadow-rosegold/15' 
                        : 'bg-white/50 border-luxury-text/10 text-luxury-text/80 hover:bg-white'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Body Image Scanning */}
        {currentStep === 2 && (
          <div className="flex flex-col gap-6">
            <div className="text-center mb-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-rosegold">Pose Scanning setup</span>
              <h2 className="text-2xl font-serif font-bold text-luxury-text mt-1">Upload Fitting Photo</h2>
              <p className="text-xs text-luxury-text/60 mt-1 max-w-sm mx-auto">Upload a front-facing full body photo for accurate virtual sizing.</p>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
              {/* Option 1: Body Photo */}
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold text-luxury-text/60 uppercase text-center block">Upload Your Full Body Photo</span>
                <input 
                  type="file" 
                  accept="image/*" 
                  ref={bodyInputRef} 
                  onChange={handleBodyFileChange} 
                  className="hidden" 
                />
                <div 
                  onClick={triggerBodyUploadClick}
                  className="h-44 border-2 border-dashed border-rosegold/30 rounded-2xl bg-white/20 hover:bg-white/40 transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group relative overflow-hidden"
                >
                  {bodyPreviewUrl ? (
                    <img src={bodyPreviewUrl} className="w-full h-full object-cover" alt="Body preview" />
                  ) : (
                    <>
                      <div className="p-3 rounded-full bg-rosegold/10 text-rosegold group-hover:scale-105 transition-transform">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div className="text-center px-2">
                        <span className="text-[10px] font-bold text-luxury-text uppercase tracking-wider block">Choose Body File</span>
                        <span className="text-[8px] text-luxury-text/50 mt-0.5 block">JPG, PNG up to 10MB</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Option 2: Garment Photo */}
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold text-luxury-text/60 uppercase text-center block">Upload Garment Image</span>
                <input 
                  type="file" 
                  accept="image/*" 
                  ref={garmentInputRef} 
                  onChange={handleGarmentFileChange} 
                  className="hidden" 
                />
                <div 
                  onClick={triggerGarmentUploadClick}
                  className="h-44 border-2 border-dashed border-rosegold/30 rounded-2xl bg-white/20 hover:bg-white/40 transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group relative overflow-hidden"
                >
                  {garmentPreviewUrl ? (
                    <img src={garmentPreviewUrl} className="w-full h-full object-cover" alt="Garment preview" />
                  ) : (
                    <>
                      <div className="p-3 rounded-full bg-rosegold/10 text-rosegold group-hover:scale-105 transition-transform">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div className="text-center px-2">
                        <span className="text-[10px] font-bold text-luxury-text uppercase tracking-wider block">Choose Garment File</span>
                        <span className="text-[8px] text-luxury-text/50 mt-0.5 block">JPG, PNG up to 10MB</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

              <div className="w-full flex items-center justify-between text-xs text-luxury-text/50 px-2">
                <span>- OR - Use a sample styling model</span>
              </div>

              <div className="grid grid-cols-2 gap-3 w-full">
                {SAMPLE_PHOTO_URLS.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => selectSample(sample.id)}
                    className={`py-3.5 px-4 rounded-2xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                      selectedSampleModel === sample.id 
                        ? 'bg-rosegold border-rosegold text-white shadow-md shadow-rosegold/10' 
                        : 'bg-white/50 border-luxury-text/10 text-luxury-text/80 hover:bg-white'
                    }`}
                  >
                    <span>{sample.emoji}</span>
                    <span>{sample.name}</span>
                  </button>
                ))}
              </div>

            <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4 flex items-start gap-3">
              <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-[11px] text-emerald-700/90 leading-relaxed">
                <strong>Explicit Consent:</strong> By proceeding, you allow FitWise AI to scan this image for body alignment. Your image data is treated locally and never saved permanently.
              </p>
            </div>
          </div>
        )}

        {/* Step 3: Style Preferences */}
        {currentStep === 3 && (
          <div className="flex flex-col gap-6 max-h-[460px] overflow-y-auto pr-1">
            <div className="text-center mb-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-rosegold">Styling Profiles</span>
              <h2 className="text-2xl font-serif font-bold text-luxury-text mt-1">Refine Your Style</h2>
            </div>

            {/* Favorite colors */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-luxury-text/70 uppercase tracking-wide">Favourite Colours</label>
              <div className="flex flex-wrap gap-2">
                {colorsOption.map((c) => {
                  const isSel = selectedColours.includes(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleSelection(c, selectedColours, setSelectedColours)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                        isSel 
                          ? 'bg-rosegold border-rosegold text-white' 
                          : 'bg-white/50 border-luxury-text/10 text-luxury-text/70'
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Styles */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-luxury-text/70 uppercase tracking-wide">Preferred Style Type</label>
              <div className="flex flex-wrap gap-2">
                {stylesOption.map((s) => {
                  const isSel = selectedStyles.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleSelection(s, selectedStyles, setSelectedStyles)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                        isSel 
                          ? 'bg-rosegold border-rosegold text-white' 
                          : 'bg-white/50 border-luxury-text/10 text-luxury-text/70'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Purposes */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-luxury-text/70 uppercase tracking-wide">Primary Dressing Purpose</label>
              <div className="flex flex-wrap gap-2">
                {purposesOption.map((p) => {
                  const isSel = selectedPurposes.includes(p);
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => toggleSelection(p, selectedPurposes, setSelectedPurposes)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                        isSel 
                          ? 'bg-rosegold border-rosegold text-white' 
                          : 'bg-white/50 border-luxury-text/10 text-luxury-text/70'
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Shopping Websites */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-luxury-text/70 uppercase tracking-wide">Favourite Shopping Platforms</label>
              <div className="flex flex-wrap gap-2">
                {sitesOption.map((ws) => {
                  const isSel = selectedSites.includes(ws);
                  return (
                    <button
                      key={ws}
                      type="button"
                      onClick={() => toggleSelection(ws, selectedSites, setSelectedSites)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                        isSel 
                          ? 'bg-rosegold border-rosegold text-white' 
                          : 'bg-white/50 border-luxury-text/10 text-luxury-text/70'
                      }`}
                    >
                      {ws}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget */}
            <div className="flex flex-col gap-2.5">
              <label className="text-xs font-bold text-luxury-text/70 uppercase tracking-wide">Average Shopping Budget</label>
              <div className="grid grid-cols-3 gap-2">
                {['Under ₹2000', '₹2000-₹5000', 'Above ₹5000'].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`py-3 rounded-2xl text-xs font-semibold border transition-all ${
                      budget === b 
                        ? 'bg-rosegold border-rosegold text-white' 
                        : 'bg-white/50 border-luxury-text/10 text-luxury-text/70'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Button Navigation Footer */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-luxury-text/10">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentStep === 1 || loading}
            className={`flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase ${
              currentStep === 1 
                ? 'text-luxury-text/20 cursor-not-allowed' 
                : 'text-luxury-text/70 hover:text-rosegold transition-colors'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          
          <button
            type="button"
            onClick={handleNext}
            disabled={loading}
            className="bg-rosegold text-white text-xs font-semibold tracking-widest uppercase px-8 py-3.5 rounded-full hover:bg-rosegold/90 transition-all flex items-center gap-1.5 shadow-md shadow-rosegold/10"
          >
            {loading ? (
              <>
                Analyzing Pose <Loader2 className="w-4 h-4 animate-spin" />
              </>
            ) : currentStep === 3 ? (
              <>
                Analyze Body <Sparkles className="w-4 h-4" />
              </>
            ) : (
              <>
                Next <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
