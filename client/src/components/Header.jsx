import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Background scroll lock
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";
  }, [isMenuOpen]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Pricing", path: "/pricing" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[120] transition-all duration-300 ${
          isScrolled || isMenuOpen
            ? "bg-[#020617]/95 backdrop-blur-md border-b border-white/10 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* --- LOGO --- */}
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-3 relative z-[130]"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <span className="text-black font-black text-xl">W</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-black tracking-tighter text-white leading-none">
                CAR<span className="text-cyan-400">WAH</span>
              </h1>
              <span className="text-[8px] font-bold tracking-[0.3em] text-blue-400 uppercase">
                Premium Care
              </span>
            </div>
          </Link>

          {/* --- DESKTOP NAV --- */}
          <nav className="hidden md:block">
            <ul className="flex gap-8 items-center">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className={`text-[11px] font-black tracking-widest uppercase transition-all ${
                      location.pathname === link.path
                        ? "text-cyan-400"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="px-6 py-2.5 bg-cyan-500 text-black font-black text-[10px] uppercase tracking-wider rounded-full hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20"
                >
                  Book Now
                </Link>
              </li>
            </ul>
          </nav>

          {/* --- MOBILE TOGGLE BUTTON --- */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative z-[130] text-3xl text-cyan-400 p-2 bg-white/5 rounded-xl border border-white/10"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </header>

      {/* --- MOBILE MENU OVERLAY --- */}
      <div
        className={`fixed inset-0 bg-[#020617] z-[110] flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          isMenuOpen
            ? "translate-y-0 opacity-100 visible"
            : "-translate-y-full opacity-0 invisible"
        }`}
      >
        {/* Background Decoration */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full"></div>

        <nav className="relative z-10 w-full px-10">
          <ul className="flex flex-col items-center gap-6">
            {navLinks.map((link, i) => (
              <li
                key={link.name}
                className={`transition-all duration-500 transform ${
                  isMenuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <Link
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-4xl font-black tracking-tighter uppercase ${
                    location.pathname === link.path
                      ? "text-cyan-400 italic"
                      : "text-white/40 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}

            <li
              className={`mt-6 transition-all duration-500 transform ${
                isMenuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${navLinks.length * 100}ms` }}
            >
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="inline-block px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-cyan-500/20"
              >
                Book Service
              </Link>
            </li>
          </ul>
        </nav>

        {/* Bottom Contact Info in Menu */}
        <div className="absolute bottom-10 text-center">
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-2">
            Need Help?
          </p>
          <p className="text-white font-bold">+91 9024620476</p>
        </div>
      </div>
    </>
  );
}
