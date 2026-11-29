
import TrafficLights from "./components/TrafficLights";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Світлофор</h1>

      <div className="traffic-container">
        <div>
          <h2>Вертикальний світлофор</h2>
          <TrafficLights orientation="vertical" />
        </div>
       

        <div>
          <h2>Горизонтальний світлофор</h2>
          <TrafficLights orientation="horizontal" />
        </div>
      </div>
    </div>
  );
}

export default App;
