import { motion } from "framer-motion";
import { Link } from "wouter";

// Replace with your actual API data or static data
const HOTEL = {
  tagline: "Where the ocean meets extraordinary",
  description: "Perched on the sun-drenched cliffs of the Amalfi Coast, Minado Hotel has welcomed discerning travelers since 1952. With 48 meticulously appointed rooms and a Michelin-starred restaurant, we offer an experience that transcends luxury.",
};

const ROOMS = [
  { id: 1, name: "Ocean Penthouse Suite", type: "penthouse", pricePerNight: 2800, imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80" },
  { id: 2, name: "Cliffside Sea Suite", type: "suite", pricePerNight: 1400, imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80" },
];

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}>

      {/* Hero */}
      <section style={{ position: "relative", height: "100dvh", display: "flex",
        alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80"
            alt="Minado Hotel" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)" }} />
        </div>

        <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 24px", maxWidth: 900 }}>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            style={{ color: "hsl(var(--primary))", textTransform: "uppercase",
              letterSpacing: "0.3em", fontSize: 13, marginBottom: 24 }}>
            {HOTEL.tagline}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1 }}
            style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(48px, 10vw, 96px)",
              color: "white", margin: "0 0 40px", lineHeight: 1.1 }}>
            A Private World
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
            <Link href="/booking" style={{
              display: "inline-block", background: "hsl(var(--primary))",
              color: "hsl(var(--primary-foreground))", padding: "18px 48px",
              textTransform: "uppercase", letterSpacing: "0.2em", fontSize: 13,
              textDecoration: "none", transition: "opacity 0.2s"
            }}>
              Reserve Your Stay
            </Link>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.5)" }}>
          <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.3em" }}>Scroll</span>
          <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)" }} />
        </motion.div>
      </section>

      {/* Intro */}
      <section style={{ padding: "128px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(28px, 5vw, 48px)",
            marginBottom: 32, lineHeight: 1.3 }}>
            Step Into The Unhurried.
          </h2>
          <p style={{ color: "hsl(var(--muted-foreground))", fontSize: 18, lineHeight: 1.9 }}>
            {HOTEL.description}
          </p>
        </div>
      </section>

      {/* Featured Rooms */}
      <section style={{ padding: "80px 24px", background: "hsl(240 5% 10% / 0.3)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64 }}>
            <div>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 36, marginBottom: 12 }}>Accommodations</h2>
              <p style={{ color: "hsl(var(--muted-foreground))", fontSize: 15 }}>
                Sanctuaries designed for rest and renewal.
              </p>
            </div>
            <Link href="/rooms" style={{ color: "hsl(var(--primary))", textTransform: "uppercase",
              letterSpacing: "0.2em", fontSize: 12, textDecoration: "none" }}>
              View All Suites
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32 }}>
            {ROOMS.map((room) => (
              <Link key={room.id} href={`/booking?room=${room.id}`} style={{ textDecoration: "none" }}>
                <div style={{ position: "relative", height: "60vh", overflow: "hidden", cursor: "pointer" }}
                  className="room-card">
                  <img src={room.imageUrl} alt={room.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover",
                      transition: "transform 1s", }} className="room-img" />
                  <div style={{ position: "absolute", inset: 0,
                    background: "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.1), transparent)" }} />
                  <div style={{ position: "absolute", bottom: 0, left: 0, padding: 32, width: "100%" }}>
                    <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 28, color: "white", margin: "0 0 8px" }}>
                      {room.name}
                    </h3>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <p style={{ color: "rgba(255,255,255,0.7)", textTransform: "capitalize",
                        letterSpacing: "0.2em", fontSize: 12, margin: 0 }}>
                        {room.type}
                      </p>
                      <p style={{ color: "hsl(var(--primary))", fontFamily: "var(--font-serif)",
                        fontStyle: "italic", margin: 0 }}>
                        ${room.pricePerNight} <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, fontStyle: "normal" }}>/ night</span>
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .room-card:hover .room-img { transform: scale(1.05); }
      `}</style>
    </motion.div>
  );
}