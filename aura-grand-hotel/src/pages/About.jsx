import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

function CountUp({ end, suffix = "", duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.ceil(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const STATS = [
  { value: 48, suffix: "", label: "Sanctuaries" },
  { value: 4.9, suffix: "★", label: "Rating" },
  { value: 94200, suffix: "+", label: "Guests Hosted" },
  { value: 98, suffix: "%", label: "Satisfaction" },
];

const AMENITIES = [
  { id: 1, icon: "~", name: "Infinity Pool", description: "Clifftop infinity pool overlooking the Tyrrhenian Sea — open dawn to midnight." },
  { id: 2, icon: "✦", name: "Aqua Spa", description: "Seven treatment rooms carved into living rock, with seawater thermal pools." },
  { id: 3, icon: "◈", name: "Il Mare Restaurant", description: "Michelin-starred seafood. Produce sourced daily from local fishermen." },
  { id: 4, icon: "○", name: "Sunset Terrace Bar", description: "Handcrafted cocktails, local wines, and one of the finest views in Italy." },
  { id: 5, icon: "⊕", name: "Private Beach Access", description: "A secluded cove accessible only to hotel guests via our private funicular." },
  { id: 6, icon: "◻", name: "Fitness Studio", description: "State-of-the-art equipment with sea views, plus daily yoga on the terrace." },
];

const TESTIMONIALS = [
  { id: 1, guestName: "Isabella Marchetti", guestLocation: "Milan, Italy", rating: 5, comment: "There are hotels, and then there is Minado Hotel. None has made me feel like time simply stopped.", stayDate: "April 2025", roomType: "Ocean Penthouse Suite" },
  { id: 2, guestName: "James Whitmore", guestLocation: "London, UK", rating: 5, comment: "The staff remember our names, our preferred table, the wine we chose on our first visit. That is not hospitality — that is something rarer.", stayDate: "June 2025", roomType: "Cliffside Sea Suite" },
  { id: 3, guestName: "Yuki Tanaka", guestLocation: "Tokyo, Japan", rating: 5, comment: "The spa alone is worth the journey. Floating in the thermal pool while looking at the sea — extraordinary.", stayDate: "May 2025", roomType: "Garden Pool Villa" },
];

export default function About() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{ background: "hsl(var(--background))", minHeight: "100vh", paddingTop: 128, paddingBottom: 80 }}>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>

        {/* Story */}
        <div style={{ maxWidth: 800, margin: "0 auto 128px", textAlign: "center" }}>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(32px,5vw,56px)", marginBottom: 32 }}>
            The Story of Minado Hotel
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            style={{ color: "hsl(var(--muted-foreground))", fontSize: 17, lineHeight: 1.9, display: "flex", flexDirection: "column", gap: 24 }}>
            <p style={{ margin: 0 }}>
              Perched on the sun-drenched cliffs of the Amalfi Coast, Minado Hotel has welcomed discerning travelers since 1952. With 48 meticulously appointed rooms and a Michelin-starred restaurant, we offer an experience that transcends luxury.
            </p>
            <p style={{ margin: 0 }}>
              Every stone, every textile, and every shadow has been considered to create an atmosphere of profound calm. Established in 1952, our property has been a sanctuary for those seeking beauty in silence.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 40,
          borderTop: "1px solid hsl(240 5% 15%)", borderBottom: "1px solid hsl(240 5% 15%)",
          padding: "64px 0", marginBottom: 128, textAlign: "center" }}>
          {STATS.map(({ value, suffix, label }) => (
            <div key={label}>
              <p style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(32px,4vw,48px)",
                color: "hsl(var(--primary))", margin: "0 0 8px" }}>
                <CountUp end={value} suffix={suffix} />
              </p>
              <p style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em",
                color: "hsl(var(--muted-foreground))", margin: 0 }}>
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* Amenities */}
        <div style={{ marginBottom: 128 }}>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 36, textAlign: "center", marginBottom: 64 }}>
            The Experience
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40 }}>
            {AMENITIES.map((amenity, idx) => (
              <motion.div key={amenity.id}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: idx * 0.1 }}
                style={{ border: "1px solid hsl(240 5% 15%)", padding: 32,
                  transition: "border-color 0.2s" }}
                className="amenity-card">
                <div style={{ fontSize: 28, color: "hsl(var(--primary))", marginBottom: 24 }}>{amenity.icon}</div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 20, marginBottom: 16 }}>{amenity.name}</h3>
                <p style={{ color: "hsl(var(--muted-foreground))", fontSize: 14, lineHeight: 1.8, margin: 0 }}>
                  {amenity.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 36, textAlign: "center", marginBottom: 64 }}>Voices</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 }}>
            {TESTIMONIALS.map((t, idx) => (
              <motion.div key={t.id}
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                viewport={{ once: true }} transition={{ duration: 0.8, delay: idx * 0.2 }}
                style={{ background: "hsl(240 5% 10% / 0.5)", padding: 32 }}>
                <div style={{ color: "hsl(var(--primary))", fontSize: 14, marginBottom: 16 }}>
                  {"★".repeat(t.rating)}
                </div>
                <p style={{ color: "hsl(var(--muted-foreground))", fontStyle: "italic",
                  fontFamily: "var(--font-serif)", lineHeight: 1.8, marginBottom: 24 }}>
                  "{t.comment}"
                </p>
                <p style={{ textTransform: "uppercase", letterSpacing: "0.15em", fontSize: 11,
                  fontWeight: 600, margin: "0 0 4px" }}>
                  {t.guestName}
                </p>
                <p style={{ color: "hsl(var(--muted-foreground))", fontSize: 12, margin: 0 }}>
                  {t.roomType} • {t.stayDate}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .amenity-card:hover { border-color: hsl(var(--primary) / 0.5) !important; }
        @media (max-width: 768px) {
          div[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </motion.div>
  );
}