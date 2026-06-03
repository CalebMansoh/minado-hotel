import { Link } from "wouter";

const hotelInfo = {
  name: "Minado Hotel",
  tagline: "Where the ocean meets extraordinary",
  address: "Via Positano 1, Ravello, Amalfi Coast, Italy",
  phone: "+39 089 857 000",
  email: "reservations@auragrandhotel.com",
};

export function Footer() {
  return (
    <footer style={{
      background: "hsl(var(--background))",
      borderTop: "1px solid hsl(240 5% 15%)",
      padding: "80px 0 40px"
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48, marginBottom: 64 }}>
          <div style={{ gridColumn: "span 2" }}>
            <Link href="/" style={{ fontFamily: "var(--font-serif)", fontSize: 22,
              letterSpacing: "0.2em", textTransform: "uppercase",
              color: "hsl(var(--foreground))", textDecoration: "none", display: "block", marginBottom: 16 }}>
              {hotelInfo.name}
            </Link>
            <p style={{ color: "hsl(var(--muted-foreground))", fontSize: 14, lineHeight: 1.8, maxWidth: 320 }}>
              {hotelInfo.tagline}
            </p>
          </div>
          <div>
            <h4 style={{ fontFamily: "var(--font-serif)", fontSize: 12, letterSpacing: "0.2em",
              textTransform: "uppercase", color: "hsl(var(--foreground))", marginBottom: 24 }}>
              Explore
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 16 }}>
              {[["Accommodations", "/rooms"], ["Gallery", "/gallery"], ["The Experience", "/about"], ["Reserve", "/booking"]].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} style={{ color: "hsl(var(--muted-foreground))", fontSize: 12,
                    textTransform: "uppercase", letterSpacing: "0.15em", textDecoration: "none" }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 style={{ fontFamily: "var(--font-serif)", fontSize: 12, letterSpacing: "0.2em",
              textTransform: "uppercase", color: "hsl(var(--foreground))", marginBottom: 24 }}>
              Contact
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 16 }}>
              {[hotelInfo.address, hotelInfo.phone, hotelInfo.email].map((item) => (
                <li key={item} style={{ color: "hsl(var(--muted-foreground))", fontSize: 14 }}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div style={{ borderTop: "1px solid hsl(240 5% 15%)", paddingTop: 32,
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.2em",
            color: "hsl(var(--muted-foreground))", margin: 0 }}>
            &copy; {new Date().getFullYear()} {hotelInfo.name}. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy", "Terms"].map((item) => (
              <a key={item} href="#" style={{ fontSize: 11, textTransform: "uppercase",
                letterSpacing: "0.2em", color: "hsl(var(--muted-foreground))", textDecoration: "none" }}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}