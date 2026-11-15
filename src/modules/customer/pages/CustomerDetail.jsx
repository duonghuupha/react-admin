import "../customer.css";
import { useState } from "react";

import useCustomerDetail from "../hooks/useCustomerDetail";

import CustomerDetailLeft from "../componentDetail/CustomerDetailLeft";
import CustomerDetailRight from "../componentDetail/CustomerDetailRight";

function CustomerDetail(){
    const {id, customerInfo, history, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload, fetchCustomerDebt, customerDebt} = useCustomerDetail();

    return (
        <div className="customer-detail">
            <div className="row g-3">
                {/* Thông tin khách hàng */}
                <div className="col-12 col-lg-3">
                    <CustomerDetailLeft customer={customerInfo} customerDebt={customerDebt}/>
                </div>
                {/* Lịch sử mua hàng */}
                <div className="col-12 col-lg-9">
                    <CustomerDetailRight
                        data={history}
                        loading={loading}
                        page={page}
                        pageSize={pageSize}
                        total={total}
                        onPageChange={setPage}
                        onPageSizeChange={setPageSize}
                        setKeyword={setKeyword}
                        reload={reload}
                    />
                </div>
            </div>
        </div>
    );
}

export default CustomerDetail;