import "../customer.css";

import { useEffect, useState } from "react";
import useCustomer from "../hooks/useCustomer";
import {useToast} from "../../../context/ToastContext";

import CustomerHeader from "../components/CustomerHeader";
import CustomerTable from "../components/CustomerTable";
import CustomerMobileList from "../components/CustomerMobileList";

function CustomerPage(){
    const {customer, loadding, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload, createCustomerApi, updateCustomerApi, deleteCustomerApi} = useCustomer();
    return (
        <div className="module-page">
            {/*Header*/}
            <CustomerHeader
                keyword={keyword}
                onSearch={setKeyword}
                onCreate={""}
            />
            <div className="module-table desktop-only">
                <CustomerTable
                    data={customer}
                    loading={loadding}
                    page={page}
                    pageSize={pageSize}
                    total={total}
                    onPageChange={setPage}
                    onPageSizeChange={setPageSize}
                />
            </div>
            <div className="mobile-list">
                <CustomerMobileList
                    data={customer}
                    loading={loadding}
                    page={page}
                    pageSize={pageSize}
                />
            </div>
        </div>
    );
}

export default CustomerPage;