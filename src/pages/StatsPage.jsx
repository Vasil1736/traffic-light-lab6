
import { useTrafficLights } from "../context/TrafficLightsContext";
import StatsBar from "../components/StatsBar";

function StatsPage() {
    const {
        counts,
        totalClicks,
        currentSignal,
        orientation,
        isAutomatic
    } = useTrafficLights();

    return (
        <div>
            <h1>Статистика</h1>

            <StatsBar
                counts={counts}
                totalClicks={totalClicks}
                currentSignal={currentSignal}
                orientation={orientation}
            />

            <p>
                Режим роботи: {isAutomatic ? "Автоматичний" : "Ручний"}
            </p>
        </div>
    );
}

export default StatsPage;
