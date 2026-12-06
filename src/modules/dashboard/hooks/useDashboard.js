import { useEffect, useState } from "react";
import { getDashboardApi } from "../services/dashboard.service";

export default function useDashboard() {
    const [dashboard, setDashboard] = useState({
        summary: {},
        latest_orders: [],
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Trigger tải lại dữ liệu
    const [reloadKey, setReloadKey] = useState(0);

    // Lấy dữ liệu Dashboard
    const fetchDashboard = async () => {
        try {
            setLoading(true);
            setError("");
            const res = await getDashboardApi();
            // Dữ liệu trả về từ API
            const data = res.data || {};
            setDashboard({
                summary: data.summary || {},
                latest_orders: data.latest_orders || [],
            });
        } catch (err) {
            console.error("fetchDashboard error:", err);
            setError(err.message || "Không thể tải dữ liệu Dashboard");
        } finally {
            setLoading(false);
        }
    };
    // Tải lại dữ liệu
    const reload = () => {
        setReloadKey((key) => key + 1);
    };
    
    useEffect(() => {
        fetchDashboard();
    }, [reloadKey]);

    return {
        dashboard,
        summary: dashboard.summary,
        latest_orders: dashboard.latest_orders,
        loading,
        error,
        reload,
    };
}
