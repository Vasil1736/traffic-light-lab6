
import { Routes, Route } from "react-router";

import AppLayout from "./layouts/AppLayout";
import HomePage from "./pages/HomePage";
import TrafficLightPage from "./pages/TrafficLightPage";
import StatsPage from "./pages/StatsPage";
import NotFoundPage from "./pages/NotFoundPage";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="traffic-light" element={<TrafficLightPage />} />
        <Route path="stats" element={<StatsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
