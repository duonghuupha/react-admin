import StatCard from '../components/StatCard';
import RecentOrders from '../components/RecentOrders';
import DashboardChart from '../components/DashboardChart';
import "../dashboard.css";

function Dashboard(){

    return (
        <div className='dashboard'>
            <div className='dashboard-stats'>
                <StatCard title="Danh thu hôm nay" value="12.500.000" icon="bi-cash-stack" color="primary"/>
                <StatCard title="Đơn hàng" value="18" icon="bi-receipt" color="success"/>
                <StatCard title="Sắp hết hàng" value="5" icon="bi-box-seam" color="warning"/>
                <StatCard title="Khách hàng mới" value="3" icon="bi-people" color="danger"/>
            </div>

            <div className='dashboard-content'>
                <RecentOrders/>
                <DashboardChart/>
            </div>
        </div>
    );
}

export default Dashboard;