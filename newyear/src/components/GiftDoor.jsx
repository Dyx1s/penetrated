export default function GiftDoor({ day, state, onOpen }) {
  const stateText =
    state === "locked" ? "ещё рано, зайка" : state === "opened" ? "открыть снова" : "можно открыть";

  return (
    <button
      type="button"
      className={`door ${state}`}
      role="listitem"
      data-date={day.date}
      onClick={() => onOpen(day, state)}
    >
      <span className="present">
        <span className="bow" aria-hidden="true">
          <span className="knot" />
        </span>
        <span className="lid" aria-hidden="true" />
        <span className="wrap">
          <span className="ribbon-v" aria-hidden="true" />
          <span className="ribbon-h" aria-hidden="true" />
          <span className="tag">
            <span className="num">{day.label.slice(0, 2)}</span>
            <span className="when">{day.label}</span>
            <span className="state">{stateText}</span>
          </span>
        </span>
        {state === "opened" ? <span className="opened-seal">открыто</span> : null}
      </span>
    </button>
  );
}
