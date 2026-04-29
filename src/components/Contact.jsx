import COLORS from "../constants/colors";
import SectionHeader from "./SectionHeader";

const CONTACT_ITEMS = [
  {
    icon: "bi-envelope-fill",
    label: "Notre Email",
    value: "becomgroupe@gmail.com",
    href: "mailto:becomgroupe@gmail.com",
    color: COLORS.teal,
  },
  {
    icon: "bi-telephone-fill",
    label: "Notre numéro",
    value: "+212 6 00 00 00 00",
    href: "tel:+212600000000",
    color: COLORS.yellow,
  },
  {
    icon: "bi-instagram",
    label: "Notre Instagram",
    value: "@becomgroupe",
    href: "https://instagram.com/becomgroupe",
    color: COLORS.teal,
  },
];

function Contact() {
  return (
    <section
      id="contact"
      style={{ padding: "6rem 2rem", maxWidth: "900px", margin: "0 auto" }}
    >
      <SectionHeader accent="CONTACT" title="Nous Contacter" accentColor={COLORS.teal} />

      <p style={{ color: COLORS.grayText, fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "3rem", maxWidth: "600px" }}>
        Vous avez un projet ? Une manifestation à organiser ? Notre équipe est à votre disposition
        pour transformer vos idées en réalité.
      </p>

      {/* Contact cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem" }}>
        {CONTACT_ITEMS.map((c, i) => (
          <a
            key={i}
            href={c.href}
            target={c.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            style={{
              textDecoration: "none",
              background: COLORS.darkCard,
              border: `1px solid rgba(255,255,255,0.07)`,
              borderRadius: "10px",
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
              transition: "all 0.25s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = c.color;
              e.currentTarget.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <i className={`bi ${c.icon}`} style={{ fontSize: "1.8rem", color: c.color }} />
            <div>
              <div style={{ color: COLORS.grayText, fontSize: "0.72rem", letterSpacing: "2px", marginBottom: "4px" }}>
                {c.label}
              </div>
              <div style={{ color: c.color, fontWeight: 600, fontSize: "0.9rem" }}>{c.value}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Contact;
