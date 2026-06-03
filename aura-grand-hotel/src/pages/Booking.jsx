import { useState, useMemo } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";

const ROOMS = [
  {
    id: 1,
    name: "Ocean Penthouse Suite",
    type: "penthouse",
    pricePerNight: 2800,
    capacity: 4,
    size: "320 sqm",
    description: "The pinnacle of luxury â€” wraparound terrace, private plunge pool.",
    imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
  },
  {
    id: 2,
    name: "Cliffside Sea Suite",
    type: "suite",
    pricePerNight: 1400,
    capacity: 2,
    size: "120 sqm",
    description: "Panoramic sea views, deep-soak bathtub against a floor-to-ceiling ocean window.",
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
  },
  {
    id: 3,
    name: "Garden Pool Villa",
    type: "suite",
    pricePerNight: 1850,
    capacity: 3,
    size: "180 sqm",
    description: "Private infinity pool and lemon grove views in a walled garden sanctuary.",
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
  },
  {
    id: 4,
    name: "Deluxe Sea View Room",
    type: "deluxe",
    pricePerNight: 680,
    capacity: 2,
    size: "55 sqm",
    description: "Italian linen, handcrafted ceramics, sea-facing balcony.",
    imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
  },
  {
    id: 5,
    name: "Classic Courtyard Room",
    type: "standard",
    pricePerNight: 380,
    capacity: 2,
    size: "38 sqm",
    description: "Whitewashed walls, terracotta floors, a serene interior courtyard.",
    imageUrl: "https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800&q=80",
  },
];

function diffDays(d1, d2) {
  if (!d1 || !d2) return 0;
  return Math.max(0, Math.round((new Date(d2) - new Date(d1)) / 86400000));
}

