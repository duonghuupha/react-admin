import { useState, useEffect, useRef } from "react";
import Select from "react-select";
import FormField from "../../../common/FormField";
import {PAYMENT_METHOD, PAYMENT_METHOD_OPTIONS, PAYMENT_FIELDS} from "../../../utils/sellers/paymentMethods";
import {calculateSummary} from "../../../utils/sellers/summaryCalculator";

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

    const summary = calculateSummary({products, discount: formData.discount});

    // tong tien san pham
    const total = products.reduce((sum, p) => {
        return sum + (p.total || 0)
    }, 0);

    // tong so luong san pham
    const total_qty = products.reduce((sum, p) => {
        return sum + (p.quantity || 0)
    }, 0);

    const formatMoney = (value) => {
        if (value === "" || value === null || value === undefined) return "";
        return Number(value).toLocaleString("vi-VN");
    };

    // tổng tiền hàng
    const subTotal = products.reduce((sum, p) => sum + (p.total || 0), 0);

    // giảm giágiá
    const discount = Number(formData.discount) || 0;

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
        <div className="seller-summary" style={{"fontSize": "16px"}}>
            {/* Mã phiếu */}
            <div className="mb-2">
                <FormField col="col-12" label="Số hóa đơn" name="code" value={formData.code} disabled required/>
            </div>
            {/* Khách hàng */}
            <div className="mb-2">
                <FormField
                    required
                    col="col-12"
                    label="Khách hàng"
                    name="customer_id"
                    type="select"
                    value={formData.customer_id}
                    onChange={onChange}
                    options={customerOptions}
                    placeholder={"Chọn khách hàng"}
                    noOptionsMessage={() => "Không có dữ liệu"}
                    isClearable
                    selectMinHeight={45}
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
                    onInputChange={(value, meta) => {
                        if(meta.action === "input-change"){
                            clearTimeout(debounceRef.current);
                            debounceRef.current = setTimeout(() => {
                                onSearch(value); // Gọi API
                            }, 300);
                        }
                    }}
                />
            </div>
            <div className="mb-2">
                <div className="form-group col-12">
                    <label>
                        Công nợ hiện tại: 
                        <span className={`float-end fw-bold ${customerDebt > 0 ? "text-danger" : "text-success"}`}>
                            {Number(customerDebt).toLocaleString("vi-VN")}
                        </span>
                    </label>
                </div>
            </div>
            <hr />
            {/* Tổng sản phẩm */}
            <div className="mb-2">
                <div className="form-group col-12">
                    <label>
                        Tổng số lượng sản phẩm
                        <span className="fw-bold float-end">{summary.totalQty.toLocaleString("vi-VN")}</span>    
                    </label>
                </div>
            </div>
            {/* Tổng tiền */}
            <div className="mb-2">
                <div className="form-group col-12">
                    <label>
                        Tổng tiền sản phẩm
                        <span className="fw-bold float-end">{summary.totalAmount.toLocaleString("vi-VN")}</span>
                    </label>
                </div>
            </div>
            <div className="mb-2">
                <FormField 
                    col="col-12" 
                    label="Giảm giá" 
                    name="discount" 
                    format="currency"
                    value={formData.discount}
                    onChange={onChange}
                />
            </div>
            <div className="mb-2 fw-bold">
                <div className="form-group col-12">
                    <label>
                        Khách cần trả
                        <span className="text-primary float-end">{summary.finalTotal.toLocaleString("vi-VN")}</span>
                    </label>
                </div>
            </div>
            <div className="mb-2">
                <FormField 
                    required
                    col="col-12" 
                    label="Hình thức thanh toán" 
                    name="method" type="select" 
                    value={formData.method} 
                    onChange={onChange} 
                    options={PAYMENT_METHOD_OPTIONS}
                />
            </div>
            {PAYMENT_FIELDS[formData.method]?.map((field, index) => (
                <div className="mb-2" key={index}>
                    <FormField
                        required
                        col="col-12"
                        label={field.label}
                        name={field.name}
                        format="currency"
                        value={formData[field.name]}
                        onChange={onChange}
                    />
                </div>
            ))}
            <div className="mb-2">
                <div className="form-group col-12">
                    <label>
                        {balance >= 0 ? "Tiền thừa trả khách" : "Khách còn nợ"}
                        <span className={balance >= 0 ? "text-success float-end" : "text-danger float-end fw-bold"}>
                            {formatMoney(Math.abs(balance))}
                        </span>
                    </label>
                </div>
            </div>
            {/* Ghi chú */}
            <div className="mb-2">
                <FormField
                    col="col-12"
                    label="Ghi chú"
                    name="ghi_chu"
                    value={formData.ghi_chu}
                    onChange={onChange}
                    type="textarea"
                    rows={3}
                />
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