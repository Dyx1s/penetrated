import { useEffect, useState } from "react";

export default function OpenedGift({ day, onClose }) {
  const [stage, setStage] = useState("opening");

  useEffect(() => {
    setStage("opening");
    const timer = window.setTimeout(() => {
      setStage("open");
      window.requestAnimationFrame(() => {
        document.querySelector(".gift-photo")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }, 900);
    return () => window.clearTimeout(timer);
  }, [day]);

  return (
    <section className="opened-gift" id="opened-gift" aria-labelledby="openedTitle">
      <button className="close" type="button" aria-label="Закрыть" onClick={onClose}>
        ×
      </button>
      {stage === "opening" ? (
        <div className="gift-open" aria-hidden="true">
          <div className="gift-box">
            <div className="lid-anim" />
            <div className="box" />
            <div className="modal-bow" />
          </div>
          <div className="sparkles" />
        </div>
      ) : (
        <div className="opened-body">
          <p className="opened-date">{day.label}</p>
          <h2 id="openedTitle">{day.title}</h2>
          <figure className="gift-photo">
            <img src={day.photo.src} alt={day.photo.alt} />
          </figure>
          <p className="opened-note">{day.note}</p>
          <blockquote className="opened-riddle">{day.riddle}</blockquote>
          <p className="opened-wish">{day.wish}</p>
          <p className="opened-joke">{day.joke}</p>
          <p className="opened-hint">Где искать сюрприз, я скажу тебе сам, зайка.</p>
        </div>
      )}
    </section>
  );
}
