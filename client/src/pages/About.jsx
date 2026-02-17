import React from "react";
import {
  HiOutlineRocketLaunch,
  HiOutlineUsers,
  HiOutlineCheckBadge,
  HiShieldCheck,
  HiStar,
} from "react-icons/hi2";

export default function About() {
  return (
    <div className="py-10 md:py-20 px-4 max-w-7xl mx-auto">
      {/* --- Heading Section --- */}
      <div className="text-center mb-16">
        <h2 className="text-sm font-black tracking-[0.5em] text-cyan-500 uppercase mb-4">
          Our Story
        </h2>
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">
          REDEFINING{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-600">
            CAR CARE
          </span>
        </h1>
      </div>

      {/* --- Main Content Grid --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 blur-2xl rounded-[40px] opacity-50 transition duration-700"></div>
          <img
            src="https://images.unsplash.com/photo-1552930294-6b595f4c2974?q=80&w=2070&auto=format&fit=crop"
            alt="Our Workshop"
            className="relative rounded-[30px] border border-white/10 grayscale hover:grayscale-0 transition duration-500 w-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <h3 className="text-3xl font-bold text-white tracking-tight">
            Kyun Chune Carwah?
          </h3>
          <p className="text-slate-400 text-lg leading-relaxed">
            ShinyCar Wash ab ban gaya hai{" "}
            <strong className="text-white">Carwah</strong>. Humne dekha ki car
            wash industry mein "Quality" aur "Convenience" ki kami thi. Isliye
            humne technology aur passion ko milakar ek aisi service banayi jo
            aapki car ko sirf saaf nahi, balki restore karti hai.
          </p>
          <div className="pt-6 border-t border-white/5 space-y-4">
            <div className="flex items-center gap-4 text-cyan-400 font-bold italic">
              <HiOutlineCheckBadge className="text-2xl" /> 100% Satisfaction or
              Money Back
            </div>
            <div className="flex items-center gap-4 text-indigo-400 font-bold italic">
              <HiOutlineRocketLaunch className="text-2xl" /> Latest Nano-Tech
              Equipment
            </div>
          </div>
        </div>
      </div>

      {/* --- Expert Team Section (Jo gadi saaf karte hain) --- */}
      <div className="mb-32">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-black text-white uppercase tracking-tighter">
            Hamare Experts
          </h3>
          <p className="text-slate-500 mt-2">
            Professional hands for your premium wheels
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Member 1 */}
          <div className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all">
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-cyan-500 flex-shrink-0">
              <img
                src="https://ui-avatars.com/api/?name=Rahul+K&background=22d3ee&color=000"
                alt="Rahul"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-xl font-bold text-white">Sunil Aadiwal</h4>
                <HiShieldCheck className="text-cyan-400" title="Verified" />
              </div>
              <p className="text-cyan-500 text-xs font-black uppercase tracking-widest mb-2">
                Lead Detailer (8 Yrs Exp.)
              </p>
              <p className="text-slate-400 text-sm italic">
                "Luxury cars ki barikiyaan samajhna meri specialty hai."
              </p>
            </div>
          </div>

          {/* Member 2 */}
          <div className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all">
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-indigo-500 flex-shrink-0">
              <img
                src="https://ui-avatars.com/api/?name=Arjun+S&background=6366f1&color=fff"
                alt="Arjun"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-xl font-bold text-white">Arjun Kumar</h4>
                <HiShieldCheck className="text-cyan-400" title="Verified" />
              </div>
              <p className="text-indigo-400 text-xs font-black uppercase tracking-widest mb-2">
                Interior Specialist
              </p>
              <p className="text-slate-400 text-sm italic">
                "Har corner ko sanitize karke showroom jaisa banana mera kaam
                hai."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- Values Section --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ValueCard
          icon={<HiOutlineUsers />}
          title="Expert Team"
          desc="Hamare professionals trained hain har tarah ki luxury cars ko handle karne ke liye."
        />
        <ValueCard
          icon={<HiOutlineRocketLaunch />}
          title="Fast Service"
          desc="Time ki keemat hum samajhte hain. Express wash within 30-45 minutes."
        />
        <ValueCard
          icon={<HiOutlineCheckBadge />}
          title="Premium Quality"
          desc="Hum wahi products use karte hain jo hum apni khud ki cars ke liye chunte."
        />
      </div>
    </div>
  );
}

function ValueCard({ icon, title, desc }) {
  return (
    <div className="p-8 rounded-[30px] bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all duration-300 group">
      <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-cyan-400 text-3xl mb-6 group-hover:bg-cyan-500 group-hover:text-black transition-all">
        {icon}
      </div>
      <h4 className="text-xl font-bold text-white mb-2 tracking-tight">
        {title}
      </h4>
      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
