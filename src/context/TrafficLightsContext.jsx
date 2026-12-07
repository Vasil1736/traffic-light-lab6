
import { createContext, useContext, useState, useEffect } from "react";

const TrafficLightsContext = createContext(null);

const signalCycle = ["red", "yellow", "green", "yellow"];

export function TrafficLightsProvider({ children }) {
    const [phaseIndex, setPhaseIndex] = useState(0);
    const [isAutomatic, setIsAutomatic] = useState(false);

    const [counts, setCounts] = useState({
        red: 0,
        yellow: 0,
        green: 0
    });

    const [orientation, setOrientation] = useState("vertical");

    const currentSignal = signalCycle[phaseIndex];

    useEffect(() => {
        if (!isAutomatic) {
            return;
        }

        const timerId = setInterval(() => {
            setPhaseIndex(previous => (previous + 1) % signalCycle.length);
        }, 1000);

        return () => {
            clearInterval(timerId);
        };
    }, [isAutomatic]);

    function selectSignal(color) {
        if (isAutomatic) {
            return;
        }

        const index = signalCycle.indexOf(color);

        setPhaseIndex(index);

        setCounts(previous => ({
            ...previous,
            [color]: previous[color] + 1
        }));
    }

    function startAutomatic() {
        setIsAutomatic(true);
    }

    function stopAutomatic() {
        setIsAutomatic(false);
    }

    function toggleOrientation() {
        setOrientation(previous =>
            previous === "vertical" ? "horizontal" : "vertical"
        );
    }

    const totalClicks = counts.red + counts.yellow + counts.green;

    const value = {
        currentSignal,
        counts,
        totalClicks,
        orientation,
        isAutomatic,
        selectSignal,
        startAutomatic,
        stopAutomatic,
        toggleOrientation
    };

    return (
        <TrafficLightsContext.Provider value={value}>
            {children}
        </TrafficLightsContext.Provider>
    );
}

export function useTrafficLights() {
    const context = useContext(TrafficLightsContext);

    if (!context) {
        throw new Error(
            "useTrafficLights must be used inside TrafficLightsProvider"
        );
    }

    return context;
}
