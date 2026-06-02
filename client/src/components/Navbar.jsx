import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen]       = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const location                  = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { to: "/",            label: "Home" },
    { to: "/data-info",   label: "Data Info" },
    { to: "/prediction",  label: "Prediction" },
    { to: "/visualization", label: "Visualization" },
    { to: "/database",    label: "Database" },
    { to: "/contact",     label: "Contact" },
    { to: "/FAQ",         label: "FAQ" },
  ];

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 50,
      background: scrolled ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.85)",
      backdropFilter: "blur(16px)",
      borderBottom: "1px solid #ede9fe",
      boxShadow: scrolled ? "0 4px 24px rgba(167,139,250,0.12)" : "none",
      transition: "all 0.3s ease",
      height: "70px",
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

        {/* Logo */}
        <Link to="/" onClick={closeMenu} style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "42px", height: "42px", borderRadius: "12px",
            background: "linear-gradient(135deg, #a78bfa, #34d399)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 14px rgba(167,139,250,0.4)",
            fontSize: "18px", color: "white", fontWeight: 900,
          }}>✦</div>
          <span style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "1.4rem", fontWeight: 700,
            background: "linear-gradient(135deg, #7c3aed, #059669)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>SugarSense</span>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }} className="hidden 850px:flex">
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to} style={{
              textDecoration: "none",
              padding: "8px 14px",
              borderRadius: "10px",
              fontSize: "0.9rem",
              fontWeight: location.pathname === to ? 700 : 500,
              color: location.pathname === to ? "#7c3aed" : "#4b5563",
              background: location.pathname === to ? "#f0ebff" : "transparent",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={e => { if(location.pathname !== to){ e.target.style.background="#f9f7ff"; e.target.style.color="#7c3aed"; }}}
            onMouseLeave={e => { if(location.pathname !== to){ e.target.style.background="transparent"; e.target.style.color="#4b5563"; }}}
            >{label}</Link>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setIsOpen(!isOpen)} className="850px:hidden"
          style={{ background: "none", border: "none", cursor: "pointer", color: "#7c3aed", fontSize: "1.4rem" }}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div style={{
          position: "fixed", top: "70px", left: 0, right: 0, bottom: 0,
          background: "rgba(255,255,255,0.98)", backdropFilter: "blur(20px)",
          zIndex: 49, padding: "24px", display: "flex", flexDirection: "column", gap: "8px",
        }} className="850px:hidden">
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to} onClick={closeMenu} style={{
              textDecoration: "none", padding: "14px 20px", borderRadius: "12px",
              fontSize: "1.1rem", fontWeight: 600,
              color: location.pathname === to ? "#7c3aed" : "#374151",
              background: location.pathname === to ? "#f0ebff" : "transparent",
              borderLeft: location.pathname === to ? "3px solid #a78bfa" : "3px solid transparent",
            }}>{label}</Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
