import CustomerDetailRightHeader from "./CustomerDetailRightHeader";
import CustomerTableHistory from "./CustomerTableHistory";
import CustomerDetailMobileList from "./CustomerDetailMobileList";

function CustomerDetailRight({
    data, loading, page, pageSize, total,
    onPageChange, onPageSizeChange, setKeyword
}) {
    return (
        <div className="customer-detail-right">
            <div className="customer-detail-card">
                <div className="customer-detail-card-header">
                    <h5>Lịch sử mua hàng</h5>
                </div>
                <div className="customer-detail-card-body">
                    <CustomerDetailRightHeader onSearch={setKeyword} />
                    <div className="module-page">
                        <div className="module-table desktop-only">
                            <CustomerTableHistory
                                data={data}
                                loading={loading}
                                page={page}
                                pageSize={pageSize}
                                total={total}
                                onPageChange={onPageChange}
                                onPageSizeChange={onPageSizeChange}
                            />
                        </div>
                        <div className="mobile-only">
                            <CustomerDetailMobileList
                                data={data}
                                loading={loading}
                                page={page}
                                pageSize={pageSize}
                                total={total}
                                onPageChange={onPageChange}
                                onPageSizeChange={onPageSizeChange}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CustomerDetailRight;
