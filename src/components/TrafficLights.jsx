
import { useState, useEffect } from "react";
import Light from "./Light";
import StatsBar from "./StatsBar";

const signalCycle = ["red", "yellow", "green", "yellow"];

function TrafficLights() {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [isAutomatic, setIsAutomatic] = useState(false);

  const [counts, setCounts] = useState({
    red: 0,
    yellow: 0,
    green: 0
  });

  const [orientation, setOrientation] = useState("vertical");

  // Поточний колір визначається за індексом фази
  const currentSignal = signalCycle[phaseIndex];

  // Автоматичне перемикання світлофора
  useEffect(() => {
    if (!isAutomatic) {
      return;
    }

    const timerId = setInterval(() => {
      setPhaseIndex(previous => (previous + 1) % signalCycle.length);
    }, 1000);

    // Очищення таймера при зупинці або видаленні компонента
    return () => {
      clearInterval(timerId);
    };
  }, [isAutomatic]);

  // Ручне перемикання кольору
  function handleSelect(color) {
    const index = signalCycle.indexOf(color);

    setPhaseIndex(index);

    setCounts(previous => ({
      ...previous,
      [color]: previous[color] + 1
    }));
  }

  function toggleOrientation() {
    setOrientation(previous =>
      previous === "vertical" ? "horizontal" : "vertical"
    );
  }

  const totalClicks = counts.red + counts.yellow + counts.green;

  return (
    <div>
      <div className="mode-controls">
        <button
          onClick={() => setIsAutomatic(true)}
          disabled={isAutomatic}
        >
          Запустити
        </button>

        <button
          onClick={() => setIsAutomatic(false)}
          disabled={!isAutomatic}
        >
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
          onSelect={handleSelect}
          disabled={isAutomatic}
        />

        <Light
          color="yellow"
          active={currentSignal === "yellow"}
          onSelect={handleSelect}
          disabled={isAutomatic}
        />

        <Light
          color="green"
          active={currentSignal === "green"}
          onSelect={handleSelect}
          disabled={isAutomatic}
        />
      </div>

      <StatsBar
        counts={counts}
        totalClicks={totalClicks}
        currentSignal={currentSignal}
        orientation={orientation}
        onToggleOrientation={toggleOrientation}
      />
    </div>
  );
}

export default TrafficLights;