export default function Booking() {
  const params = new URLSearchParams(window.location.search);

  const [form, setForm] = useState({
    roomId: params.get("room") ? Number(params.get("room")) : "",
    guestName: "",
    guestEmail: "",
    guestPhone: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    specialRequests: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successId, setSuccessId] = useState(null);

  const selectedRoom = ROOMS.find((r) => r.id === Number(form.roomId));

  const pricing = useMemo(() => {
    if (!selectedRoom || !form.checkIn || !form.checkOut) return null;
    const nights = diffDays(form.checkIn, form.checkOut);
    if (nights <= 0) return null;
    return { nights, total: nights * selectedRoom.pricePerNight };
  }, [selectedRoom, form.checkIn, form.checkOut]);

  function validate() {
    const e = {};
    if (!form.roomId) e.roomId = "Please select a room.";
    if (!form.guestName || form.guestName.length < 2) e.guestName = "Name must be at least 2 characters.";
    if (!form.guestEmail || !/\S+@\S+\.\S+/.test(form.guestEmail)) e.guestEmail = "Please enter a valid email.";
    if (!form.checkIn) e.checkIn = "Check-in date is required.";
    if (!form.checkOut) e.checkOut = "Check-out date is required.";
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn)
      e.checkOut = "Check-out must be after check-in.";
    return e;
  }

  async function handleSubmit(e) {
  e.preventDefault();
  const errs = validate();
  if (Object.keys(errs).length > 0) {
    setErrors(errs);
    return;
  }
  setErrors({});
  setLoading(true);
````
  // Simulated booking â€” no backend needed
  setTimeout(() => {
    setSuccessId(Math.floor(Math.random() * 9000) + 1000);
    setLoading(false);``
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 1200);
}

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const inputStyle = {
    width: "100%",
    height: 48,
    background: "hsl(240 10% 4%)",
    border: "1px solid hsl(240 5% 20%)",
    color: "hsl(45 20% 90%)",
    padding: "0 16px",
    fontSize: 15,
    boxSizing: "border-box",
    fontFamily: "Inter, sans-serif",
    outline: "none",
  };

  const labelStyle = {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: "0.2em",
    color: "hsl(45 10% 60%)",
    display: "block",
    marginBottom: 8,
  };

  const errorStyle = {
    color: "hsl(0 50% 60%)",
    fontSize: 12,
    marginTop: 6,
  };

  const sectionStyle = {
    background: "hsl(240 10% 6%)",
    padding: 32,
    border: "1px solid hsl(240 5% 15%)",
    marginBottom: 24,
  };

  // --- Success screen ---
  if (successId) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          background: "hsl(240 10% 4%)",
          minHeight: "100vh",
          paddingTop: 128,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ maxWidth: 480, padding: "0 24px", textAlign: "center" }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: "hsl(35 60% 50% / 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 32px",
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                background: "hsl(35 60% 50%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "hsl(240 10% 4%)",
                fontSize: 20,
              }}
            >
              âœ“
            </div>
          </div>

          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 36,
              marginBottom: 16,
              color: "hsl(45 20% 90%)",
            }}
          >
            Reservation Confirmed
          </h1>

          <p
            style={{
              color: "hsl(45 10% 60%)",
              fontSize: 17,
              lineHeight: 1.8,
              marginBottom: 32,
            }}
          >
            Your stay at Minado Hotel has been secured. We look forward to
            welcoming you to our sanctuary.
          </p>

          <div
            style={{
              background: "hsl(240 5% 10%)",
              padding: 32,
              marginBottom: 40,
              border: "1px solid hsl(240 5% 20%)",
            }}
          >
            <p
              style={{
                fontSize: 10,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "hsl(45 10% 60%)",
                marginBottom: 8,
                margin: "0 0 8px",
              }}
            >
              Confirmation Number
            </p>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 24,
                color: "hsl(35 60% 50%)",
                letterSpacing: "0.2em",
                margin: 0,
              }}
            >
              AG-{10000 + successId}
            </p>
          </div>

          <Link
            href="/"
            style={{
              display: "inline-block",
              padding: "14px 40px",
              border: "1px solid hsl(240 5% 25%)",
              color: "hsl(45 20% 90%)",
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              fontSize: 12,
              textDecoration: "none",
            }}
          >
            Return to Home
          </Link>
        </div>
      </motion.div>
    );
  }

  // --- Booking form ---
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        background: "hsl(240 10% 4%)",
        minHeight: "100vh",
        paddingTop: 128,
        paddingBottom: 80,
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(32px, 5vw, 48px)",
              marginBottom: 12,
              color: "hsl(45 20% 90%)",
            }}
          >
            Reserve Your Stay
          </h1>
          <p style={{ color: "hsl(45 10% 60%)" }}>
            Select your sanctuary and preferred dates.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Room Selection */}
          <div style={sectionStyle}>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 24,
                marginBottom: 24,
                color: "hsl(45 20% 90%)",
              }}
            >
              Accommodation
            </h3>

            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Select a Room</label>
              <select
                value={form.roomId}
                onChange={set("roomId")}
                style={{ ...inputStyle, height: 56 }}
              >
                <option value="">Choose your sanctuary</option>
                {ROOMS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} â€” ${r.pricePerNight} / night
                  </option>
                ))}
              </select>
              {errors.roomId && <p style={errorStyle}>{errors.roomId}</p>}
            </div>

            {selectedRoom && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                style={{
                  display: "flex",
                  gap: 24,
                  marginTop: 24,
                  flexWrap: "wrap",
                }}
              >
                <img
                  src={selectedRoom.imageUrl}
                  alt={selectedRoom.name}
                  style={{
                    width: 192,
                    height: 128,
                    objectFit: "cover",
                    border: "1px solid hsl(240 5% 15%)",
                  }}
                />
                <div style={{ flex: 1, minWidth: 200 }}>
                  <p
                    style={{
                      color: "hsl(35 60% 50%)",
                      fontSize: 10,
                      textTransform: "uppercase",
                      letterSpacing: "0.2em",
                      marginBottom: 8,
                    }}
                  >
                    {selectedRoom.type}
                  </p>
                  <p
                    style={{
                      color: "hsl(45 10% 60%)",
                      fontSize: 14,
                      lineHeight: 1.8,
                      marginBottom: 12,
                    }}
                  >
                    {selectedRoom.description}
                  </p>
                  <p
                    style={{
                      fontSize: 11,
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                      color: "hsl(45 10% 60%)",
                    }}
                  >
                    Max {selectedRoom.capacity} Guests â€¢ {selectedRoom.size}
                  </p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Stay Details */}
          <div style={sectionStyle}>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 24,
                marginBottom: 24,
                color: "hsl(45 20% 90%)",
              }}
            >
              Stay Details
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              <div>
                <label style={labelStyle}>Check-in Date</label>
                <input
                  type="date"
                  value={form.checkIn}
                  onChange={set("checkIn")}
                  min={new Date().toISOString().split("T")[0]}
                  style={inputStyle}
                />
                {errors.checkIn && <p style={errorStyle}>{errors.checkIn}</p>}
              </div>

              <div>
                <label style={labelStyle}>Check-out Date</label>
                <input
                  type="date"
                  value={form.checkOut}
                  onChange={set("checkOut")}
                  min={form.checkIn || new Date().toISOString().split("T")[0]}
                  style={inputStyle}
                />
                {errors.checkOut && <p style={errorStyle}>{errors.checkOut}</p>}
              </div>

              <div style={{ gridColumn: "span 2" }}>
                <label style={labelStyle}>Number of Guests</label>
                <select
                  value={form.guests}
                  onChange={set("guests")}
                  style={{ ...inputStyle, height: 48 }}
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Guest Information */}
          <div style={sectionStyle}>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 24,
                marginBottom: 24,
                color: "hsl(45 20% 90%)",
              }}
            >
              Guest Information
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              <div>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  value={form.guestName}
                  onChange={set("guestName")}
                  placeholder="John Doe"
                  style={inputStyle}
                />
                {errors.guestName && (
                  <p style={errorStyle}>{errors.guestName}</p>
                )}
              </div>

              <div>
                <label style={labelStyle}>Email Address</label>
                <input
                  type="email"
                  value={form.guestEmail}
                  onChange={set("guestEmail")}
                  placeholder="john@example.com"
                  style={inputStyle}
                />
                {errors.guestEmail && (
                  <p style={errorStyle}>{errors.guestEmail}</p>
                )}
              </div>

              <div style={{ gridColumn: "span 2" }}>
                <label style={labelStyle}>Phone Number (Optional)</label>
                <input
                  type="tel"
                  value={form.guestPhone}
                  onChange={set("guestPhone")}
                  placeholder="+1 (555) 000-0000"
                  style={inputStyle}
                />
              </div>

              <div style={{ gridColumn: "span 2" }}>
                <label style={labelStyle}>Special Requests (Optional)</label>
                <textarea
                  value={form.specialRequests}
                  onChange={set("specialRequests")}
                  placeholder="Dietary requirements, special occasions..."
                  style={{
                    ...inputStyle,
                    height: 120,
                    padding: "12px 16px",
                    resize: "none",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Total & Submit */}
          <div
            style={{
              borderTop: "1px solid hsl(240 5% 15%)",
              paddingTop: 32,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 24,
            }}
          >
            <div>
              {pricing ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <p
                    style={{
                      fontSize: 11,
                      textTransform: "uppercase",
                      letterSpacing: "0.2em",
                      color: "hsl(45 10% 60%)",
                      margin: "0 0 8px",
                    }}
                  >
                    Total for {pricing.nights}{" "}
                    {pricing.nights === 1 ? "night" : "nights"}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 40,
                      color: "hsl(35 60% 50%)",
                      margin: 0,
                    }}
                  >
                    ${pricing.total.toLocaleString()}
                  </p>
                </motion.div>
              ) : (
                <p
                  style={{
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                    color: "hsl(45 10% 60%)",
                  }}
                >
                  Select room and dates to see total
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || !pricing}
              style={{
                background: loading || !pricing
                  ? "hsl(35 60% 35%)"
                  : "hsl(35 60% 50%)",
                color: "hsl(240 10% 4%)",
                border: "none",
                padding: "18px 48px",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                cursor: loading || !pricing ? "not-allowed" : "pointer",
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                transition: "background 0.2s",
              }}
            >
              {loading ? "Processing..." : "Complete Reservation"}
            </button>
          </div>

          {errors.submit && (
            <p style={{ ...errorStyle, marginTop: 16 }}>{errors.submit}</p>
          )}
        </form>
      </div>

      <style>{`
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(0.7);
          cursor: pointer;
        }
        select option {
          background: hsl(240 10% 8%);
          color: hsl(45 20% 90%);
        }
        input::placeholder, textarea::placeholder {
          color: hsl(45 10% 40%);
        }
        @media (max-width: 600px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </motion.div>
  );
}

