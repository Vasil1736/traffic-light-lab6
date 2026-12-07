
import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback
} from "react";

import {
    getTrafficLights,
    updateTrafficLight
} from "../api/trafficLightsApi";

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

    const [serverRecords, setServerRecords] = useState([]);

    const [loadStatus, setLoadStatus] = useState("idle");
    const [loadError, setLoadError] = useState(null);

    const [saveStatus, setSaveStatus] = useState("idle");
    const [saveError, setSaveError] = useState(null);

    const currentSignal = signalCycle[phaseIndex];

    const reloadTrafficLights = useCallback(async () => {
        setLoadStatus("loading");
        setLoadError(null);

        try {
            const records = await getTrafficLights();

            setServerRecords(records);

            const mainRecord = records.find(
                record => record.id === "main"
            );

            if (!mainRecord) {
                throw new Error("Record main not found");
            }

            const index = signalCycle.indexOf(
                mainRecord.currentSignal
            );

            if (index === -1) {
                throw new Error("Unknown traffic light signal");
            }

            setPhaseIndex(index);
            setLoadStatus("success");
        } catch (error) {
            setLoadError(error.message);
            setLoadStatus("error");
        }
    }, []);

    useEffect(() => {
        reloadTrafficLights();
    }, [reloadTrafficLights]);

    useEffect(() => {
        if (!isAutomatic) {
            return;
        }

        const timerId = setInterval(() => {
            setPhaseIndex(previous =>
                (previous + 1) % signalCycle.length
            );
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

        if (index === -1) {
            return;
        }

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

    async function saveCurrentSignal() {
        if (saveStatus === "saving") {
            return;
        }

        setSaveStatus("saving");
        setSaveError(null);

        try {
            const updatedRecord = await updateTrafficLight(
                "main",
                currentSignal
            );

            setServerRecords(previous =>
                previous.map(record =>
                    record.id === updatedRecord.id
                        ? updatedRecord
                        : record
                )
            );

            setSaveStatus("success");
        } catch (error) {
            setSaveError(error.message);
            setSaveStatus("error");
        }
    }

    const totalClicks = counts.red + counts.yellow + counts.green;

    const value = {
        currentSignal,
        counts,
        totalClicks,
        orientation,
        isAutomatic,

        loadStatus,
        loadError,
        saveStatus,
        saveError,
        serverRecords,

        selectSignal,
        startAutomatic,
        stopAutomatic,
        toggleOrientation,

        reloadTrafficLights,
        saveCurrentSignal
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
