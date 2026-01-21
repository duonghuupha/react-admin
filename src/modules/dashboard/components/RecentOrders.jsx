function RecentOrders(){
    return (
        <div className="dashboard-box">
            <div className="dashboard-box-header">Đơn hàng mới nhất</div>

            <table className="table table-sm">
                <thead>
                    <tr>
                        <th>Mã đơn</th>
                        <th>Khách hàng</th>
                        <th>Tổng tiền</th>
                        <th>Trạng thái</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>#DH001</td>
                        <td>Nguyễn Văn A</td>
                        <td>1.200.000 ₫</td>
                        <td><span className="badge bg-success">Hoàn tất</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default RecentOrders;