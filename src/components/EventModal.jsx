import { useState } from "react";
import COLORS from "../constants/colors";

function EventModal({ event, isOpen, onClose }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!isOpen || !event) return null;

  const currentImage = event.images[currentImageIndex];

  const goToPrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? event.images.length - 1 : prev - 1
    );
  };

  const goToNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === event.images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0, 0, 0, 0.85)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "2rem",
        backdropFilter: "blur(4px)",
        animation: "fadeIn 0.3s ease",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: COLORS.darkCard,
          borderRadius: "20px",
          border: `1.5px solid ${event.color}55`,
          maxWidth: "1400px",
          width: "95vw",
          minHeight: "600px",
          maxHeight: "92vh",
          overflow: "hidden",
          boxShadow: `0 30px 80px rgba(0,0,0,0.7), 0 0 0 1px ${event.color}33, inset 0 1px 0 rgba(255,255,255,0.05)`,
          display: "flex",
          flexDirection: "row",
          animation: "slideUp 0.3s ease",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "1.5rem",
            right: "1.5rem",
            background: event.color,
            border: "none",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.5rem",
            color: COLORS.dark,
            fontWeight: "bold",
            transition: "all 0.2s ease",
            zIndex: 10,
            "&:hover": {
              transform: "scale(1.1)",
            },
          }}
        >
          ✕
        </button>

        {/* Image Section  */}
        <div
          style={{
            width: "45%",
            display: "flex",
            flexDirection: "column",
            backgroundColor: COLORS.dark,
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          {/* Main Image */}
          <div
            style={{
              position: "relative",
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <img
              src={currentImage}
              alt={`${event.title} ${currentImageIndex + 1}`}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                maxWidth: "100%",
                maxHeight: "100%",
                imageRendering: "crisp-edges",
                WebkitFontSmoothing: "antialiased",
              }}
            />

            {/* Navigation arrows */}
            {event.images.length > 1 && (
              <>
                <button
                  onClick={goToPrevImage}
                  style={{
                    position: "absolute",
                    left: "1rem",
                    background: `${event.color}dd`,
                    border: "none",
                    width: "45px",
                    height: "45px",
                    borderRadius: "50%",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.3rem",
                    color: COLORS.dark,
                    fontWeight: "bold",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      background: event.color,
                    },
                  }}
                >
                  ←
                </button>
                <button
                  onClick={goToNextImage}
                  style={{
                    position: "absolute",
                    right: "1rem",
                    background: `${event.color}dd`,
                    border: "none",
                    width: "45px",
                    height: "45px",
                    borderRadius: "50%",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.3rem",
                    color: COLORS.dark,
                    fontWeight: "bold",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      background: event.color,
                    },
                  }}
                >
                  →
                </button>
              </>
            )}

            {/* Image counter */}
            <div
              style={{
                position: "absolute",
                bottom: "1rem",
                right: "1rem",
                background: `${event.color}dd`,
                color: COLORS.dark,
                padding: "0.5rem 1rem",
                borderRadius: "20px",
                fontSize: "0.85rem",
                fontWeight: "600",
              }}
            >
              {currentImageIndex + 1} / {event.images.length}
            </div>
          </div>

          {/* Thumbnail Gallery */}
          {event.images.length > 1 && (
            <div
              style={{
                padding: "0.5rem 0.5rem",
                borderTop: `1px solid ${event.color}33`,
                background: `${event.color}05`,
                display: "flex",
                gap: "0.4rem",
                overflowX: "auto",
                scrollBehavior: "smooth",
                maxHeight: "70px",
              }}
            >
              {event.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Thumbnail ${index + 1}`}
                  onClick={() => setCurrentImageIndex(index)}
                  style={{
                    width: "60px",
                    height: "60px",
                    objectFit: "cover",
                    borderRadius: "5px",
                    cursor: "pointer",
                    border:
                      index === currentImageIndex
                        ? `3px solid ${event.color}`
                        : `2px solid rgba(255,255,255,0.1)`,
                    transition: "all 0.2s ease",
                    opacity: index === currentImageIndex ? 1 : 0.5,
                    flexShrink: 0,
                    imageRendering: "crisp-edges",
                    WebkitFontSmoothing: "antialiased",
                    "&:hover": {
                      opacity: 1,
                      borderColor: event.color,
                    },
                  }}
                />
              ))}
            </div>
          )}
        </div>
        
        {/* Event Details Section */}
        <div
          style={{
            width: "55%",
            padding: "2.5rem 2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            overflowY: "auto",
            background: `linear-gradient(135deg, ${COLORS.darkCard} 0%, ${event.color}08 100%)`,
            borderLeft: `1px solid ${event.color}33`,
          }}
        >
          {/* Title and Subtitle */}
          <div>
            <h2
              style={{
                color: event.color,
                fontSize: "2rem",
                fontWeight: 800,
                margin: "0 0 0.5rem 0",
                lineHeight: 1.2,
              }}
            >
              {event.title}
            </h2>
            {event.subtitle && (
              <p
                style={{
                  color: COLORS.white,
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  margin: "0",
                  opacity: 0.8,
                  letterSpacing: "0.5px",
                }}
              >
                {event.subtitle}
              </p>
            )}
          </div>

          {/* Quick Details */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
              fontSize: "0.95rem",
            }}
          >
            {event.lieu && (
              <div
                style={{
                  background: `${event.color}12`,
                  padding: "1rem",
                  borderRadius: "12px",
                  border: `1px solid ${event.color}33`,
                }}
              >
                <p
                  style={{
                    color: event.color,
                    fontWeight: 700,
                    margin: "0 0 0.5rem 0",
                    fontSize: "0.8rem",
                    letterSpacing: "1.5px",
                  }}
                >
                  📍 LIEU
                </p>
                <p
                  style={{
                    color: COLORS.white,
                    margin: "0",
                    lineHeight: 1.4,
                    fontSize: "0.9rem",
                  }}
                >
                  {event.lieu}
                </p>
              </div>
            )}
            {event.pax && (
              <div
                style={{
                  background: `${event.color}12`,
                  padding: "1rem",
                  borderRadius: "12px",
                  border: `1px solid ${event.color}33`,
                }}
              >
                <p
                  style={{
                    color: event.color,
                    fontWeight: 700,
                    margin: "0 0 0.5rem 0",
                    fontSize: "0.8rem",
                    letterSpacing: "1.5px",
                  }}
                >
                  👥 capacite
                </p>
                <p
                  style={{
                    color: COLORS.white,
                    margin: "0",
                    fontSize: "0.8rem",
                  }}
                >
                  {event.pax}
                </p>
              </div>
            )}
          </div>

          {/* Description */}
          {event.description && (
            <div>
              <p
                style={{
                  color: event.color,
                  fontWeight: 700,
                  margin: "0.5rem 0 0.8rem 0",
                  fontSize: "0.8rem",
                  letterSpacing: "1.5px",
                }}
              >
                📝 DESCRIPTION
              </p>
              <p
                style={{
                  color: COLORS.white,
                  margin: "0",
                  lineHeight: 1.7,
                  fontSize: "0.9rem",
                  opacity: 0.9,
                }}
              >
                {event.description}
              </p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @media (max-width: 1024px) {
          div {
            flexDirection: column !important;
          }
        }

        @media (max-width: 768px) {
          div {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
}

export default EventModal;
