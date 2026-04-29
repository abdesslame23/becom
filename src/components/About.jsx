import COLORS from "../constants/colors";
import SectionHeader from "./SectionHeader";

const PILLARS = [
  { icon: "bi-lightning-charge-fill", title: "Une équipe efficace",  desc: "L'analyse et la réflexion précèdent toujours l'action." },
  { icon: "bi-chat-dots-fill",        title: "Nous conseillons",     desc: "Déployer notre conseil avec pertinence, créativité et innovation." },
  { icon: "bi-brush-fill",            title: "Nous créons",          desc: "Concevoir et mettre en œuvre les actions et outils adaptés à vos projets." },
];

const STATS = [
  { val: "10+",  label: "Événements réalisés", icon: "bi-calendar-check-fill" },
  { val: "360°", label: "Communication",        icon: "bi-arrow-repeat" },
  { val: "100%", label: "Satisfaction client",  icon: "bi-emoji-smile-fill" },
  { val: "∞",    label: "Créativité",           icon: "bi-stars" },
];

function About() {
  return (
    <section id="about" style={{ padding: "6rem 2rem", maxWidth: "1100px", margin: "0 auto" }}>
      <SectionHeader accent="À PROPOS" title="Qui sommes-nous ?" accentColor={COLORS.teal} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", alignItems: "center" }}>

       
        <div>
          <p style={{ color: COLORS.grayText, lineHeight: 1.9, fontSize: "1.05rem", marginBottom: "1.5rem" }}>
            <span style={{ color: COLORS.white, fontWeight: 700 }}>BECOM Groupe</span> est votre partenaire privilégié
            pour penser, construire, décliner, diffuser votre image et vos projets de vos cibles.
          </p>
          <p style={{ color: COLORS.grayText, lineHeight: 1.9, fontSize: "1.05rem", marginBottom: "1.5rem" }}>
            Un groupe spécialisé en{" "}
            <span style={{ color: COLORS.teal, fontWeight: 600 }}>communication et en événementiel</span> à taille humaine,
            il vous offre souplesse et convivialité.
          </p>
          <p style={{ color: COLORS.grayText, lineHeight: 1.9, fontSize: "1.05rem" }}>
            Solide et créatif, BECOM Groupe vous offre toute l'efficacité pour la réussite de vos événements et projets.
          </p>
        </div>

       
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {PILLARS.map((p, i) => (
            <div
              key={i}
              style={{
                background: COLORS.darkCard,
                border: `1px solid rgba(42,191,170,0.15)`,
                borderRadius: "8px",
                padding: "1.25rem 1.5rem",
                display: "flex",
                gap: "1rem",
                alignItems: "flex-start",
              }}
            >
              <i className={`bi ${p.icon}`} style={{ color: COLORS.teal, fontSize: "1.3rem", flexShrink: 0, marginTop: "2px" }} />
              <div>
                <div style={{ color: COLORS.white, fontWeight: 700, fontSize: "0.95rem", marginBottom: "0.3rem" }}>{p.title}</div>
                <div style={{ color: COLORS.grayText, fontSize: "0.85rem", lineHeight: 1.6 }}>{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "1px",
          marginTop: "4rem",
          background: "rgba(42,191,170,0.1)",
          borderRadius: "8px",
          overflow: "hidden",
          border: `1px solid rgba(42,191,170,0.15)`,
        }}
      >
        {STATS.map((s, i) => (
          <div key={i} style={{ textAlign: "center", padding: "1.5rem 1rem", background: COLORS.darkCard }}>
            <i className={`bi ${s.icon}`} style={{ color: COLORS.teal, fontSize: "1.2rem", display: "block", marginBottom: "0.4rem" }} />
            <div style={{ color: COLORS.teal, fontSize: "1.8rem", fontWeight: 900, lineHeight: 1 }}>{s.val}</div>
            <div style={{ color: COLORS.grayText, fontSize: "0.75rem", marginTop: "0.4rem", letterSpacing: "1px" }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
