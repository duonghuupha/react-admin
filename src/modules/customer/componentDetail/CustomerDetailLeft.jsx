function SummaryCard({ title, value, tone = "neutral" }) {
    return (
        <div className={`customer-summary-item customer-summary-${tone}`}>
            <div className="customer-summary-label">{title}</div>
            <div className="customer-summary-value">{value}</div>
        </div>
    );
}

function CustomerDetailLeft({ customer, customerDebt }) {
    console.log("customerDebt: ", customerDebt);
    const formatMoney = (value) =>
        value === null || value === undefined
            ? "—"
            : `${Number(value).toLocaleString("vi-VN")}đ`;
    return (
        <div className="customer-detail-left customer-detail-left-stack">
            <div className="customer-detail-card customer-summary-card">
                <div className="customer-detail-card-header">
                    <h5>Tổng quan công nợ</h5>
                </div>
                <div className="customer-detail-card-body">
                    <div className="customer-summary-grid">
                        <SummaryCard
                            title="Tổng phát sinh"
                            value={formatMoney(customerDebt?.total_incurred)}
                            tone="incurred"
                        />
                        <SummaryCard
                            title="Tổng thanh toán"
                            value={formatMoney(customerDebt?.total_paid)}
                            tone="paid"
                        />
                        <SummaryCard
                            title="Công nợ hiện tại"
                            value={formatMoney(customerDebt?.current_debt)}
                            tone="debt"
                        />
                    </div>
                </div>    
            </div>
            <div className="customer-detail-card customer-info-card">
                <div className="customer-detail-card-header">
                    <h5>Thông tin khách hàng</h5>
                </div>
                <div className="customer-detail-card-body">
                    <div className="customer-detail-info">
                        <div className="customer-detail-field">
                            <div className="customer-detail-label">
                                Mã khách hàng
                            </div>
                            <div className="customer-detail-value customer-code">
                                {customer?.code || "--"}
                            </div>
                        </div>
                        <div className="customer-detail-field">
                            <div className="customer-detail-label">
                                Tên khách hàng
                            </div>
                            <div className="customer-detail-value">
                                {customer?.name || "--"}
                            </div>
                        </div>
                        <div className="customer-detail-field">
                            <div className="customer-detail-label">
                                Số điện thoại
                            </div>
                            <div className="customer-detail-value">
                                {customer?.phone || "--"}
                            </div>
                        </div>
                        <div className="customer-detail-field customer-detail-field-full">
                            <div className="customer-detail-label">
                                Địa chỉ
                            </div>
                            <div className="customer-detail-value">
                                {customer?.address || "--"}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CustomerDetailLeft;