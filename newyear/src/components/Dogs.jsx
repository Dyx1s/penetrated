import { useEffect, useRef, useState } from "react";
import { DOGS } from "../data.js";
import DogArt from "./DogArt.jsx";

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

const TEXT =
  "h1, h2, .hero-copy, .welcome, .section-head, .tag, .modal, .modal-date, figcaption, footer";
const DOORS = ".door";
const TEXT_PAD = 6;

function visibleRects(selector) {
  return [...document.querySelectorAll(selector)]
    .map((node) => node.getBoundingClientRect())
    .filter(
      (box) =>
        box.width > 0 &&
        box.height > 0 &&
        box.bottom > 0 &&
        box.top < window.innerHeight &&
        box.right > 0 &&
        box.left < window.innerWidth
    );
}

function overlaps(x, y, width, height, box, pad = TEXT_PAD) {
  return (
    x < box.right + pad &&
    x + width > box.left - pad &&
    y < box.bottom + pad &&
    y + height > box.top - pad
  );
}

function hitsAny(x, y, width, height, rects, pad = TEXT_PAD) {
  return rects.some((box) => overlaps(x, y, width, height, box, pad));
}

function dogSize(node) {
  if (!node) return { width: 78, height: 64 };
  const svg = node.querySelector("svg");
  const nodeBox = node.getBoundingClientRect();
  const svgBox = svg ? svg.getBoundingClientRect() : nodeBox;
  return {
    width: Math.ceil(Math.max(node.offsetWidth, nodeBox.width, svgBox.width)) + 2,
    height: Math.ceil(Math.max(node.offsetHeight, nodeBox.height, svgBox.height)) + 4,
  };
}

function candidateSpots(width, height) {
  const maxX = Math.max(4, window.innerWidth - width - 4);
  const maxY = Math.max(4, window.innerHeight - height - 4);
  const spots = [];
  for (let y = 4; y <= maxY; y += 10) {
    for (let x = 4; x <= maxX; x += 10) spots.push({ x, y });
  }
  spots.push({ x: maxX, y: maxY });
  return spots;
}

function nearestSpot(dog, spots) {
  let best = spots[0];
  let bestDist = Infinity;
  for (const spot of spots) {
    const dist = Math.hypot(spot.x - dog.x, spot.y - dog.y);
    if (dist < bestDist) {
      best = spot;
      bestDist = dist;
    }
  }
  return best;
}

function freeSpot(dog, width, height, textRects, doorRects) {
  const clear = candidateSpots(width, height).filter(
    (spot) => !hitsAny(spot.x, spot.y, width, height, textRects)
  );
  if (!clear.length) return null;
  const open = clear.filter((spot) => !hitsAny(spot.x, spot.y, width, height, doorRects, 4));
  return nearestSpot(dog, open.length ? open : clear);
}

function placeClear(dog, width, height, textRects, doorRects) {
  const spot = freeSpot(dog, width, height, textRects, doorRects);
  if (!spot) return false;
  dog.x = spot.x;
  dog.y = spot.y;
  dog.tx = spot.x;
  dog.ty = spot.y;
  dog.pause = 18;
  return true;
}

