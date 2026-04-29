import { useState } from "react";
import COLORS from "../constants/colors";


function EventCard({ event, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        background: COLORS.darkCard,
        borderRadius: "10px",
        border: `1px solid ${hovered ? event.color : "rgba(255,255,255,0.06)"}`,
        overflow: "hidden",
        transition: "all 0.35s ease",
        transform: hovered ? "translateY(-2px) scale(1.01)" : "translateY(0) scale(1)",
        boxShadow: hovered
          ? `0 20px 40px rgba(0,0,0,0.45), 0 0 0 1px ${event.color}33`
          : "none",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
      }}
    >
      
      <div
        style={{
          width: "100%",
          height: "250px",
          overflow: "hidden",
          position: "relative",
          flexShrink: 0,
        }}
      >
        {event.images && event.images.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${Math.min(event.images.length, 3)}, 1fr)`,
              gap: "2px",
              height: "100%",
            }}
          >
            {event.images.slice(0, 3).map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${event.title} ${index + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.45s ease",
                  transform: hovered ? "scale(1.02)" : "scale(1)",
                  display: "block",
                  imageRendering: "crisp-edges",
                  WebkitFontSmoothing: "antialiased",
                }}
              />
            ))}
          </div>
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              background: `linear-gradient(135deg, ${event.color}22, ${event.color}08)`,
              border: `2px dashed ${event.color}44`,
            }}
          />
        )}

        {/* Numéro badge */}
        <div
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            background: event.color,
            color: COLORS.dark,
            fontSize: "0.68rem",
            fontWeight: 700,
            padding: "3px 10px",
            borderRadius: "20px",
            letterSpacing: "0.5px",
          }}
        >
          #{event.id.toString().padStart(2, "0")}
        </div>
      </div>

      {/* CARD HEADER */}
      <div
        style={{
          padding: "1.25rem 1.25rem 0.75rem",
          borderBottom: `1px solid rgba(255,255,255,0.05)`,
        }}
      >
        <h3
          style={{
            color: hovered ? event.color : COLORS.white,
            fontSize: "1rem",
            fontWeight: 700,
            margin: "0 0 0.2rem",
            transition: "color 0.3s",
            lineHeight: 1.3,
          }}
        >
          {event.title}
        </h3>
        <p style={{ color: COLORS.grayText, fontSize: "0.8rem", margin: 0 }}>
          {event.subtitle}
        </p>
      </div>

      {/* ── CARD BODY ── */}
      <div style={{ padding: "1rem 1.25rem 1.25rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.75rem" }}>

        {/* Lieu */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px", color: COLORS.grayText, fontSize: "0.8rem" }}>
          <i className="bi bi-geo-alt-fill" style={{ color: event.color, fontSize: "0.85rem" }} />
          <span>{event.lieu}</span>
        </div>

        {/* PAX */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <i className="bi bi-people-fill" style={{ color: event.color, fontSize: "0.85rem" }} />
          <span
            style={{
              background: `${event.color}18`,
              color: event.color,
              fontSize: "0.75rem",
              fontWeight: 600,
              padding: "2px 10px",
              borderRadius: "20px",
              border: `1px solid ${event.color}33`,
            }}
          >
            {event.pax}
          </span>
        </div>

        {/* Description */}
        <p
          style={{
            color: COLORS.grayText,
            fontSize: "0.83rem",
            lineHeight: 1.7,
            margin: 0,
            flex: 1,
          }}
        >
          {event.description}
        </p>

      
          
        
      </div>
    </div>
  );
}

export default EventCard;
