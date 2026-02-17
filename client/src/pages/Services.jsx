import React from "react";
import ServiceCard from "../components/ServiceCard";
import {
  HiOutlineSparkles,
  HiOutlineBeaker,
  HiOutlineShieldCheck,
} from "react-icons/hi2";

export default function Services() {
  const services = [
    {
      title: "Exterior Elite Wash",
      description:
        "Nano-foam technology se aapki car ki body ko milta hai showroom jaisa glow bina scratches ke.",
      icon: <HiOutlineSparkles className="text-cyan-400" />,
    },
    {
      title: "Interior Detailing",
      description:
        "Deep vacuuming aur eco-friendly chemicals ka use kar ke har ek corner ko sanitize aur fresh banate hain.",
      icon: <HiOutlineBeaker className="text-indigo-400" />,
    },
    {
      title: "Shield & Polish",
      description:
        "Ceramic coating aur high-grade wax jo aapki car ko UV rays aur dhool se mahino tak bachaye rakhta hai.",
      icon: <HiOutlineShieldCheck className="text-emerald-400" />,
    },
  ];

  return (
    <div className="py-10 md:py-20">
      {/* --- Section Heading --- */}
      <div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="text-center mb-16 md:mb-24"
      >
        <h2 className="text-xs font-black tracking-[0.6em] text-cyan-500 uppercase mb-4">
          World Class Tech
        </h2>
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase">
          OUR{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-600">
            SERVICES
          </span>
        </h1>
        <p className="text-slate-400 mt-6 max-w-2xl mx-auto text-lg font-medium italic">
          Sirf wash nahi, hum dete hain aapki car ko ek naya janam. Choose your
          treatment.
        </p>
      </div>

      {/* --- Services Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 sm:px-10 lg:px-20 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            description={service.description}
            icon={service.icon}
            delay={index * 0.1} // Staggered entry
          />
        ))}
      </div>

      {/* --- New Gen CTA --- */}
      <div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-32 p-10 md:p-20 rounded-[50px] bg-gradient-to-br from-[#0F172A] to-[#020617] border border-cyan-500/20 text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] pointer-events-none"></div>
        <h2 className="text-3xl md:text-5xl font-black text-white mb-8 tracking-tight">
          Kyun wait kar rahe ho?
        </h2>
        <a
          href="tel:+919799526124"
          className="px-12 py-5 bg-cyan-500 text-black font-black rounded-2xl shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:scale-110 transition-transform uppercase tracking-widest"
        >
          Book Your Slot Now
        </a>
      </div>
    </div>
  );
}
