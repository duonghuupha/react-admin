import {formatMoney} from "../../../utils/settings";

function RecentOrders({orders = [], loading = false, error = "", onReload}) {
    // Hiển thị trạng thái đơn hàng
    const renderStatus = (status) => {
        const statusMap = {
            0: { label: 'Chờ xử lý', color: 'bg-warning text-dark' },
            1: { label: 'Hoàn tất', color: 'bg-success' },
            2: { label: 'Đã hủy', color: 'bg-danger' },
        };

        const item = statusMap[status] || {
            label: 'Không xác định',
            color: 'bg-secondary'
        };

        return (
            <span className={`badge ${item.color}`}>
                {item.label}
            </span>
        );
    };

    return (
        <div className="dashboard-box">
            <div className="dashboard-box-header d-flex justify-content-between align-items-center">
                <span>Đơn hàng mới nhất</span>
                {onReload && (
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        onClick={onReload}
                        disabled={loading}
                    >
                        <i className="bi bi-arrow-clockwise"></i>
                    </button>
                )}
            </div>
            <div className="table-responsive">
                <table className="table table-sm align-middle mb-0">
                    <thead>
                        <tr>
                            <th>Mã đơn</th>
                            <th>Khách hàng</th>
                            <th>Tổng tiền</th>
                            <th>Trạng thái</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="4" className="text-center py-4">
                                    Đang tải dữ liệu...
                                </td>
                            </tr>
                        ) : error ? (
                            <tr>
                                <td colSpan="4" className="text-center text-danger py-4">
                                    Không thể tải danh sách đơn hàng
                                </td>
                            </tr>
                        ) : orders.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="text-center text-muted py-4">
                                    Chưa có đơn hàng
                                </td>
                            </tr>
                        ) : (
                            orders.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.code || '-'}</td>
                                    <td>
                                        {item.customer_name || 'Khách lẻ'}
                                    </td>
                                    <td>
                                        {formatMoney(item.final_amount)}
                                    </td>
                                    <td>
                                        {renderStatus(item.status)}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default RecentOrders;
