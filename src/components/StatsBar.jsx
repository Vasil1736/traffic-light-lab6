
function StatsBar({ counts, totalClicks, currentSignal, orientation, onToggleOrientation }) {
    return (
        <div className="stats">
            <h2>Статистика світлофора</h2>

            <div className="stats-items">
                <p>🔴 Red: {counts.red}</p>
                <p>🟡 Yellow: {counts.yellow}</p>
                <p>🟢 Green: {counts.green}</p>
            </div>

            <h3>Усього натискань: {totalClicks}</h3>
            <p>Активний сигнал: {currentSignal}</p>

            <button onClick={onToggleOrientation}>
                Змінити орієнтацію ({orientation === "vertical" ? "Vertical" : "Horizontal"})
            </button>
        </div>
    );
}

export default StatsBar;
