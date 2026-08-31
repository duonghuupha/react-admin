import { useState } from "react";
import FormField  from "../../../common/FormField";

function CustomerDetailRightHeader(){
    return (
        <div className="customer-purchase-filter">
            <div className="customer-purchase-search">
                <label>Tìm kiếm</label>
                <input
                    type="text"
                    className="form-control"
                    value=""
                    placeholder="Mã phiếu bán..."
                    onChange={(e) => e.target.value}
                />
            </div>
            <div className="customer-purchase-date">
                <label>Từ ngày</label>
                <input
                    type="date"
                    className="form-control"
                    value=""
                    onChange={(e) => e.target.value}
                />
            </div>
            <div className="customer-purchase-date">
                <label>Đến ngày</label>
                <input
                    type="date"
                    className="form-control"
                    value=""
                    onChange={(e) => e.target.value}
                />
            </div>
            <div className="customer-purchase-search-button">
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={(e) => e.target.value}
                >
                    <i className="bi bi-search"></i>
                    <span>Tìm kiếm</span>
                </button>
            </div>
        </div>
    );
}

export default CustomerDetailRightHeader;