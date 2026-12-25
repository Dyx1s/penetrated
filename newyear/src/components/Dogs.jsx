import { useEffect, useRef, useState } from "react";
import { DOGS } from "../data.js";
import DogArt from "./DogArt.jsx";

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function blockingRects() {
  return [...document.querySelectorAll(".door, .hero-copy, .modal")].map((node) =>
    node.getBoundingClientRect()
  );
}

function hitsDoor(x, y, size, rects = blockingRects()) {
  return rects.some(
    (box) => x < box.right && x + size > box.left && y < box.bottom && y + size * 0.8 > box.top
  );
}

function pushOffDoors(dog, size) {
  const rects = blockingRects();
  const hit = rects.find(
    (box) =>
      dog.x < box.right &&
      dog.x + size > box.left &&
      dog.y < box.bottom &&
      dog.y + size * 0.8 > box.top
  );
  if (!hit) return false;
  const centerX = (hit.left + hit.right) / 2;
  const centerY = (hit.top + hit.bottom) / 2;
  const dx = dog.x + size / 2 - centerX;
  const dy = dog.y + size * 0.4 - centerY;
  if (Math.abs(dx) > Math.abs(dy)) dog.x += dx >= 0 ? 6 : -6;
  else dog.y += dy >= 0 ? 6 : -6;
  dog.tx = clamp(dog.x + (dx >= 0 ? 48 : -48), 8, window.innerWidth - size - 8);
  dog.ty = clamp(dog.y + (dy >= 0 ? 36 : -36), 8, window.innerHeight - size - 8);
  dog.pause = 12;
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

    function wander(dog, size) {
      const pad = 16;
      for (let attempt = 0; attempt < 12; attempt += 1) {
        const edge = Math.random();
        if (edge < 0.35) {
          dog.tx = Math.random() < 0.5 ? pad : window.innerWidth - size - pad;
          dog.ty = pad + Math.random() * (window.innerHeight - size - pad * 2);
        } else {
          dog.tx = pad + Math.random() * (window.innerWidth - pad * 2 - size);
          dog.ty = pad + Math.random() * (window.innerHeight - pad * 2 - size);
        }
        if (!hitsDoor(dog.tx, dog.ty, size)) break;
      }
      dog.pause = 18 + Math.random() * 40;
    }

    function tick() {
      const speed = reduce ? 0.35 : mood === "celebrate" ? 2.4 : mood === "sulk" ? 0.7 : 1.15;
      state.current.forEach((dog, index) => {
        if (dog.hop > 0) dog.hop -= 1;
        if (mood === "celebrate") {
          const calendar = document.querySelector(".calendar-wrap");
          if (calendar) {
            const box = calendar.getBoundingClientRect();
            const spots = [
              [box.left - 10, box.top + 20],
              [box.right - 70, box.top + 30],
              [box.left + 20, box.bottom - 70],
              [box.right - 80, box.bottom - 64],
              [box.left + box.width / 2 - 36, box.bottom - 58],
            ];
            dog.tx = spots[index][0];
            dog.ty = spots[index][1];
          }
        } else if (pushOffDoors(dog, 78)) {
          // Keep gift doors and the letter readable while the dogs wander.
        } else if (dog.pause > 0) {
          dog.pause -= 1;
        } else if (Math.hypot(dog.tx - dog.x, dog.ty - dog.y) < 8) {
          wander(dog, 80);
        }

        dog.x += (dog.tx - dog.x) * 0.02 * speed;
        dog.y += (dog.ty - dog.y) * 0.02 * speed;
        dog.x = clamp(dog.x, 4, window.innerWidth - 90);
        dog.y = clamp(dog.y, 4, window.innerHeight - 78);
        if (Math.abs(dog.tx - dog.x) > 1) dog.facing = dog.tx >= dog.x ? 1 : -1;

        const node = nodes.current[index];
        if (node) {
          const bounce = Math.sin((performance.now() / 120) + index) * (reduce ? 0 : 2);
          const hop = dog.hop > 0 ? -Math.sin((dog.hop / 18) * Math.PI) * 18 : 0;
          node.style.transform = `translate(${dog.x}px, ${dog.y + bounce + hop}px) scaleX(${dog.facing})`;
        }
      });
      frame = requestAnimationFrame(tick);
    }

    state.current.forEach((dog) => wander(dog, 80));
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
      state.current.forEach((dog) => {
        dog.tx = event.clientX - 36;
        dog.ty = event.clientY - 30;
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
