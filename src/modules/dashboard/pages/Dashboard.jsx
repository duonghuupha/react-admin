import StatCard from '../components/StatCard';
import RecentOrders from '../components/RecentOrders';
import DashboardChart from '../components/DashboardChart';
import "../dashboard.css";

import useDashboard from '../hooks/useDashboard';
import {formatMoney} from "../../../utils/settings";

function Dashboard(){

    const {summary, latest_orders, loading, error, reload} = useDashboard();

    return (
        <div className='dashboard'>
            <div className='dashboard-stats'>
                <StatCard
                    title="Doanh thu hôm nay"
                    value={loading ? "..." : formatMoney(summary.revenue_today)}
                    icon="bi-cash-stack"
                    color="primary"
                />
                <StatCard
                    title="Đơn hàng"
                    value={loading ? "..." : (summary.total_orders || 0)}
                    icon="bi-receipt"
                    color="success"
                />

                <StatCard
                    title="Sắp hết hàng"
                    value={loading ? "..." : (summary.low_stock || 0)}
                    icon="bi-box-seam"
                    color="warning"
                />

                <StatCard
                    title="Khách hàng"
                    value={loading ? "..." : (summary.total_customers || 0)}
                    icon="bi-people"
                    color="danger"
                />
            </div>
            {error && (
                <div className="alert alert-danger d-flex justify-content-between align-items-center">
                    <span>{error}</span>
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={reload}
                    >
                        Tải lại
                    </button>
                </div>
            )}
            <div className='dashboard-content'>
                <RecentOrders
                    orders={latest_orders}
                    loading={loading}
                    error={error}
                    onReload={reload}
                />
                <DashboardChart/>
            </div>
        </div>
    );
}

export default Dashboard;