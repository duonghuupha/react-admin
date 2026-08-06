import {useState, useEffect, useRef} from "react";
import FormField from "../../../common/FormField";
import {toDisplayDate, todayDisplay} from "../../../utils/dateUtils";
import {EXPENSE_TYPES, EXPENSE_TYPE_OPTIONS} from "../../../utils/expenses/expenseTypes"
import {useToast} from "../../../context/ToastContext";

function ExpensesForm({data, comboSupplier, supplierDebt, fetchSupplierDebt, onChange}){
    const defaultForm = {
        code: '', supplier_id: '', types: EXPENSE_TYPES.DEBT, cash_amount: 0, bank_amount: 0, date_expense: todayDisplay(), note: ''
    };
    const [form, setForm] = useState(defaultForm);
    const {toast} = useToast();

    const generateCode = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        const random = Math.random()
            .toString(36)
            .substring(2, 6)
            .toUpperCase();
        return `PC-${year}${month}${day}-${random}`;
    };

    useEffect(() => {
        let initForm;
        if(data){
            initForm = {...data, date_expense: toDisplayDate(data.date_expense)};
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
                newForm.supplier_id = 0;
                newForm.cash_amount = 0;
                newForm.bank_amount = 0;
            }
        }
        // chon khach hang, lay no cua khach hang
        if(name === "supplier_id" && value && newForm.types === "debt"){
            if(value){
                const debt = await fetchSupplierDebt(value);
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
                            supplier_id: null,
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
                <FormField col="col-6" label="Mã phiếu chi" name="code" value={form.code} onChange={handleChange} required disabled/> 
                <FormField col="col-6" label="Ngày phiếu chi" name="date_expense" type="date" value={form.date_expense} onChange={handleChange} required/>
            </div>
            <div className="form-row">
                <FormField 
                    col="col-6"
                    label="Loại phiếu chi"
                    type="select"
                    name="types"
                    value={form.types}
                    onChange={handleChange}
                    options={EXPENSE_TYPE_OPTIONS}
                    required
                    placeholder="Chọn loại phiếu chi"        
                />
                <FormField
                    col="col-6"
                    label="Nhà cung cấp"
                    type="select"
                    name="supplier_id"
                    value={form.supplier_id}
                    onChange={handleChange}
                    options={comboSupplier}
                    required={form.types === EXPENSE_TYPES.DEBT}
                    placeholder="Chọn nhà cung cấp"    
                />
            </div>
            <div className="form-row">
                <FormField col="col-6" label="Số tiền mặt" name="cash_amount" format="currency" value={form.cash_amount} onChange={handleChange} required placeholder="Nhập số tiền mặt..."/>
                <FormField col="col-6" label="Số tiền chuyển khoản" name="bank_amount" format="currency" value={form.bank_amount} onChange={handleChange} required placeholder="Nhập số tiền chuyển khoản..."/> 
            </div>
            <div className="form-row">
                <FormField col="col-12" label="Ghi chú" name="note" type="textarea" format="text" value={form.note} onChange={handleChange} placeholder="Nhập ghi chú..." required/>
            </div>
        </>
    );
}

export default ExpensesForm;