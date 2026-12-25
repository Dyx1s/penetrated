import { useEffect, useMemo, useState } from "react";
import { DAYS, GALLERY } from "./data.js";
import {
  dayState,
  effectiveToday,
  readOpened,
  saveOpened,
  todayNoteText,
} from "./calendar.js";
import Dogs from "./components/Dogs.jsx";
import GiftDoor from "./components/GiftDoor.jsx";
import GiftModal from "./components/GiftModal.jsx";
import Snow from "./components/Snow.jsx";

export default function App() {
  const today = useMemo(() => effectiveToday(), []);
  const [opened, setOpened] = useState(() => readOpened());
  const [note, setNote] = useState(() => todayNoteText(today));
  const [activeDay, setActiveDay] = useState(null);
  const [mood, setMood] = useState("wander");
  const [burst, setBurst] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (mood === "wander") return undefined;
    const timer = window.setTimeout(() => setMood("wander"), 2800);
    return () => window.clearTimeout(timer);
  }, [mood, burst]);

  function openDoor(day, state) {
    if (state === "locked") {
      setNote(`${day.label} ещё впереди. Потерпи чуть-чуть, любимая.`);
      setMood("sulk");
      setBurst((value) => value + 1);
      return;
    }
    const next = new Set(opened);
    next.add(day.date);
    saveOpened(next);
    setOpened(next);
    setActiveDay(day);
    setMood("celebrate");
    setBurst((value) => value + 1);
  }

  function closeModal() {
    setActiveDay(null);
  }

  return (
    <>
      <Snow />
      <Dogs mood={mood} burst={burst} />

      <header className="hero">
        <div className="hero-photo">
          <img src="assets/photos/tree-night.jpg" alt="Мы у новогодней ёлки" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">Адвент только для тебя</p>
          <h1>
            Дашуля,
            <br />
            зайка моя
          </h1>
          <p className="lead">
            С 26 по 31 декабря каждый вечер будет открываться одна дверца. Внутри — загадка,
            пожелание и чуть-чуть моей любви. Сами подарки я спрятал, а где их искать, скажу тебе сам.
          </p>
          <p className="hero-note" id="todayNote">
            {note}
          </p>
        </div>
      </header>

      <main>
        <section className="welcome" id="welcome">
          <div className="welcome-grid">
            <figure className="polaroid">
              <img src="assets/photos/closeup.jpg" alt="Дашуля крупным планом" />
              <figcaption>самая любимая</figcaption>
            </figure>
            <div>
              <h2>Письмо накануне</h2>
              <p>
                Любимая, этот календарь я собрал не ради коробочек. Мне хотелось, чтобы у тебя была
                маленькая причина улыбнуться шесть вечеров подряд — даже если за окном обычный
                декабрь, а в голове список дел.
              </p>
              <p>
                Ты у меня и нежная, и смешная, и очень домашняя. Особенно когда рядом рыжий сторож,
                красные зонтики или просто гирлянда над плечом. Я это всё помню. И очень тебя люблю.
              </p>
              <p className="joke">
                Если вдруг покажется, что я слишком старался, знай: календарь тоже волнуется. Он
                впервые выступает перед такой красивой зрительницей.
              </p>
            </div>
            <figure className="polaroid">
              <img src="assets/photos/portrait-sunglasses.jpg" alt="Дашуля в чёрном топе, очки на голове" />
              <figcaption>и точка</figcaption>
            </figure>
          </div>
        </section>

        <section className="calendar-wrap">
          <div className="section-head">
            <h2>Шесть дверец</h2>
            <p>Закрытую дверцу рано открывать. Ту, что уже пришла, можно открывать снова — загадка никуда не денется.</p>
          </div>
          <div className="calendar" id="calendar" role="list">
            {DAYS.map((day) => (
              <GiftDoor
                key={day.date}
                day={day}
                state={dayState(day, today, opened)}
                onOpen={openDoor}
              />
            ))}
          </div>
        </section>

        <section className="memories">
          <div className="section-head">
            <h2>Наши кадры</h2>
            <p>Пока дверцы ждут своего часа, можно просто полистать нас.</p>
          </div>
          <div className="gallery">
            {GALLERY.map((shot) => (
              <figure className={`shot ${shot.kind || ""}`} key={shot.src}>
                <button type="button" className="shot-button" onClick={() => setLightbox(shot)}>
                  <img src={shot.src} alt={shot.alt} />
                </button>
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <p>С любовью, Илья</p>
        <p className="footer-soft">Для Дашули. Навсегда и ещё немножко после Нового года.</p>
      </footer>

      {activeDay ? <GiftModal day={activeDay} onClose={closeModal} /> : null}

      {lightbox ? (
        <div className="overlay lightbox" onClick={() => setLightbox(null)}>
          <figure className="lightbox-card" onClick={(event) => event.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.alt} />
            <figcaption>{lightbox.caption}</figcaption>
            <button className="close" type="button" aria-label="Закрыть" onClick={() => setLightbox(null)}>
              ×
            </button>
          </figure>
        </div>
      ) : null}
    </>
  );
}
