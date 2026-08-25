function CustomerDetailLeft({ customer }) {

    return (
        <div className="customer-detail-left">

            <div className="customer-detail-card">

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
                                {customer?.maxcc || "--"}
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