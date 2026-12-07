
import { useTrafficLights } from "../context/TrafficLightsContext";
import TrafficLights from "../components/TrafficLights";
import StatsBar from "../components/StatsBar";

function TrafficLightPage() {
    const {
        currentSignal,
        counts,
        totalClicks,
        orientation,
        isAutomatic,
        selectSignal,
        startAutomatic,
        stopAutomatic,
        toggleOrientation
    } = useTrafficLights();

    return (
        <div>
            <h1>Світлофор</h1>

            <TrafficLights
                currentSignal={currentSignal}
                orientation={orientation}
                isAutomatic={isAutomatic}
                onSelect={selectSignal}
                onStart={startAutomatic}
                onStop={stopAutomatic}
            />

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

export default TrafficLightPage;
