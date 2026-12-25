import { useEffect, useMemo, useState } from "react";
import { DAYS } from "./data.js";
import {
  dayState,
  effectiveToday,
  readOpened,
  saveOpened,
  todayNoteText,
} from "./calendar.js";
import Dogs from "./components/Dogs.jsx";
import GiftDoor from "./components/GiftDoor.jsx";
import OpenedGift from "./components/OpenedGift.jsx";
import Snow from "./components/Snow.jsx";

export default function App() {
  const today = useMemo(() => effectiveToday(), []);
  const [opened, setOpened] = useState(() => readOpened());
  const [note, setNote] = useState(() => todayNoteText(today));
  const [activeDay, setActiveDay] = useState(null);
  const [mood, setMood] = useState("wander");
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    if (mood === "wander") return undefined;
    const timer = window.setTimeout(() => setMood("wander"), 2800);
    return () => window.clearTimeout(timer);
  }, [mood, burst]);

  useEffect(() => {
    if (!activeDay) return undefined;
    const node = document.getElementById("opened-gift");
    node?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return undefined;
  }, [activeDay]);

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

  return (
    <>
      <Snow />
      <div className="night-lights" aria-hidden="true" />

      <main className="scene">
        <header className="greeting">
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
          <p className="today-note" id="todayNote">
            {note}
          </p>
        </header>

        <section className="gift-stage" aria-label="Шесть новогодних подарков">
          <Dogs mood={mood} burst={burst} />
          <div className="calendar-head">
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

        {activeDay ? <OpenedGift day={activeDay} onClose={() => setActiveDay(null)} /> : null}

        <footer>
          <p>С любовью, Илья</p>
          <p className="footer-soft">Для Дашули. Навсегда и ещё немножко после Нового года.</p>
        </footer>
      </main>
    </>
  );
}
