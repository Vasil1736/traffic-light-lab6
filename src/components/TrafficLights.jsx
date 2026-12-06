
import { useState } from "react";
import Light from "./Light";
import StatsBar from "./StatsBar";

function TrafficLights() {
  const [currentSignal, setCurrentSignal] = useState("red");

  const [counts, setCounts] = useState({
    red: 0,
    yellow: 0,
    green: 0
  });

  const [orientation, setOrientation] = useState("vertical");

  function handleSelect(color) {
    setCurrentSignal(color);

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
      <div className={`traffic-lights ${orientation}`}>
        <Light color="red" active={currentSignal === "red"} onSelect={handleSelect} />
        <Light color="yellow" active={currentSignal === "yellow"} onSelect={handleSelect} />
        <Light color="green" active={currentSignal === "green"} onSelect={handleSelect} />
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
