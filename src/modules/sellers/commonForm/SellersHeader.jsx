import { useState, useEffect, useRef } from "react";

function SellersHeader({products, onAddProduct, onSearch}){
    return (
        <div className="imports-search mb-2">
            <input
                type="text"
                className="form-control"
                placeholder="Tìm hàng hóa theo mã hoặc tên"
            />
        </div>
    );
}

export default SellersHeader;