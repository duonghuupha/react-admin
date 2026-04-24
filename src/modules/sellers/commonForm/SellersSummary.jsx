import { useState, useEffect, useRef } from "react";
import Select from "react-select";

function SellersSummary({ products, comboCustomer, formData, onSearch, onChange, onSubmit, onCancel}) {

    const [inputValue, setInputValue] = useState("");

    const debounceRef = useRef(null);

    const customerOptions = (comboCustomer || []).map(item => ({
        value: item.id,
        label: item.title || item.name,
        phone: item.phone,
        address: item.address
    }));

    const selectedCustomer = customerOptions.find(
        opt => opt.value === formData.customer_id
    ) || null;

    const total = products.reduce((sum, p) => {
        return sum + (p.total || 0)
    }, 0);

    const handleSelect = (selected) => {
        onChange("customer_id", selected?.value || "");
    };
    
    return (
        <div className="" style={{"fontSize": "16px"}}>
            {/* Mã phiếu */}
            <div className="mb-3">
                <label className="form-label">Số hóa đơn</label>
                <input className="form-control" value={formData.code} readOnly/>
            </div>
            {/* Khách hàng */}
            <div className="mb-3">
                <label className="form-label">Khách hàng</label>
                <Select
                    options={customerOptions}
                    placeholder={"Chọn khách hàng"}
                    value={selectedCustomer}
                    onChange={(selected) => {
                        handleSelect(selected);
                        //setInputValue(selected?.label || ""); // reset sau khi chọn
                    }}
                    onInputChange={(value, meta) => {
                        if(meta.action === "input-change"){
                            clearTimeout(debounceRef.current);
                            debounceRef.current = setTimeout(() => {
                                onSearch(value); // Gọi API
                            }, 300);
                        }
                    }}
                    isClearable
                    openMenuOnFocus
                    isSearchable
                    noOptionsMessage={() => "Không có dữ liệu"}
                    formatOptionLabel={(item) => (
                        <div>
                            <div style={{fontWeight: 600}}>
                                {item.label}
                            </div>
                            <div style={{fontSize: "13px", color: "#6c757d"}}>
                                {item.phone || ""} {item.address ? `- ${item.address}` : ""}
                            </div>
                        </div>
                    )}
                />
            </div>
            <hr />
            {/* Tổng tiền */}
            <div className="d-flex justify-content-between mb-2">
                <span>Tổng tiền hàng</span>
                <span className="fw-bold">{total.toLocaleString("vi-VN")}</span>
            </div>
            <div className="mb-3">
                <label className="form-label">Giảm giá</label>
                <input className="form-control"/>
            </div>
            <div className="d-flex justify-content-between mb-3 fw-bold">
                <span>Khách cần trả</span>
                <span className="text-primary">{total.toLocaleString("vi-VN")}</span>
            </div>
            <div className="mb-3 fw-bold">
                <label className="form-label">Khách thanh toán</label>
                <input className="form-control"/>
            </div>
            <div className="d-flex justify-content-between mb-3">
                <span>Tiền thừa trả khách</span>
                <span className="text-primary">{total.toLocaleString("vi-VN")}</span>
            </div>
            {/* Ghi chú */}
            <div className="mb-3">
                <label className="form-label">Ghi chú</label>
                <textarea className="form-control" rows="3" style={{resize: "none"}} onChange={(e) => onChange("note", e.target.value)}/>
            </div>
            {/* Button */}
            <div className="d-grid gap-2 mb-2" onClick={onSubmit}>
                <button className="btn btn-success">
                    Hoàn tất
                </button>
            </div>
            <div className="d-grid gap-2" onClick={onCancel}>
                <button className="btn btn-danger">
                    Hủy bỏ
                </button>
            </div>
        </div>
    )
}

export default SellersSummary;