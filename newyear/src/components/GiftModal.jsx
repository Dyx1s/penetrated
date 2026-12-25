import { useEffect, useState } from "react";

export default function GiftModal({ day, onClose }) {
  const [stage, setStage] = useState("opening");

  useEffect(() => {
    setStage("opening");
    const timer = window.setTimeout(() => setStage("open"), 900);
    return () => window.clearTimeout(timer);
  }, [day]);

  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <button className="close" type="button" aria-label="Закрыть" onClick={onClose}>
          ×
        </button>
        {stage === "opening" ? (
          <div className="gift-stage opening" aria-hidden="true">
            <div className="gift-box">
              <div className="lid-anim" />
              <div className="box" />
              <div className="modal-bow" />
            </div>
            <div className="sparkles" />
          </div>
        ) : (
          <div className="modal-body" id="modalBody">
            <p className="modal-date">{day.label}</p>
            <h2 id="modalTitle">{day.title}</h2>
            <img className="modal-photo" src={day.photo} alt={day.title} />
            <p className="modal-note">{day.note}</p>
            <blockquote className="modal-riddle" id="modalRiddle">
              {day.riddle}
            </blockquote>
            <p className="modal-wish">{day.wish}</p>
            <p className="modal-joke">{day.joke}</p>
            <p className="modal-hint">Где искать сюрприз, я скажу тебе сам, зайка.</p>
          </div>
        )}
      </div>
    </div>
  );
}
