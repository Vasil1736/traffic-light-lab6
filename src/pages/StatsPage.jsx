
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

    const signalNames = {
        red: "Червоний",
        yellow: "Жовтий",
        green: "Зелений"
    };

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold">Статистика</h1>
                <p className="text-base-content/70 mt-2">
                    Інформація про роботу світлофора
                </p>
            </div>

            <div className="stats stats-vertical lg:stats-horizontal shadow-sm bg-base-100 w-full">
                <div className="stat">
                    <div className="stat-title">Усього перемикань</div>
                    <div className="stat-value text-primary">
                        {totalClicks}
                    </div>
                    <div className="stat-desc">Загальна кількість натискань</div>
                </div>

                <div className="stat">
                    <div className="stat-title">Поточний сигнал</div>
                    <div className="stat-value text-lg">
                        {signalNames[currentSignal]}
                    </div>
                    <div className="stat-desc">Активний сигнал світлофора</div>
                </div>

                <div className="stat">
                    <div className="stat-title">Режим роботи</div>
                    <div className="stat-value text-lg">
                        {isAutomatic ? "Автоматичний" : "Ручний"}
                    </div>
                    <div className="stat-desc">Поточний режим керування</div>
                </div>
            </div>

            <div className="card bg-base-100 shadow-sm">
                <div className="card-body">
                    <h2 className="card-title">Детальна статистика</h2>

                    <StatsBar
                        counts={counts}
                        totalClicks={totalClicks}
                        currentSignal={currentSignal}
                        orientation={orientation}
                    />
                </div>
            </div>
        </div>
    );
}

export default StatsPage;
