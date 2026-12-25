import { useEffect, useRef, useState } from "react";
import { DOGS } from "../data.js";
import CrewDog from "./CrewDog.jsx";

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

const KEEP_CLEAR = ".calendar-head, .tag, .opened-gift";

function stageNode() {
  return document.querySelector(".gift-stage");
}

function stageSize() {
  const stage = stageNode();
  return {
    width: stage?.clientWidth || window.innerWidth,
    height: stage?.clientHeight || window.innerHeight,
  };
}

function localRects(selector) {
  const stage = stageNode();
  if (!stage) return [];
  const origin = stage.getBoundingClientRect();
  return [...stage.querySelectorAll(selector)].map((node) => {
    const box = node.getBoundingClientRect();
    return {
      left: box.left - origin.left,
      right: box.right - origin.left,
      top: box.top - origin.top,
      bottom: box.bottom - origin.top,
      width: box.width,
      height: box.height,
    };
  });
}

function overlaps(x, y, width, height, box, pad = 8) {
  return (
    x < box.right + pad &&
    x + width > box.left - pad &&
    y < box.bottom + pad &&
    y + height > box.top - pad
  );
}

function hitsClear(x, y, width, height, rects = localRects(KEEP_CLEAR)) {
  return rects.some((box) => overlaps(x, y, width, height, box));
}

function dogSize(node) {
  if (!node) return { width: 78, height: 64 };
  return {
    width: (node.offsetWidth || 78) + 8,
    height: (node.offsetHeight || 64) + 10,
  };
}

function bounds(width, height) {
  const stage = stageSize();
  return {
    minX: 10,
    minY: 10,
    maxX: Math.max(10, stage.width - width - 10),
    maxY: Math.max(10, stage.height - height - 10),
  };
}

function randomInside(width, height) {
  const box = bounds(width, height);
  return {
    x: box.minX + Math.random() * Math.max(1, box.maxX - box.minX),
    y: box.minY + Math.random() * Math.max(1, box.maxY - box.minY),
  };
}

function clearTarget(dog, width, height) {
  for (let attempt = 0; attempt < 24; attempt += 1) {
    const spot = randomInside(width, height);
    if (!hitsClear(spot.x, spot.y, width, height)) return spot;
  }
  const doors = localRects(".door");
  if (doors.length) {
    const door = doors[Math.floor(Math.random() * doors.length)];
    const box = bounds(width, height);
    return {
      x: clamp(door.left + door.width * 0.15, box.minX, box.maxX),
      y: clamp(door.top + 8, box.minY, box.maxY),
    };
  }
  return randomInside(width, height);
}

function nudgeOffClear(dog, width, height) {
  const hit = localRects(KEEP_CLEAR).find((box) => overlaps(dog.x, dog.y, width, height, box));
  if (!hit) return false;
  const box = bounds(width, height);
  const spots = [
    { x: dog.x, y: hit.top - height - 10 },
    { x: dog.x, y: hit.bottom + 10 },
    { x: hit.left - width - 10, y: dog.y },
    { x: hit.right + 10, y: dog.y },
  ].map((spot) => ({
    x: clamp(spot.x, box.minX, box.maxX),
    y: clamp(spot.y, box.minY, box.maxY),
  }));
  const spot = spots.find((item) => !hitsClear(item.x, item.y, width, height)) || clearTarget(dog, width, height);
  dog.x = spot.x;
  dog.y = spot.y;
  dog.tx = spot.x;
  dog.ty = spot.y;
  dog.pause = 12;
  return true;
}

