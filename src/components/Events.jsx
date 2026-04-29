import { useState } from "react";
import COLORS from "../constants/colors";
import SectionHeader from "./SectionHeader";
import EventCard from "./EventCard";
import EventModal from "./EventModal";
import events from "../data/events";

function Events() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCardClick = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedEvent(null), 300);
  };

  return (
    <section
      id="events"
      style={{
        padding: "6rem 2rem",
        background: `linear-gradient(180deg, ${COLORS.dark} 0%, #0a1515 100%)`,
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <SectionHeader accent="PORTFOLIO" title="Nos Événements" accentColor={COLORS.yellow} />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {events.map((ev) => (
            <EventCard 
              key={ev.id} 
              event={ev}
              onClick={() => handleCardClick(ev)}
            />
          ))}
        </div>
      </div>

      <EventModal 
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}

export default Events;
