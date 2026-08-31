import { useMemo, useState } from "react";
import CustomerDetailRightHeader from "./CustomerDetailRightHeader";
import CustomerTableHistory from "./CustomerTableHistory";

function CustomerDetailRight({data, loading, page, pageSize, total, onPageChange, onPageSizeChange, setKeyword, reload}) {
    return (
        <div className="customer-detail-right">
            <div className="customer-detail-card">
                {/* Header */}
                <div className="customer-detail-card-header">
                    <h5>Lịch sử mua hàng</h5>
                </div>
                {/* Body */}
                <div className="customer-detail-card-body">
                    {/* Filter */}
                    <CustomerDetailRightHeader/>
                    {/* Table */}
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
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CustomerDetailRight;