export default function Dogs({ mood, burst }) {
  const nodes = useRef([]);
  const state = useRef(
    DOGS.map((dog, index) => ({
      x: 24 + index * 36,
      y: 90 + (index % 3) * 48,
      tx: 80 + index * 40,
      ty: 160,
      facing: index % 2 === 0 ? 1 : -1,
      hop: 0,
      pause: 0,
    }))
  );
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    let frame = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function wander(dog, width, height) {
      const spot = clearTarget(dog, width, height);
      dog.tx = spot.x;
      dog.ty = spot.y;
      dog.pause = 16 + Math.random() * 36;
    }

    function tick() {
      const speed = reduce ? 0.4 : mood === "celebrate" ? 2.2 : mood === "sulk" ? 0.75 : 1.2;
      const stage = stageSize();
      state.current.forEach((dog, index) => {
        const node = nodes.current[index];
        const { width, height } = dogSize(node);
        const box = bounds(width, height);
        if (dog.hop > 0) dog.hop -= 1;

        if (mood === "celebrate") {
          const doors = localRects(".door");
          const door = doors[index % Math.max(doors.length, 1)];
          if (door) {
            const tx = clamp(door.left + (index % 2 === 0 ? 8 : door.width - width - 8), box.minX, box.maxX);
            const ty = clamp(door.top + door.height * 0.28, box.minY, box.maxY);
            if (!hitsClear(tx, ty, width, height)) {
              dog.tx = tx;
              dog.ty = ty;
            }
          }
        }

        if (nudgeOffClear(dog, width, height)) {
          // Keep the heading, dates, and opened gift readable.
        } else if (mood !== "celebrate" && dog.pause > 0) {
          dog.pause -= 1;
        } else if (mood !== "celebrate" && Math.hypot(dog.tx - dog.x, dog.ty - dog.y) < 10) {
          wander(dog, width, height);
        }

        const nextX = clamp(dog.x + (dog.tx - dog.x) * 0.035 * speed, box.minX, box.maxX);
        const nextY = clamp(dog.y + (dog.ty - dog.y) * 0.035 * speed, box.minY, box.maxY);
        if (hitsClear(nextX, nextY, width, height)) {
          wander(dog, width, height);
        } else {
          dog.x = nextX;
          dog.y = nextY;
        }
        if (Math.abs(dog.tx - dog.x) > 1) dog.facing = dog.tx >= dog.x ? 1 : -1;

        if (node) {
          const moving = Math.hypot(dog.tx - dog.x, dog.ty - dog.y) > 8 && dog.hop === 0;
          const bounce = Math.sin(performance.now() / 120 + index) * (reduce ? 0 : moving ? 2.4 : 1.2);
          const hop = dog.hop > 0 ? -Math.sin((dog.hop / 18) * Math.PI) * 16 : 0;
          node.style.transform = `translate(${dog.x}px, ${dog.y + bounce + hop}px) scaleX(${dog.facing})`;
          node.classList.toggle("is-walking", moving && !reduce);
          node.classList.toggle("is-idle", !moving && dog.hop === 0);
          node.classList.toggle("is-petted", dog.hop > 0);
        }
      });
      frame = requestAnimationFrame(tick);
    }

    state.current.forEach((dog, index) => {
      const { width, height } = dogSize(nodes.current[index]);
      const spot = clearTarget(dog, width, height);
      dog.x = spot.x;
      dog.y = spot.y;
      wander(dog, width, height);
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
      if (event.target.closest(".dog, .door, .opened-gift, button, a")) return;
      const stage = stageNode();
      if (!stage || !stage.contains(event.target)) return;
      const origin = stage.getBoundingClientRect();
      state.current.forEach((dog, index) => {
        const { width, height } = dogSize(nodes.current[index]);
        const box = bounds(width, height);
        const tx = clamp(event.clientX - origin.left - width / 2, box.minX, box.maxX);
        const ty = clamp(event.clientY - origin.top - height / 2, box.minY, box.maxY);
        if (hitsClear(tx, ty, width, height)) return;
        dog.tx = tx;
        dog.ty = ty;
        dog.pause = 36;
      });
    }
    window.addEventListener("click", onMoveClick);
    return () => window.removeEventListener("click", onMoveClick);
  }, []);

  function pet(index, event) {
    event.stopPropagation();
    const dog = state.current[index];
    dog.hop = 18;
    dog.pause = 28;
    const id = `${Date.now()}-${index}`;
    setHearts((current) => [...current, { id, x: dog.x + 24, y: dog.y }]);
    window.setTimeout(() => {
      setHearts((current) => current.filter((heart) => heart.id !== id));
    }, 900);
  }

  return (
    <div className={`dogs mood-${mood}`}>
      {DOGS.map((dog, index) => (
        <button
          key={dog.id}
          type="button"
          className={`dog dog-${dog.kind} is-idle`}
          style={{ width: dog.size }}
          aria-label={dog.label}
          data-dog={dog.id}
          ref={(node) => {
            nodes.current[index] = node;
          }}
          onClick={(event) => pet(index, event)}
        >
          <CrewDog index={index} />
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
