import COLORS from "../constants/colors";
import scrollTo from "../utils/scrollTo";
import logo from "../logo/logobecom.png"; 

function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "6rem 2rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background effects */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          right: "-10%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(42,191,170,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          left: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(212,227,41,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* LOGO */}
      <div style={{ marginBottom: "-0.2rem", width: "90%", justifyContent: "center", display: "flex" }}>
        <img
          src={logo}
          alt="Becom Group"
          style={{
            width: "clamp(700px, 60vw, 950px)",
            height: "auto",
            objectFit: "contain",
          }}
        />
      </div>

      <p
        style={{
          color: COLORS.grayText,
          fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
          maxWidth: "620px",
          lineHeight: 1.7,
          margin: "0 auto 2.5rem",
          fontWeight: 300,
        }}
      >
        Votre partenaire privilégié en{" "}
        <span style={{ color: COLORS.teal, fontWeight: 600 }}>
          communication 360°
        </span>{" "}
        pour penser, construire et diffuser votre image.
      </p>

      {/* Buttons */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <button
          onClick={() => scrollTo("events")}
          style={{
            background: COLORS.teal,
            color: COLORS.dark,
            border: "none",
            borderRadius: "4px",
            padding: "0.85rem 2rem",
            fontWeight: 700,
            fontSize: "0.9rem",
            letterSpacing: "1px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <i className="bi bi-calendar-event-fill" />
          NOS ÉVÉNEMENTS
        </button>

        <button
          onClick={() => scrollTo("about")}
          style={{
            background: "transparent",
            color: COLORS.yellow,
            border: `2px solid ${COLORS.yellow}`,
            borderRadius: "4px",
            padding: "0.85rem 2rem",
            fontWeight: 700,
            fontSize: "0.9rem",
            letterSpacing: "1px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <i className="bi bi-info-circle-fill" />
          QUI SOMMES-NOUS ?
        </button>
      </div>

    </section>
  );
}

export default Hero;