export default function Dogs({ mood, burst }) {
  const nodes = useRef([]);
  const state = useRef(
    DOGS.map((dog, index) => ({
      x: 40 + index * 70,
      y: 120 + (index % 3) * 80,
      tx: 80 + index * 90,
      ty: 180,
      facing: index % 2 === 0 ? 1 : -1,
      hop: 0,
      pause: 0,
    }))
  );
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    let frame = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function wander(dog, width, height, textRects, doorRects) {
      const pad = 16;
      for (let attempt = 0; attempt < 18; attempt += 1) {
        const edge = Math.random();
        if (edge < 0.45) {
          dog.tx = Math.random() < 0.5 ? pad : window.innerWidth - width - pad;
          dog.ty = pad + Math.random() * (window.innerHeight - height - pad * 2);
        } else {
          dog.tx = pad + Math.random() * (window.innerWidth - pad * 2 - width);
          dog.ty = pad + Math.random() * (window.innerHeight - pad * 2 - height);
        }
        const clearText = !hitsAny(dog.tx, dog.ty, width, height, textRects);
        const clearDoor = !hitsAny(dog.tx, dog.ty, width, height, doorRects, 4);
        if (clearText && (clearDoor || attempt > 10)) break;
      }
      if (hitsAny(dog.tx, dog.ty, width, height, textRects)) {
        const spot = freeSpot(dog, width, height, textRects, doorRects);
        if (spot) {
          dog.tx = spot.x;
          dog.ty = spot.y;
        }
      }
      dog.pause = 18 + Math.random() * 40;
    }

    function tick() {
      const speed = reduce ? 0.35 : mood === "celebrate" ? 2.4 : mood === "sulk" ? 0.7 : 1.15;
      const textRects = visibleRects(TEXT);
      const doorRects = visibleRects(DOORS);
      state.current.forEach((dog, index) => {
        const node = nodes.current[index];
        const { width, height } = dogSize(node);
        if (dog.hop > 0) dog.hop -= 1;
        if (mood === "celebrate") {
          const calendar = document.querySelector(".calendar-wrap");
          if (calendar) {
            const box = calendar.getBoundingClientRect();
            const spots = [
              [8, box.top + 36],
              [window.innerWidth - width - 8, box.top + 48],
              [8, box.bottom - height - 8],
              [window.innerWidth - width - 8, box.bottom - height - 12],
              [window.innerWidth / 2 - width / 2, Math.min(window.innerHeight - height - 8, box.bottom + 8)],
            ];
            const tx = clamp(spots[index][0], 8, window.innerWidth - width - 8);
            const ty = clamp(spots[index][1], 8, window.innerHeight - height - 8);
            if (!hitsAny(tx, ty, width, height, textRects)) {
              dog.tx = tx;
              dog.ty = ty;
            }
          }
        }

        const onText = hitsAny(dog.x, dog.y, width, height, textRects);
        if (onText) {
          placeClear(dog, width, height, textRects, doorRects);
        } else if (mood !== "celebrate" && dog.pause > 0) {
          dog.pause -= 1;
        } else if (mood !== "celebrate" && Math.hypot(dog.tx - dog.x, dog.ty - dog.y) < 8) {
          wander(dog, width, height, textRects, doorRects);
        }

        if (!onText) {
          const nextX = clamp(dog.x + (dog.tx - dog.x) * 0.02 * speed, 4, window.innerWidth - width - 4);
          const nextY = clamp(dog.y + (dog.ty - dog.y) * 0.02 * speed, 4, window.innerHeight - height - 4);
          if (hitsAny(nextX, nextY, width, height, textRects)) {
            wander(dog, width, height, textRects, doorRects);
          } else {
            dog.x = nextX;
            dog.y = nextY;
          }
        }
        if (Math.abs(dog.tx - dog.x) > 1) dog.facing = dog.tx >= dog.x ? 1 : -1;

        if (node) {
          let bounce = Math.sin(performance.now() / 120 + index) * (reduce ? 0 : 2);
          let hop = dog.hop > 0 ? -Math.sin((dog.hop / 18) * Math.PI) * 18 : 0;
          if (hitsAny(dog.x, dog.y + bounce + hop, width, height, textRects)) {
            hop = 0;
            bounce = 0;
          }
          node.style.transform = `translate(${dog.x}px, ${dog.y + bounce + hop}px) scaleX(${dog.facing})`;
        }
      });
      frame = requestAnimationFrame(tick);
    }

    state.current.forEach((dog, index) => {
      const { width, height } = dogSize(nodes.current[index]);
      wander(dog, width, height, visibleRects(TEXT), visibleRects(DOORS));
    });
    tick();
    return () => cancelAnimationFrame(frame);
  }, [mood]);

  useEffect(() => {
    if (!burst) return undefined;
    state.current.forEach((dog) => {
      dog.hop = 18;
    });
    return undefined;
  }, [burst]);

  useEffect(() => {
    function onMoveClick(event) {
      if (event.target.closest(".dog, .modal, .close, .door, .shot, button, a")) return;
      const textRects = visibleRects(TEXT);
      state.current.forEach((dog, index) => {
        const { width, height } = dogSize(nodes.current[index]);
        const tx = event.clientX - width / 2;
        const ty = event.clientY - height / 2;
        if (hitsAny(tx, ty, width, height, textRects)) return;
        dog.tx = tx;
        dog.ty = ty;
        dog.pause = 40;
      });
    }
    window.addEventListener("click", onMoveClick);
    return () => window.removeEventListener("click", onMoveClick);
  }, []);

  function pet(index, event) {
    event.stopPropagation();
    const dog = state.current[index];
    dog.hop = 18;
    dog.pause = 30;
    const id = `${Date.now()}-${index}`;
    setHearts((current) => [...current, { id, x: dog.x + 28, y: dog.y }]);
    window.setTimeout(() => {
      setHearts((current) => current.filter((heart) => heart.id !== id));
    }, 900);
  }

  return (
    <div className={`dogs mood-${mood}`} aria-hidden="false">
      {DOGS.map((dog, index) => (
        <button
          key={dog.id}
          type="button"
          className={`dog dog-${dog.kind}`}
          style={{ width: dog.size }}
          aria-label={dog.label}
          data-dog={dog.id}
          ref={(node) => {
            nodes.current[index] = node;
          }}
          onClick={(event) => pet(index, event)}
        >
          <DogArt kind={dog.kind} />
        </button>
      ))}
      {hearts.map((heart) => (
        <span key={heart.id} className="dog-heart" style={{ left: heart.x, top: heart.y }}>
          ♥
        </span>
      ))}
    </div>
  );
}
