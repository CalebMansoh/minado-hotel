import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const isHome = location === "/";
  const scrolled = isHome && !isScrolled;

  const links = [
    { href: "/rooms", label: "Accommodations" },
    { href: "/gallery", label: "Gallery" },
    { href: "/about", label: "The Experience" },
  ];

  return (
    <motion.header
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        transition: "background 0.5s",
        background: scrolled ? "transparent" : "rgba(9,9,16,0.8)",
        backdropFilter: scrolled ? "none" : "blur(12px)",
        borderBottom: scrolled ? "none" : "1px solid hsl(240 5% 15%)",
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div style={{
        maxWidth: 1280, margin: "0 auto", padding: "0 24px",
        height: 96, display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <Link href="/" style={{
          fontFamily: "var(--font-serif)", fontSize: 22,
          letterSpacing: "0.2em", textTransform: "uppercase",
          color: scrolled ? "white" : "hsl(var(--foreground))",
          textDecoration: "none"
        }}>
          MINADO HOTEL
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: 40 }} className="desktop-nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href} style={{
              fontSize: 12, textTransform: "uppercase", letterSpacing: "0.2em",
              textDecoration: "none", transition: "color 0.2s",
              color: location === link.href
                ? "hsl(var(--primary))"
                : scrolled ? "white" : "hsl(var(--foreground))"
            }}>
              {link.label}
            </Link>
          ))}
          <Link href="/booking" style={{
            border: "1px solid hsl(var(--primary))",
            color: "hsl(var(--primary))",
            padding: "8px 28px", fontSize: 11, textTransform: "uppercase",
            letterSpacing: "0.2em", textDecoration: "none",
            transition: "background 0.2s, color 0.2s"
          }}>
            Reserve
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          style={{ background: "none", border: "none", cursor: "pointer",
            color: scrolled ? "white" : "hsl(var(--foreground))", display: "none" }}
          className="mobile-menu-btn"
        >
          ☰
        </button>
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            style={{
              position: "fixed", inset: 0, zIndex: 100,
              background: "rgba(9,9,16,0.97)", backdropFilter: "blur(20px)",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"
            }}
          >
            <button onClick={() => setMobileMenuOpen(false)}
              style={{ position: "absolute", top: 32, right: 24, background: "none", border: "none",
                cursor: "pointer", color: "hsl(var(--foreground))", fontSize: 28 }}>
              ✕
            </button>
            <nav style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 32 }}>
              {links.map((link) => (
                <Link key={link.href} href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ fontFamily: "var(--font-serif)", fontSize: 32, letterSpacing: "0.1em",
                    color: "hsl(var(--foreground))", textDecoration: "none" }}>
                  {link.label}
                </Link>
              ))}
              <Link href="/booking" onClick={() => setMobileMenuOpen(false)}
                style={{ marginTop: 24, background: "hsl(var(--primary))",
                  color: "hsl(var(--primary-foreground))", padding: "14px 40px",
                  fontSize: 12, textTransform: "uppercase", letterSpacing: "0.2em",
                  textDecoration: "none" }}>
                Reserve Your Stay
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </motion.header>
  );
}