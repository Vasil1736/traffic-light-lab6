
const API_URL = "https://script.google.com/macros/s/AKfycbwgIOOrDsCQga-m-I9dKMelqJPY9OYTHE_hQX4Ja3vmLGshbrnSoe-R4g0gp4g5WssOHA/exec";

async function request(url, options = {}) {
    const response = await fetch(url, options);
    const result = await response.json();

    if (!result.ok) {
        throw new Error(result.error?.message || "API request failed");
    }

    return result.data;
}

export async function getTrafficLights() {
    const data = await request(`${API_URL}?action=list`);
    return data.trafficLights;
}

export async function updateTrafficLight(id, currentSignal) {
    const data = await request(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
            action: "updateState",
            id: id,
            currentSignal: currentSignal
        })
    });

    return data.trafficLight;
}
