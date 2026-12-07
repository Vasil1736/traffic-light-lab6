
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

    const signalNames = {
        red: "Червоний",
        yellow: "Жовтий",
        green: "Зелений"
    };

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold">Світлофор</h1>
                <p className="text-base-content/70 mt-2">
                    Керуйте сигналами світлофора та переглядайте його стан.
                </p>
            </div>

            {loadStatus === "loading" && (
                <div className="alert alert-info" role="status">
                    <span className="loading loading-spinner loading-md"></span>
                    <span>Завантаження даних із сервера...</span>
                </div>
            )}

            {loadStatus === "error" && (
                <div className="alert alert-error" role="alert">
                    <div>
                        <p>Помилка завантаження: {loadError}</p>
                        <button
                            className="btn btn-sm btn-outline mt-2"
                            onClick={reloadTrafficLights}
                        >
                            Повторити
                        </button>
                    </div>
                </div>
            )}

            {loadStatus === "success" && (
                <div className="alert alert-success" role="status">
                    Дані успішно завантажено із сервера.
                </div>
            )}

            <div className="card bg-base-100 shadow-sm">
                <div className="card-body items-center">
                    <div className="flex flex-wrap items-center justify-center gap-2">
                        <span className="badge badge-primary badge-lg">
                            Поточний сигнал: {signalNames[currentSignal]}
                        </span>

                        <span className="badge badge-outline">
                            {isAutomatic ? "Автоматичний режим" : "Ручний режим"}
                        </span>
                    </div>

                    <TrafficLights
                        currentSignal={currentSignal}
                        orientation={orientation}
                        isAutomatic={isAutomatic}
                        onSelect={selectSignal}
                        onStart={startAutomatic}
                        onStop={stopAutomatic}
                    />
                </div>
            </div>

            <div className="card bg-base-100 shadow-sm">
                <div className="card-body">
                    <h2 className="card-title">Статистика</h2>

                    <StatsBar
                        counts={counts}
                        totalClicks={totalClicks}
                        currentSignal={currentSignal}
                        orientation={orientation}
                        onToggleOrientation={toggleOrientation}
                    />
                </div>
            </div>

            <div className="card bg-base-100 shadow-sm">
                <div className="card-body">
                    <h2 className="card-title">Збереження даних</h2>

                    <p className="text-base-content/70">
                        Збережіть поточний сигнал на сервері.
                    </p>

                    <button
                        className="btn btn-primary"
                        onClick={saveCurrentSignal}
                        disabled={
                            loadStatus !== "success" ||
                            saveStatus === "saving"
                        }
                    >
                        {saveStatus === "saving" && (
                            <span className="loading loading-spinner loading-sm"></span>
                        )}

                        {saveStatus === "saving"
                            ? "Збереження..."
                            : "Зберегти стан на сервері"}
                    </button>

                    {saveStatus === "success" && (
                        <div className="alert alert-success" role="status">
                            Стан успішно збережено на сервері.
                        </div>
                    )}

                    {saveStatus === "error" && (
                        <div className="alert alert-error" role="alert">
                            Помилка збереження: {saveError}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default TrafficLightPage;
