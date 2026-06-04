import { Routes, Route, Navigate } from "react-router-dom";
import DevicesPage from "./pages/DevicesPage";
import DeviceDetailPage from "./pages/DeviceDetailPage";

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<DevicesPage />} />
            <Route path="/devices/:id" element={<DeviceDetailPage />} />
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
}