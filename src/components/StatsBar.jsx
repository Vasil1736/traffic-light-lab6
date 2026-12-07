
function StatsBar({
    counts,
    totalClicks,
    currentSignal,
    orientation,
    onToggleOrientation
}) {
    const signalNames = {
        red: "Червоний",
        yellow: "Жовтий",
        green: "Зелений"
    };

    return (
        <div className="space-y-4">
            <div className="stats stats-vertical sm:stats-horizontal shadow-sm bg-base-100 w-full">
                <div className="stat">
                    <div className="stat-title">🔴 Червоний</div>
                    <div className="stat-value text-error">
                        {counts.red}
                    </div>
                </div>

                <div className="stat">
                    <div className="stat-title">🟡 Жовтий</div>
                    <div className="stat-value text-warning">
                        {counts.yellow}
                    </div>
                </div>

                <div className="stat">
                    <div className="stat-title">🟢 Зелений</div>
                    <div className="stat-value text-success">
                        {counts.green}
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-3">
                <div>
                    <p className="font-semibold">
                        Усього натискань: {totalClicks}
                    </p>

                    <p className="text-base-content/70">
                        Активний сигнал: {signalNames[currentSignal]}
                    </p>
                </div>

                {onToggleOrientation && (
                    <button
                        className="btn btn-outline btn-primary"
                        onClick={onToggleOrientation}
                    >
                        Змінити орієнтацію (
                        {orientation === "vertical" ? "Вертикальна" : "Горизонтальна"}
                        )
                    </button>
                )}
            </div>
        </div>
    );
}

export default StatsBar;
