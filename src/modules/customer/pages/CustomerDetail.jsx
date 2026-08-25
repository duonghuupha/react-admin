import "../customer.css";
import { useState } from "react";

import CustomerDetailLeft from "../componentDetail/CustomerDetailLeft";
import CustomerDetailRight from "../componentDetail/CustomerDetailRight";

function CustomerDetail(){

    const customer = {
        id: 1217,
        maxcc: "KH-1217",
        name: "Nguyễn Văn A",
        phone: "0912345678",
        address: "Hà Nội"
    };

    return (
        <div className="customer-detail">

            <div className="row g-3">

                {/* Thông tin khách hàng */}
                <div className="col-12 col-lg-3">
                    <CustomerDetailLeft customer={customer}/>
                </div>

                {/* Lịch sử mua hàng */}
                <div className="col-12 col-lg-9">
                    <CustomerDetailRight/>
                </div>

            </div>

        </div>
    );
}

export default CustomerDetail;