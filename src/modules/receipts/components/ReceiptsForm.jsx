import {useEffect, useState, useRef} from "react";
import FormField from "../../../common/FormField";

function ReceiptsForm({data, comboCustomer, onChange}){
    const defaultForm = {
        code: '', customer_id: '', cash_amount: 0, bank_amount: 0, date_receipt: new Date().toLocaleDateString('vi-VN')
    };
    const [form, setForm] = useState(defaultForm);

    const customerOptions = (comboCustomer || []).map(item => ({
        value: item.id,
        label: item.title || item.name,
        phone: item.phone,
        address: item.address
    }));
    const debounceRef = useRef(null);

    const generateCode = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        const random = Math.random()
            .toString(36)
            .substring(2, 6)
            .toUpperCase();
        return `PT-${year}${month}${day}-${random}`;
    };

    useEffect(() => {
        const initForm = data
            ? data
            : {...defaultForm, code: generateCode()};
        setForm(initForm);
        onChange?.(initForm);
    }, [data]);

    const handleChange = (name, value) => {
        const newForm = {...form, [name] : value};
        setForm(newForm);
        onChange?.(newForm);
    };
    console.log(form);

    return (
        <>
            <div className="form-row">
                <FormField col="col-6" label="Mã phiếu thu" name="code" format="text" value={form.code} required placeholder="Mã phiếu thu..." onChange={handleChange}/>
                <FormField col="col-6" label="Ngày thu tiền" name="date_receipt" type="date" value={form.date_receipt} required placeholder="Ngày thu tiền..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormField
                    required
                    col="col-12"
                    label="Khách hàng"
                    name="customer_id"
                    type="select"
                    value={form.customer_id}
                    onChange={handleChange}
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
                />            </div>
            <div className="form-row">
                <FormField col="col-6" label="Tiền mặt" name="cash_amount" format="currency" value={form.cash_amount} required placeholder="Tiền mặt..." onChange={handleChange}/>
                <FormField col="col-6" label="Chuyển khoản" name="bank_amount" format="currency" value={form.bank_amount} required placeholder="Chuyển khoản..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormField col="col-12" label="Ghi chú" name="note" type="textarea" format="text" value={form.note} required placeholder="Ghi chú..." onChange={handleChange}/>
            </div>
        </>
    );
}

export default ReceiptsForm;