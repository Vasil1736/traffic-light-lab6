
import Light from "./Light";

function TrafficLights({
  currentSignal,
  orientation,
  isAutomatic,
  onSelect,
  onStart,
  onStop
}) {
  return (
    <div>
      <div className="mode-controls">
        <button onClick={onStart} disabled={isAutomatic}>
          Запустити
        </button>

        <button onClick={onStop} disabled={!isAutomatic}>
          Зупинити
        </button>
      </div>

      <p className="mode-status">
        Режим: {isAutomatic ? "Автоматичний" : "Ручний"}
      </p>

      <div className={`traffic-lights ${orientation}`}>
        <Light
          color="red"
          active={currentSignal === "red"}
          onSelect={onSelect}
          disabled={isAutomatic}
        />

        <Light
          color="yellow"
          active={currentSignal === "yellow"}
          onSelect={onSelect}
          disabled={isAutomatic}
        />

        <Light
          color="green"
          active={currentSignal === "green"}
          onSelect={onSelect}
          disabled={isAutomatic}
        />
      </div>
    </div>
  );
}

export default TrafficLights;
