import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = ["all", "rooms", "dining", "spa", "pool", "exterior", "events"];

const IMAGES = [
  { id: 1, url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80", title: "Infinity Pool at Dusk", category: "pool" },
  { id: 2, url: "https://images.unsplash.com/photo-1540541338537-1220059b8c8d?w=1200&q=80", title: "Coastal Pool View", category: "pool" },
  { id: 3, url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80", title: "Ocean Penthouse", category: "rooms" },
  { id: 4, url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80", title: "Cliffside Suite Interior", category: "rooms" },
  { id: 5, url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80", title: "Deluxe Sea View", category: "rooms" },
  { id: 6, url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80", title: "Il Mare Restaurant", category: "dining" },
  { id: 7, url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80", title: "Sunset Dining", category: "dining" },
  { id: 8, url: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1200&q=80", title: "Aqua Spa Sanctuary", category: "spa" },
  { id: 9, url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80", title: "Spa Terrace", category: "spa" },
  { id: 10, url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80", title: "Amalfi Cliffs at Sunrise", category: "exterior" },
  { id: 11, url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80", title: "Hotel Facade", category: "exterior" },
  { id: 12, url: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80", title: "Grand Ballroom", category: "events" },
  { id: 13, url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=80", title: "Terrace Wedding", category: "events" },
  { id: 14, url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80", title: "Garden Villa Pool", category: "pool" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);

  const filtered = activeCategory === "all"
    ? IMAGES
    : IMAGES.filter((img) => img.category === activeCategory);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{ background: "hsl(var(--background))", minHeight: "100vh", paddingTop: 128, paddingBottom: 80 }}>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto 64px", textAlign: "center" }}>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(36px,6vw,64px)", marginBottom: 20 }}>Gallery</h1>
          <p style={{ color: "hsl(var(--muted-foreground))", fontSize: 17, lineHeight: 1.8 }}>
            Moments captured at Minado Hotel. A visual journey through our spaces.
          </p>
        </div>

        {/* Filter tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, marginBottom: 64 }}>
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              background: "none", cursor: "pointer", padding: "8px 24px",
              fontSize: 11, textTransform: "uppercase", letterSpacing: "0.2em",
              border: activeCategory === cat ? "1px solid hsl(var(--primary))" : "1px solid transparent",
              color: activeCategory === cat ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
              transition: "all 0.2s"
            }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div style={{ columns: "3 300px", gap: 20 }}>
          <AnimatePresence>
            {filtered.map((img, idx) => (
              <motion.div key={img.id} layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: (idx % 10) * 0.05 }}
                onClick={() => setSelectedImage(img.url)}
                style={{ breakInside: "avoid", marginBottom: 20, position: "relative",
                  overflow: "hidden", cursor: "pointer" }}
                className="gallery-item">
                <img src={img.url} alt={img.title}
                  style={{ width: "100%", height: "auto", display: "block",
                    transition: "transform 1s" }} className="gallery-img" />
                <div className="gallery-overlay" style={{
                  position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)",
                  opacity: 0, transition: "opacity 0.4s",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  padding: 24, textAlign: "center"
                }}>
                  <p style={{ color: "white", fontFamily: "var(--font-serif)", letterSpacing: "0.05em", margin: 0 }}>
                    {img.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.97)",
              display: "flex", alignItems: "center", justifyContent: "center",
              padding: 40, cursor: "zoom-out" }}>
            <motion.img initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.4 }}
              src={selectedImage} alt="Enlarged view"
              style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .gallery-item:hover .gallery-img { transform: scale(1.05); }
        .gallery-item:hover .gallery-overlay { opacity: 1 !important; }
      `}</style>
    </motion.div>
  );
}