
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
        toggleOrientation,

        loadStatus,
        loadError,
        saveStatus,
        saveError,
        reloadTrafficLights,
        saveCurrentSignal
    } = useTrafficLights();

    return (
        <div>
            <h1>Світлофор</h1>

            {loadStatus === "loading" && (
                <p>Завантаження даних із сервера...</p>
            )}

            {loadStatus === "error" && (
                <div>
                    <p>Помилка завантаження: {loadError}</p>

                    <button onClick={reloadTrafficLights}>
                        Повторити
                    </button>
                </div>
            )}

            {loadStatus === "success" && (
                <p>Дані успішно завантажено із сервера.</p>
            )}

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

            <div>
                <button
                    onClick={saveCurrentSignal}
                    disabled={
                        loadStatus !== "success" ||
                        saveStatus === "saving"
                    }
                >
                    {saveStatus === "saving"
                        ? "Збереження..."
                        : "Зберегти стан на сервері"}
                </button>

                {saveStatus === "success" && (
                    <p>Стан успішно збережено на сервері.</p>
                )}

                {saveStatus === "error" && (
                    <p>Помилка збереження: {saveError}</p>
                )}
            </div>
        </div>
    );
}

export default TrafficLightPage;
