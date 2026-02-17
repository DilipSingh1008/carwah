import React from "react";
import {
  HiPhone,
  HiChatBubbleLeftRight,
  HiMapPin,
  HiClock,
} from "react-icons/hi2";

export default function Contact() {
  const contactInfo = [
    {
      icon: <HiPhone />,
      title: "Call Us",
      detail: "+91 9024620476",
      link: "tel:+919024620476",
      color: "text-cyan-400",
    },
    {
      icon: <HiChatBubbleLeftRight />,
      title: "WhatsApp",
      detail: "Chat with Experts",
      link: "https://wa.me/919024620476",
      color: "text-green-400",
    },
    {
      icon: <HiMapPin />,
      title: "Location",
      detail: "New Power House Circle, Jodhpur",
      link: "https://maps.app.goo.gl/vS6LpXvYx7p5x6W8", // Jodhpur location link
      color: "text-indigo-400",
    },
  ];

  return (
    <div className="py-10 md:py-20 lg:py-28 px-4 max-w-7xl mx-auto">
      {/* --- Heading --- */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase">
          Get in <span className="text-[#22D3EE] text-glow">Touch</span>
        </h1>
        <p className="text-slate-400 mt-4 font-medium italic">
          Carwah is just one click away from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* --- LEFT SIDE: Message Form --- */}
        <div className="bg-white/5 p-8 md:p-10 rounded-[40px] border border-white/5 relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-3xl rounded-full"></div>

          <h3 className="text-2xl font-bold text-white mb-8">Send a Message</h3>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-cyan-500 outline-none transition-all"
              />
              <input
                type="text"
                placeholder="Phone Number"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-cyan-500 outline-none transition-all"
              />
            </div>
            <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-slate-400 focus:border-cyan-500 outline-none transition-all">
              <option>Select Service</option>
              <option>Deep Clean Wash</option>
              <option>Interior Detailing</option>
              <option>Ceramic Coating</option>
            </select>
            <textarea
              rows="4"
              placeholder="Your Message..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-cyan-500 outline-none transition-all"
            ></textarea>

            <button
              type="button"
              className="w-full bg-cyan-500 text-black font-black py-5 rounded-2xl hover:bg-cyan-400 transition-all uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(34,211,238,0.2)]"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* --- RIGHT SIDE: Quick Contact & Map --- */}
        <div className="space-y-8">
          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {contactInfo.map((info, i) => (
              <a
                key={i}
                href={info.link}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/5 hover:border-cyan-500/30 transition-all group"
              >
                <div
                  className={`text-3xl ${info.color} group-hover:scale-110 transition-transform`}
                >
                  {info.icon}
                </div>
                <div>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                    {info.title}
                  </p>
                  <p className="text-white font-bold text-lg tracking-tight">
                    {info.detail}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* --- GOOGLE MAP EMBED --- */}
          <div className="relative h-72 md:h-80 w-full rounded-[40px] overflow-hidden border border-white/10 shadow-2xl bg-white/5">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3577.6322986423985!2d72.9922244754179!3d26.27361737703348!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39418c1566378e91%3A0x6a0c5b7c0f16279e!2sNew%20Power%20House%20Circle%2C%20Jodhpur!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter:
                  "invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)",
              }} // Dark mode map effect
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Business Hours */}
          <div className="flex items-center justify-between p-6 bg-cyan-500/5 border border-cyan-500/10 rounded-3xl">
            <div className="flex items-center gap-3">
              <HiClock className="text-cyan-400 text-xl" />
              <span className="text-slate-300 font-medium">Opening Hours:</span>
            </div>
            <span className="text-white font-bold italic text-sm">
              8:00 AM - 10:00 PM
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
