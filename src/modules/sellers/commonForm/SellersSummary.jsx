import { useState, useEffect, useRef } from "react";
import Select from "react-select";
import FormField from "../../../common/FormField";

function SellersSummary({ products, comboCustomer, customerDebt, formData, onSearch, onChange, onSubmit, onCancel}) {

    const [discountInput, setDiscountInput] = useState("");
    const [paidInput, setPaidInput] = useState("");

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

    const total_qty = products.reduce((sum, p) => {
        return sum + (p.quantity || 0)
    }, 0);

    const handleSelect = (selected) => {
        onChange("customer_id", selected?.value || "");
    };

    const formatMoney = (value) => {
        if (value === "" || value === null || value === undefined) return "";
        return Number(value).toLocaleString("vi-VN");
    };

    const parseMoney = (value) => {
        if (!value) return "";
        return value.replace(/\D/g, "");
    };

    // tổng tiền hàng
    const subTotal = products.reduce((sum, p) => sum + (p.total || 0), 0);

    // giảm giá
    const discount = Number(formData.discount_total) || 0;

    // sau giảm
    let finalTotal = subTotal;

    if (discount > 0) {
        if (discount <= 100) {
            finalTotal = subTotal - (subTotal * discount / 100);
        } else {
            finalTotal = subTotal - discount;
        }
    }

    if (finalTotal < 0) finalTotal = 0;

    // tiền khách đưa
    const paid = Number(formData.paid_amount) || 0;

    // tiền thừa / nợ
    const balance = paid - finalTotal;
    
    return (
        <div className="" style={{"fontSize": "16px"}}>
            {/* Mã phiếu */}
            <div className="mb-3">
                <FormField col="col-12" label="Số hóa đơn" name="code" value={formData.code} disabled/>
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
            <div className="mb-2">
                <span>Công nợ hiện tại</span>
                <span className={`float-end fw-bold ${customerDebt > 0 ? "text-danger" : "text-success"}`}>
                    {Number(customerDebt).toLocaleString("vi-VN")}
                </span>
            </div>
            <hr />
            {/* Tổng tiền */}
            <div className="d-flex justify-content-between mb-2">
                <span>Tổng số lượng sản phẩm</span>
                <span className="fw-bold">{total_qty.toLocaleString("vi-VN")}</span>
            </div>
            {/* Tổng tiền */}
            <div className="d-flex justify-content-between mb-2">
                <span>Tổng tiền sản phẩm</span>
                <span className="fw-bold">{total.toLocaleString("vi-VN")}</span>
            </div>
            <div className="mb-3">
                <label className="form-label">Giảm giá</label>
                <input
                    type="text"
                    inputMode="numeric"
                    className="form-control text-end"
                    value={
                        discountInput !== ""
                            ? formatMoney(discountInput)
                            : formatMoney(formData.discount_total)
                    }
                    onChange={(e) => {
                        const raw = parseMoney(e.target.value);
                        setDiscountInput(raw);
                        onChange("discount_total", raw); // 🔥 update formData
                    }}
                    onBlur={() => setDiscountInput("")}
                />

                <div className="small text-muted text-end">
                    {formData.discount_total <= 100 ? "% giảm" : "VNĐ"}
                </div>
            </div>
            <div className="d-flex justify-content-between mb-3 fw-bold">
                <span>Khách cần trả</span>
                <span className="text-primary">{formatMoney(finalTotal)}</span>
            </div>
            <div className="mb-3 fw-bold">
                <label className="form-label">Khách thanh toán</label>
                <input
                    type="text"
                    inputMode="numeric"
                    className="form-control text-end"
                    value={
                        paidInput !== ""
                            ? formatMoney(paidInput)
                            : formatMoney(formData.paid_amount)
                    }
                    onChange={(e) => {
                        const raw = parseMoney(e.target.value);

                        setPaidInput(raw);

                        onChange("paid_amount", raw); // 🔥 update formData
                    }}
                    onBlur={() => setPaidInput("")}
                />
            </div>
            <div className="d-flex justify-content-between mb-3">
                <span>
                    {balance >= 0 ? "Tiền thừa trả khách" : "Khách còn nợ"}
                </span>
                <span className={balance >= 0 ? "text-success" : "text-danger"}>
                    {formatMoney(Math.abs(balance))}
                </span>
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