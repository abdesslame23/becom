import COLORS from "../constants/colors";

function Footer() {
  return (
    <footer
      style={{
        borderTop: `1px solid rgba(255,255,255,0.06)`,
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "4px",
          marginBottom: "0.75rem",
        }}
      >
        <span style={{ color: COLORS.yellow, fontWeight: 900, fontSize: "1.1rem" }}>BE</span>
        <span style={{ color: COLORS.teal, fontWeight: 900, fontSize: "1.1rem" }}>COM</span>
        <span
          style={{
            color: COLORS.yellow,
            fontWeight: 300,
            fontSize: "0.6rem",
            letterSpacing: "4px",
            marginLeft: "4px",
          }}
        >
          GROUP
        </span>
      </div>
      <p style={{ color: COLORS.grayText, fontSize: "0.75rem", margin: 0 }}>
        @ {new Date().getFullYear()} BECOM Groupe – Communication 360° · Casablanca, Maroc
      </p>
    </footer>
  );
}

export default Footer;
