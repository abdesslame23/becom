import COLORS from "../constants/colors";
import scrollTo from "../utils/scrollTo";
import useScrollSpy from "../hooks/useScrollSpy";
import logo from "../logo/logobecom.png"; 

const NAV_ITEMS = [
  { id: "home",    label: "Accueil",         icon: "bi-house-fill" },
  { id: "about",   label: "Qui sommes-nous", icon: "bi-info-circle-fill" },
  { id: "events",  label: "Nos Événements",  icon: "bi-calendar-event-fill" },
  { id: "contact", label: "Nous Contacter",  icon: "bi-envelope-fill" },
];

function Navbar() {
  const active = useScrollSpy(NAV_ITEMS.map((n) => n.id));

  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        background: "rgba(15,26,26,0.96)",
        backdropFilter: "blur(12px)",
        borderBottom: `1px solid rgba(42,191,170,0.15)`,
        padding: "0 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "64px",
      }}
    >
     
      <div
        style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}
        onClick={() => scrollTo("home")}
      >
        <div style={{ marginBottom: "0.01 px", width: "90%", justifyContent: "center", display: "flex" }}>
                <img
                  src={logo}
                  alt="Becom Group"
                  style={{
                    width: "clamp(220px, 16vw, 280px)",
                    height: "auto",
                    objectFit: "contain",
                  }}
                />
              </div>
      </div>

     
      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: isActive ? COLORS.teal : COLORS.grayText,
                fontSize: "0.85rem",
                fontWeight: isActive ? 700 : 400,
                letterSpacing: "0.5px",
                padding: "4px 0",
                borderBottom: isActive ? `2px solid ${COLORS.teal}` : "2px solid transparent",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <i className={`bi ${item.icon}`} style={{ fontSize: "0.8rem" }} />
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default Navbar;
