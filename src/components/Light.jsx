
function Light({ color, active, onSelect }) {
  return (
    <div
      className={`light ${color} ${active ? "active" : ""}`}
      onClick={() => onSelect(color)}
    >
    </div>
  );
}

export default Light;
