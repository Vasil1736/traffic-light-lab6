
function Light({ color, active, onSelect, disabled }) {
  return (
    <div
      className={`light ${color} ${active ? "active" : ""} ${disabled ? "disabled" : ""
        }`}
      onClick={() => {
        if (!disabled) {
          onSelect(color);
        }
      }}
    >
    </div>
  );
}

export default Light;
