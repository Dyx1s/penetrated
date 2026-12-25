(() => {
  const DAYS = [
    {
      date: "2026-12-26",
      label: "26 декабря",
      title: "Первая дверца",
      photo: "assets/photos/closeup.jpg",
      note: "Дашуля, сегодня начинается наше маленькое ожидание праздника. Пусть этот вечер будет тихим и только твоим.",
      riddle: "Это не письмо и не сериал. После него хочется выдохнуть и стать чуть нежнее к себе. Что спрятано в первой коробочке?",
      wish: "Пусть утро начнётся с твоей улыбки. Люблю тебя.",
      joke: "Подсказка почти честная: Дед Мороз тоже иногда заботится о себе. Правда, в основном снегом. Не повторяй за ним.",
    },
    {
      date: "2026-12-27",
      label: "27 декабря",
      title: "Вторая дверца",
      photo: "assets/photos/with-golden-dog.jpg",
      note: "Любимая, второй вечер — про дом, тепло и никуда не спешить. Можно даже официально отменить взрослую серьёзность до утра.",
      riddle: "Это не плед, хотя обнимает почти так же. В этом хочется встречать утро босиком и никому ничего не объяснять.",
      wish: "Пусть тебе будет мягко, тепло и спокойно. Я рядом, даже когда ты уже в мире снов.",
      joke: "Если кто-то спросит, куда делась серьёзность, скажи: она ушла спать. Имеет полное право.",
    },
    {
      date: "2026-12-28",
      label: "28 декабря",
      title: "Третья дверца",
      photo: "assets/photos/lit-street-walk.jpg",
      note: "Зайка, сегодня дверца про прогулки и маленькие радости, которые удобно носить с собой.",
      riddle: "У этой штуки есть ручки, но здороваться она не умеет. Она ходит с тобой по городу и молча бережёт всё важное.",
      wish: "Пусть каждый выход из дома будет лёгким, а возвращение — тёплым.",
      joke: "Я хотел положить туда записку «ты самая красивая», но тогда загадка стала бы слишком простой.",
    },
    {
      date: "2026-12-29",
      label: "29 декабря",
      title: "Четвёртая дверца",
      photo: "assets/photos/fairy-lights.jpg",
      note: "Дашуля, четвёртый вечер уже чуть-чуть пахнет праздником. Совсем чуть-чуть. Почти незаметно.",
      riddle: "Его почти не видно, зато его помнят. Он не музыка, но умеет оставаться в комнате после тебя.",
      wish: "Пусть этот день будет про тебя: светлую, любимую, настоящую.",
      joke: "Если начнёшь угадывать слишком быстро, я сделаю вид, что так и было задумано.",
    },
    {
      date: "2026-12-30",
      label: "30 декабря",
      title: "Пятая дверца",
      photo: "assets/photos/looks-back.jpg",
      note: "Любимая, предпоследняя дверца самая сладкая по настроению. Можно не делиться. Я проверял правила.",
      riddle: "Это маленькое, молочное и очень знакомое с детства. Не торт на весь стол, а кусочек из серии «можно ещё один?»",
      wish: "Пусть сладкого будет ровно столько, сколько хочется тебе.",
      joke: "Жадность на один вечер официально разрешена. Завтра снова можно быть великодушной. Если захочешь.",
    },
    {
      date: "2026-12-31",
      label: "31 декабря",
      title: "Последняя дверца",
      photo: "assets/photos/tree-night.jpg",
      note: "Зайка, сегодня последняя дверца и канун Нового года. Я загадал тебя ещё в прошлом декабре, и желание сбылось.",
      riddle: "Сегодня в одной коробочке две радости: одну можно поставить туда, где ей красиво стоять, другая оставляет невидимый след. Вместе они про праздник, который начинается с тебя.",
      wish: "С наступающим, любимая. Пусть Новый год будет добрым к тебе, а я — рядом.",
      joke: "Если календарь закончился, это не значит, что закончились поводы тебя баловать. Это только разминка.",
    },
  ];

  const STORAGE_KEY = "dashulya-newyear-opened-2026";
  const calendar = document.getElementById("calendar");
  const overlay = document.getElementById("overlay");
  const giftStage = document.getElementById("giftStage");
  const modalBody = document.getElementById("modalBody");
  const todayNote = document.getElementById("todayNote");

  function moscowToday() {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Moscow",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  }

  function previewDate() {
    const raw = new URLSearchParams(location.search).get("snezhinka");
    if (!raw) return null;
    if (raw === "all") return "2026-12-31";
    if (/^2026-12-(2[5-9]|3[01])$/.test(raw)) return raw;
    return null;
  }

  function effectiveToday() {
    return previewDate() || moscowToday();
  }

  function openedSet() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
    } catch {
      return new Set();
    }
  }

  function saveOpened(set) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  }

  function dayState(day, today, opened) {
    if (today < day.date) return "locked";
    if (opened.has(day.date)) return "opened";
    return "openable";
  }

  function render() {
    const today = effectiveToday();
    const opened = openedSet();
    calendar.innerHTML = "";

    if (today < "2026-12-26") {
      todayNote.textContent = "Сегодня ещё можно просто греться этим письмом. Дверцы подождут до завтра.";
    } else if (today > "2026-12-31") {
      todayNote.textContent = "Все дверцы уже можно открывать снова. Загадки остаются, а любовь — тем более.";
    } else {
      todayNote.textContent = "Сегодняшняя дверца уже ждёт. Открой её, когда будет минутка только для себя.";
    }

    DAYS.forEach((day) => {
      const state = dayState(day, today, opened);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `door ${state}`;
      btn.setAttribute("role", "listitem");
      btn.dataset.date = day.date;
      const stateText =
        state === "locked"
          ? "ещё рано, зайка"
          : state === "opened"
            ? "открыть снова"
            : "можно открыть";
      btn.innerHTML = `
        <span class="present">
          <span class="bow" aria-hidden="true"><span class="knot"></span></span>
          <span class="lid" aria-hidden="true"></span>
          <span class="wrap">
            <span class="ribbon-v" aria-hidden="true"></span>
            <span class="ribbon-h" aria-hidden="true"></span>
            <span class="tag">
              <span class="num">${day.label.slice(0, 2)}</span>
              <span class="when">${day.label}</span>
              <span class="state">${stateText}</span>
            </span>
          </span>
          ${state === "opened" ? '<span class="opened-seal">открыто</span>' : ""}
        </span>
      `;
      btn.addEventListener("click", () => onDoorClick(day, dayState(day, effectiveToday(), openedSet())));
      calendar.appendChild(btn);
    });
  }

  function onDoorClick(day, state) {
    if (state === "locked") {
      todayNote.textContent = `${day.label} ещё впереди. Потерпи чуть-чуть, любимая.`;
      return;
    }
    openGift(day);
  }

  function openGift(day) {
    overlay.hidden = false;
    giftStage.hidden = false;
    giftStage.classList.remove("opening");
    modalBody.hidden = true;
    requestAnimationFrame(() => giftStage.classList.add("opening"));

    window.setTimeout(() => {
      giftStage.hidden = true;
      modalBody.hidden = false;
      document.getElementById("modalDate").textContent = day.label;
      document.getElementById("modalTitle").textContent = day.title;
      const photo = document.getElementById("modalPhoto");
      photo.src = day.photo;
      photo.alt = day.title;
      document.getElementById("modalNote").textContent = day.note;
      document.getElementById("modalRiddle").textContent = day.riddle;
      document.getElementById("modalWish").textContent = day.wish;
      document.getElementById("modalJoke").textContent = day.joke;
      const opened = openedSet();
      opened.add(day.date);
      saveOpened(opened);
      render();
    }, 900);
  }

  function closeModal() {
    overlay.hidden = true;
    giftStage.classList.remove("opening");
  }

  document.getElementById("closeModal").addEventListener("click", closeModal);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  function startSnow() {
    const canvas = document.getElementById("snow");
    const ctx = canvas.getContext("2d");
    const flakes = Array.from({ length: 220 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.4 + Math.random() * 3.6,
      s: 0.45 + Math.random() * 1.15,
      a: 0.55 + Math.random() * 0.45,
    }));

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      flakes.forEach((flake) => {
        flake.y += flake.s / canvas.height * 10;
        flake.x += Math.sin(flake.y * 14) * 0.0012;
        if (flake.y > 1.05) {
          flake.y = -0.05;
          flake.x = Math.random();
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${flake.a})`;
        ctx.shadowColor = "rgba(255,255,255,0.65)";
        ctx.shadowBlur = 6;
        ctx.arc(flake.x * canvas.width, flake.y * canvas.height, flake.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    tick();
  }

  render();
  startSnow();
})();
