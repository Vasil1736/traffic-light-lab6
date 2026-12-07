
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
    <div className="w-full">
      <div className="flex flex-wrap justify-center gap-3 mt-4">
        <button
          className="btn btn-primary"
          onClick={onStart}
          disabled={isAutomatic}
        >
          Запустити
        </button>

        <button
          className="btn btn-error"
          onClick={onStop}
          disabled={!isAutomatic}
        >
          Зупинити
        </button>
      </div>

      <p className="text-center mt-3 font-medium" role="status">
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
