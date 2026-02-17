import React from "react";
import { Link } from "react-router-dom";
import {
  HiBolt,
  HiShieldCheck,
  HiSparkles,
  HiPhone,
  HiMapPin,
  HiClock,
} from "react-icons/hi2";

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-[#020617] text-white">
      {/* --- HERO SECTION --- */}
      <section className="py-10 md:py-20 lg:py-32 relative z-10 max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6">
              <HiSparkles className="animate-pulse" /> Next-Gen Car Care
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none mb-6">
              AB CHAMKEGI <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600">
                AAPKI CAR
              </span>
            </h1>

            <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed font-medium">
              Carwah laya hai premium doorstep carwash. Hum sirf gaadi nahi
              dhote, hum use showroom jaisa naya banate hain.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-10 py-4 bg-cyan-500 text-black font-black rounded-2xl shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:scale-105 transition-transform uppercase tracking-widest text-sm text-center"
              >
                Book Now
              </Link>
              <Link
                to="/services"
                className="w-full sm:w-auto px-10 py-4 bg-slate-800/50 backdrop-blur-md border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all text-sm uppercase tracking-widest text-center"
              >
                Explore Services
              </Link>
            </div>
          </div>

          {/* Right: Visual Element */}
          <div className="flex-1 w-full max-w-[600px] relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-indigo-600 blur-[80px] opacity-20 transition-opacity"></div>
            <div className="relative rounded-[40px] p-4 overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md">
              <img
                src="https://images.unsplash.com/photo-1605152276897-4f618f831968?q=80&w=2070&auto=format&fit=crop"
                alt="Car Washing"
                className="w-full h-full object-cover rounded-[32px] grayscale-[0.5] hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute bottom-10 left-10 right-10 bg-[#020617]/80 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-cyan-500 rounded-full flex items-center justify-center text-black text-2xl font-bold">
                    5★
                  </div>
                  <div>
                    <p className="font-bold tracking-tight text-left">
                      Top Rated Service
                    </p>
                    <p className="text-slate-400 text-[10px] uppercase tracking-widest text-left">
                      100% Satisfaction Guaranteed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-12 bg-white/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h4 className="text-4xl font-black text-cyan-400">500+</h4>
            <p className="text-slate-500 text-xs uppercase font-bold mt-2">
              Cars Washed
            </p>
          </div>
          <div>
            <h4 className="text-4xl font-black text-indigo-400">8+</h4>
            <p className="text-slate-500 text-xs uppercase font-bold mt-2">
              Experts
            </p>
          </div>
          <div>
            <h4 className="text-4xl font-black text-emerald-400">4.9</h4>
            <p className="text-slate-500 text-xs uppercase font-bold mt-2">
              Rating
            </p>
          </div>
          <div>
            <h4 className="text-4xl font-black text-pink-400">Jodhpur</h4>
            <p className="text-slate-500 text-xs uppercase font-bold mt-2">
              Service City
            </p>
          </div>
        </div>
      </section>

      {/* --- FEATURES GRID --- */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<HiBolt className="text-cyan-400" />}
            title="Express Wash"
            desc="Sirf 30 minute mein poori gaadi chamak jayegi. Quick & effective."
          />
          <FeatureCard
            icon={<HiShieldCheck className="text-indigo-400" />}
            title="Premium Polish"
            desc="Nano-wax technology ka upyog jo gaadi ko dhool se bachaye."
          />
          <FeatureCard
            icon={<HiSparkles className="text-emerald-400" />}
            title="Eco Friendly"
            desc="Hum kam paani aur organic chemicals ka upyog karte hain."
          />
        </div>
      </section>

      {/* --- HOW IT WORKS --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 border-t border-white/5 text-center">
        <h2 className="text-4xl font-black mb-16 uppercase italic tracking-tighter">
          KAAM KAISE KARTA HAI?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="p-6">
            <span className="text-7xl font-black text-white/5 block mb-4">
              01
            </span>
            <h4 className="text-xl font-bold mb-2">Book Slot</h4>
            <p className="text-slate-500 text-sm">
              Call ya Website se apna time fix karein.
            </p>
          </div>
          <div className="p-6">
            <span className="text-7xl font-black text-white/5 block mb-4">
              02
            </span>
            <h4 className="text-xl font-bold mb-2">Expert Visit</h4>
            <p className="text-slate-500 text-sm">
              Hamara expert aapke ghar pahunchega.
            </p>
          </div>
          <div className="p-6">
            <span className="text-7xl font-black text-white/5 block mb-4">
              03
            </span>
            <h4 className="text-xl font-bold mb-2">Enjoy Shine</h4>
            <p className="text-slate-500 text-sm">
              Aapki car naye jaisi chamak jayegi.
            </p>
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-cyan-600 to-indigo-700 rounded-[40px] p-10 md:p-20 text-center relative overflow-hidden transition-transform hover:scale-[1.01]">
          <div className="absolute top-0 right-0 opacity-10">
            <HiSparkles className="text-[200px]" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-8 uppercase tracking-tight leading-tight">
            Ghar baithe gaadi chamkayein <br className="hidden md:block" /> Aaj
            hi booking karein!
          </h2>
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <a
              href="tel:+919024620476"
              className="bg-white text-black px-8 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-2 hover:bg-slate-100 transition-colors"
            >
              <HiPhone /> Call Now
            </a>
            <a
              href="https://wa.me/919024620476"
              className="bg-[#25D366] text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-2 hover:bg-[#22c35e] transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-10 rounded-[35px] bg-[#0F172A]/40 border border-white/5 backdrop-blur-sm hover:border-cyan-500/30 hover:-translate-y-2 transition-all duration-300">
      <div className="text-4xl mb-6">{icon}</div>
      <h3 className="text-2xl font-black text-white mb-4 tracking-tight">
        {title}
      </h3>
      <p className="text-slate-400 leading-relaxed font-medium">{desc}</p>
    </div>
  );
}
