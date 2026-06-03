import { motion } from "framer-motion";
import { Link } from "wouter";

const ROOMS = [
  {
    id: 1, name: "Ocean Penthouse Suite", type: "penthouse", pricePerNight: 2800,
    size: "320 sqm", bedType: "Emperor King", capacity: 4, available: true,
    description: "The pinnacle of luxury — a two-story private penthouse with a wraparound terrace overlooking the Tyrrhenian Sea.",
    imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
  },
  {
    id: 2, name: "Cliffside Sea Suite", type: "suite", pricePerNight: 1400,
    size: "120 sqm", bedType: "King", capacity: 2, available: true,
    description: "Suspended above the Amalfi cliffs with panoramic sea views. Deep-soak bathtub set against a floor-to-ceiling ocean window.",
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
  },
  {
    id: 3, name: "Garden Pool Villa", type: "suite", pricePerNight: 1850,
    size: "180 sqm", bedType: "King", capacity: 3, available: true,
    description: "A private garden sanctuary with a sun-drenched terrace, infinity-edge pool, and lemon grove views.",
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
  },
  {
    id: 4, name: "Deluxe Sea View Room", type: "deluxe", pricePerNight: 680,
    size: "55 sqm", bedType: "King", capacity: 2, available: true,
    description: "Italian linen, handcrafted ceramics, and hand-knotted rugs speak the language of the coast quietly and confidently.",
    imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
  },
  {
    id: 5, name: "Classic Courtyard Room", type: "standard", pricePerNight: 380,
    size: "38 sqm", bedType: "Queen", capacity: 2, available: true,
    description: "Opening to a sun-dappled interior courtyard. Whitewashed walls, terracotta floors, and handmade linens.",
    imageUrl: "https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=1200&q=80",
  },
  {
    id: 6, name: "Terrace Twin Room", type: "standard", pricePerNight: 420,
    size: "44 sqm", bedType: "Twin Queen", capacity: 3, available: false,
    description: "Two queen beds and a shared terrace framed by bougainvillea. Light floods in at all hours.",
    imageUrl: "https://images.unsplash.com/photo-1587985064135-0366536eab42?w=1200&q=80",
  },
];

export default function Rooms() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{ background: "hsl(var(--background))", minHeight: "100vh", paddingTop: 128, paddingBottom: 80 }}>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto 80px", textAlign: "center" }}>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(36px,6vw,64px)", marginBottom: 24 }}>
            Accommodations
          </h1>
          <p style={{ color: "hsl(var(--muted-foreground))", fontSize: 17, lineHeight: 1.8 }}>
            Every room at Minado Hotel is a study in restrained luxury. Dark rich woods,
            warm amber lighting, and expansive views of the Mediterranean.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: 48 }}>
          {ROOMS.map((room, idx) => (
            <motion.div key={room.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              style={{ display: "flex", flexDirection: "column" }}
              className="room-card-wrap">

              <div style={{ position: "relative", height: "55vh", overflow: "hidden", marginBottom: 24 }}>
                <img src={room.imageUrl} alt={room.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover",
                    transition: "transform 1s" }} className="room-thumb" />
                {!room.available && (
                  <div style={{ position: "absolute", top: 16, right: 16,
                    background: "rgba(9,9,16,0.9)", color: "hsl(var(--muted-foreground))",
                    fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em", padding: "6px 12px" }}>
                    Unavailable
                  </div>
                )}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div>
                  <span style={{ color: "hsl(var(--primary))", fontSize: 10,
                    textTransform: "uppercase", letterSpacing: "0.2em", display: "block", marginBottom: 6 }}>
                    {room.type}
                  </span>
                  <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 24, margin: 0 }}>{room.name}</h2>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 22 }}>
                    ${room.pricePerNight}
                  </span>
                  <br />
                  <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em",
                    color: "hsl(var(--muted-foreground))" }}>per night</span>
                </div>
              </div>

              <p style={{ color: "hsl(var(--muted-foreground))", fontSize: 14, lineHeight: 1.8,
                marginBottom: 24, flex: 1 }}>
                {room.description}
              </p>

              <div style={{ display: "flex", gap: 16, fontSize: 11, textTransform: "uppercase",
                letterSpacing: "0.15em", color: "hsl(var(--muted-foreground))", marginBottom: 24 }}>
                <span>{room.size}</span>
                <span>•</span>
                <span>{room.bedType}</span>
                <span>•</span>
                <span>Up to {room.capacity} Guests</span>
              </div>

              <Link href={`/booking?room=${room.id}`} style={{
                display: "block", textAlign: "center", padding: "14px",
                background: "hsl(var(--secondary))", color: "hsl(var(--secondary-foreground))",
                textTransform: "uppercase", letterSpacing: "0.2em", fontSize: 12,
                textDecoration: "none", transition: "background 0.2s, color 0.2s" }}
                className="reserve-btn">
                Reserve
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .room-card-wrap:hover .room-thumb { transform: scale(1.05); }
        .reserve-btn:hover { background: hsl(var(--primary)); color: hsl(var(--primary-foreground)); }
      `}</style>
    </motion.div>
  );
}