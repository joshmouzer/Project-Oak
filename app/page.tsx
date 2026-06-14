import react from "react"; 
export default function Home() {
  const wines = [
    "Engelmann Cuvée",
    "Chinkapin Rosé",
    "Quercus Blanc de Blancs",
    "San Gabriel Blanc de Blancs",
    "Wainscot Blanc de Noirs",
    "Royal Blanc de Noirs",
  ];

  return (
    <main style={styles.page}>
      <section style={styles.header}>
        <h1 style={styles.logo}>ENGLISH OAK</h1>
        <nav style={styles.nav}>
          <span>Wines</span>
          <span>Visit</span>
          <span>Experiences</span>
          <span>Weddings</span>
          <span>Contact</span>
          <button style={styles.goldButton}>Book Now</button>
        </nav>
      </section>

      <section style={styles.hero}>
        <div style={styles.heroOverlay}>
          <p style={styles.eyebrow}>VERSION A — EVOLUTION</p>
          <h2 style={styles.heroTitle}>
            Award-winning English sparkling wine from Dorset.
          </h2>
          <p style={styles.heroText}>
            A refined, familiar redesign for English Oak Vineyard with premium
            wine discovery and fast booking.
          </p>
          <div style={styles.buttons}>
            <button style={styles.goldButton}>Book a Tour</button>
            <button style={styles.outlineButton}>Explore Wines</button>
          </div>
        </div>
      </section>

      <section style={styles.wines}>
        <p style={styles.eyebrowDark}>OUR WINES</p>
        <h2 style={styles.sectionTitle}>Swipe the collection</h2>

        <div style={styles.slider}>
          {wines.map((wine) => (
            <article key={wine} style={styles.wineCard}>
              <div style={styles.bottle} />
              <h3>{wine}</h3>
              <p style={styles.small}>Product page → basket → Apple Pay</p>
              <button style={styles.smallButton}>Buy Now</button>
            </article>
          ))}
        </div>
      </section>

      <section style={styles.dark}>
        <p style={styles.eyebrow}>VERSION B — SIGNATURE</p>
        <h2 style={styles.sectionTitleLight}>
          A cinematic vineyard experience designed to sell.
        </h2>

        <div style={styles.experienceGrid}>
          {["Vineyard Tour", "Premium Tasting", "Picnic in the Vines", "Private Events"].map(
            (item) => (
              <article key={item} style={styles.darkCard}>
                <h3>{item}</h3>
                <p>Calendar → slot → guests → payment</p>
              </article>
            )
          )}
        </div>
      </section>

      <section style={styles.booking}>
        <p style={styles.eyebrowDark}>AMELIA-STYLE BOOKING</p>
        <h2 style={styles.sectionTitle}>Book in seconds</h2>

        <div style={styles.bookingFlow}>
          {["Choose Experience", "Pick Date", "Choose Time", "Payment", "Confirmed"].map(
            (step, i) => (
              <div key={step} style={styles.flowCard}>
                <strong>{i + 1}. {step}</strong>
                <p>{i === 3 ? " Pay or card checkout" : "Demo interaction"}</p>
              </div>
            )
          )}
        </div>

        <button style={styles.applePay}> Pay</button>
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    margin: 0,
    background: "#f6efe4",
    color: "#202514",
    fontFamily: "Georgia, serif",
  },
  header: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "22px 44px",
    background: "#fffaf1",
    borderBottom: "1px solid #ded2bd",
  },
  logo: {
    fontSize: 22,
    letterSpacing: "0.32em",
    margin: 0,
  },
  nav: {
    display: "flex",
    gap: 26,
    alignItems: "center",
    fontSize: 12,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
  },
  hero: {
    minHeight: "72vh",
    background:
      "linear-gradient(90deg, rgba(24,29,13,.76), rgba(24,29,13,.25)), url('https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=1800&q=85')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
  },
  heroOverlay: {
    maxWidth: 760,
    marginLeft: "7vw",
    color: "#fffaf1",
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: "0.32em",
    color: "#d4b26a",
    textTransform: "uppercase",
  },
  eyebrowDark: {
    fontSize: 12,
    letterSpacing: "0.32em",
    color: "#7c6a31",
    textTransform: "uppercase",
  },
  heroTitle: {
    fontSize: "clamp(42px, 7vw, 86px)",
    lineHeight: 1,
    margin: "20px 0",
  },
  heroText: {
    fontSize: 19,
    lineHeight: 1.7,
    maxWidth: 560,
    color: "#f1e8d8",
  },
  buttons: {
    display: "flex",
    gap: 16,
    marginTop: 34,
  },
  goldButton: {
    background: "#c8a65a",
    border: 0,
    padding: "15px 24px",
    textTransform: "uppercase",
    letterSpacing: "0.2em",
    fontSize: 12,
    cursor: "pointer",
  },
  outlineButton: {
    background: "transparent",
    color: "#fffaf1",
    border: "1px solid #fffaf1",
    padding: "15px 24px",
    textTransform: "uppercase",
    letterSpacing: "0.2em",
    fontSize: 12,
    cursor: "pointer",
  },
  wines: {
    padding: "72px 44px",
  },
  sectionTitle: {
    fontSize: "clamp(34px, 5vw, 58px)",
    marginTop: 8,
  },
  slider: {
    display: "flex",
    gap: 24,
    overflowX: "auto",
    padding: "30px 0",
  },
  wineCard: {
    minWidth: 240,
    background: "#fffaf1",
    border: "1px solid #ded2bd",
    borderRadius: 18,
    padding: 24,
    textAlign: "center",
    boxShadow: "0 20px 50px rgba(40,35,20,.08)",
  },
  bottle: {
    width: 54,
    height: 210,
    margin: "0 auto 22px",
    borderRadius: "20px 20px 8px 8px",
    background: "linear-gradient(#1f2a12 0 38%, #efe3bd 38% 62%, #191d0c 62%)",
    boxShadow: "0 22px 32px rgba(0,0,0,.22)",
  },
  small: {
    color: "#64684d",
    fontSize: 14,
  },
  smallButton: {
    marginTop: 12,
    padding: "10px 16px",
    border: "1px solid #303915",
    background: "transparent",
    cursor: "pointer",
  },
  dark: {
    padding: "80px 44px",
    background: "#202514",
    color: "#fffaf1",
  },
  sectionTitleLight: {
    fontSize: "clamp(34px, 5vw, 58px)",
    maxWidth: 860,
  },
  experienceGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 20,
    marginTop: 36,
  },
  darkCard: {
    border: "1px solid #6f7a49",
    background: "#2f381d",
    borderRadius: 18,
    padding: 26,
  },
  booking: {
    padding: "76px 44px",
    background: "#fffaf1",
  },
  bookingFlow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: 18,
    marginTop: 30,
  },
  flowCard: {
    background: "#f6efe4",
    border: "1px solid #ded2bd",
    borderRadius: 16,
    padding: 20,
  },
  applePay: {
    marginTop: 34,
    background: "#000",
    color: "#fff",
    border: 0,
    padding: "16px 52px",
    borderRadius: 8,
    fontSize: 18,
  },
};