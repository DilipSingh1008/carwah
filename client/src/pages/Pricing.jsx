import React from "react";
import { HiCheckCircle, HiPhone, HiChatBubbleLeftRight } from "react-icons/hi2";

export default function Pricing() {
  const plans = [
    {
      name: "Daily Routine",
      price: "1000",
      duration: "/Month",
      desc: "Best for regular office goers.",
      features: [
        "Daily Exterior Dusting",
        "Weekly Interior Vacuum",
        "Tyre Cleaning",
        "Doorstep Service",
      ],
      tag: "Best Value",
      color: "border-cyan-500",
    },
    {
      name: "Single Deep Wash",
      price: "350",
      duration: "/One Time",
      desc: "Perfect for special occasions.",
      features: [
        "Full Pressure Foam Wash",
        "Deep Interior Cleaning",
        "Dashboard Polish",
        "Instant Shine",
      ],
      tag: "Popular",
      color: "border-white/10",
    },
    {
      name: "Premium Polish",
      price: "1500",
      duration: "/Wash",
      desc: "Ultimate protection for your paint.",
      features: [
        "Everything in Deep Wash",
        "High-Grade Wax Coating",
        "Engine Bay Cleaning",
        "AC Vent Sanitization",
      ],
      tag: "Luxury",
      color: "border-white/10",
    },
  ];

  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tighter">
          Simple <span className="text-cyan-400">Pricing</span>
        </h1>
        <p className="text-slate-400 font-medium">
          Koi chhupa hua charge nahi. Direct aur saaf baat.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`relative p-8 rounded-3xl bg-white/5 border-2 ${plan.color} flex flex-col`}
          >
            <div className="mb-6">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-3 py-1 rounded-full">
                {plan.tag}
              </span>
              <h3 className="text-2xl font-bold text-white mt-4">
                {plan.name}
              </h3>
              <p className="text-slate-500 text-sm mt-2">{plan.desc}</p>
            </div>

            <div className="mb-8">
              <span className="text-5xl font-black text-white">
                ₹{plan.price}
              </span>
              <span className="text-slate-400 ml-2">{plan.duration}</span>
            </div>

            <ul className="space-y-4 mb-10 flex-grow">
              {plan.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-slate-300"
                >
                  <HiCheckCircle className="text-cyan-500 text-xl" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-3">
              <a
                href="tel:+919024620476"
                className="flex items-center justify-center gap-2 w-full py-4 bg-cyan-500 text-black font-black rounded-xl hover:bg-cyan-400 transition-colors uppercase tracking-widest text-xs"
              >
                <HiPhone /> Call Now
              </a>
              <a
                href="https://wa.me/919024620476"
                className="flex items-center justify-center gap-2 w-full py-4 bg-white/5 text-white font-bold rounded-xl hover:bg-white/10 transition-colors uppercase tracking-widest text-xs border border-white/10"
              >
                <HiChatBubbleLeftRight className="text-green-500" /> WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Info */}
      <div className="mt-12 text-center p-6 bg-white/5 rounded-2xl border border-white/5">
        <p className="text-slate-400 text-sm">
          <strong>Note:</strong> Ek se zyada gaadi hone par 20% Discount milega.
          Hatchback, Sedan aur SUV ke rate mein thoda fark ho sakta hai.
        </p>
      </div>
    </div>
  );
}
