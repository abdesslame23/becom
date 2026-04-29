import COLORS from "../constants/colors";

/**
 * .
 * @param {string} accent 
 * @param {string} title  
 * @param {string} accentColor 
 */
function SectionHeader({ accent, title, accentColor = COLORS.teal }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "3rem" }}>
      <div
        style={{
          width: "4px",
          height: "50px",
          background: accentColor,
          borderRadius: "2px",
          flexShrink: 0,
        }}
      />
      <div>
        <p
          style={{
            color: accentColor,
            fontSize: "0.8rem",
            letterSpacing: "4px",
            fontWeight: 600,
            marginBottom: "0.5rem",
            margin: "0 0 0.5rem",
          }}
        >
          {accent}
        </p>
        <h2
          style={{
            color: COLORS.white,
            fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
            fontWeight: 800,
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          {title}
        </h2>
      </div>
    </div>
  );
}

export default SectionHeader;
