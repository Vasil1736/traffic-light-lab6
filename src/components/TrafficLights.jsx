
import Light from "./Light";

function TrafficLights({ orientation }) {
  return (
    <div className={`traffic-lights ${orientation}`}>
      <Light color="red" />
      <Light color="yellow" />
      <Light color="green" />
    </div>
  );
}

export default TrafficLights;
