import {useEffect, useState, useRef, useMemo} from "react";
import FormField from "../../../common/FormField";
import {toDisplayDate, todayDisplay} from "../../../utils/dateUtils";
import {RECEIPT_TYPES, RECEIPT_TYPE_OPTIONS} from "../../../utils/receipts/receiptTypes";
import {useToast} from "../../../context/ToastContext";

function ReceiptsForm({data, comboCustomer, customerDebt, fetchCustomerDebt, onSearch, onChange}){
    const defaultForm = {
        code: '', customer_id: '', types: RECEIPT_TYPES.DEBT, cash_amount: 0, bank_amount: 0, date_receipt: todayDisplay(), note: ''
    };
    const [form, setForm] = useState(defaultForm);
    const {toast} = useToast();

    const customerOptions = useMemo(() => {
        return (comboCustomer || []).map(item => ({
            value: item.id,
            label: item.title || item.name,
            phone: item.phone,
            address: item.address
        }));
    }, [comboCustomer]);

    const debounceRef = useRef(null);

    useEffect (() => {
        return () => {
            clearTimeout(debounceRef.current)
        }
    })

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
        let initForm;
        if(data){
            initForm = {...data, date_receipt: toDisplayDate(data.date_receipt)};
        }else{
            initForm = {...defaultForm, code: generateCode()};
        }
        setForm(initForm);
        onChange?.(initForm);
    }, [data]);

    const handleChange = async (name, value) => {
        let newForm = {...form, [name] : value};
        // Doi loai phieu thu, neu la khach hang thi lay no cua khach hang
        if(name === "types"){
            if(value === "other"){
                newForm.customer_id = 0;
                newForm.cash_amount = 0;
                newForm.bank_amount = 0;
            }
        }
        // chon khach hang, lay no cua khach hang
        if(name === "customer_id" && value && newForm.types === "debt"){
            if(value){
                const debt = await fetchCustomerDebt(value);
                if (debt) {
                    const currentDebt = Number(debt.current_debt || 0);
                    // Khách không còn nợ hoặc đang dư tiền
                    if (currentDebt <= 0) {
                        toast.warning(
                            currentDebt === 0
                                ? "Khách hàng hiện không còn công nợ."
                                : `Khách hàng đang dư ${Math.abs(currentDebt).toLocaleString("vi-VN")} đ tại cửa hàng.`
                        );
                        newForm = {
                            ...newForm,
                            customer_id: null,
                            cash_amount: 0,
                            bank_amount: 0,
                        };
                    } else {
                        // Tự động điền số tiền phải thu
                        newForm = {
                            ...newForm,
                            cash_amount: currentDebt,
                            bank_amount: 0,
                        };
                    }
                }
            }
        }
        setForm(newForm);
        onChange?.(newForm);
    };

    return (
        <>
            <div className="form-row">
                <FormField col="col-6" label="Mã phiếu thu" name="code" format="text" value={form.code} required disabled placeholder="Mã phiếu thu..." onChange={handleChange}/>
                <FormField col="col-6" label="Ngày thu tiền" name="visit_date" type="date" value={form.date_receipt} required placeholder="Ngày thu tiền..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormField
                    required
                    col="col-12"
                    name="types"
                    type="select"
                    value={form.types}
                    options={RECEIPT_TYPE_OPTIONS}
                    onChange={handleChange}
                    label="Loại phiếu thu"
                    placeholder="Chọn loại phiếu thu"
                />
            </div>
            <div className="form-row">
                <FormField
                    required={form.types === RECEIPT_TYPES.DEBT}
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
                            }, 200);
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