
function Light({ color, active, onSelect, disabled }) {
  const signalNames = {
    red: "Червоний",
    yellow: "Жовтий",
    green: "Зелений"
  };

  return (
    <button
      type="button"
      className={`light ${color} ${active ? "active" : ""} ${disabled ? "disabled" : ""}`}
      onClick={() => onSelect(color)}
      disabled={disabled}
      aria-label={`${signalNames[color]} сигнал`}
      aria-pressed={active}
    >
    </button>
  );
}

export default Light;
