import { useState, useRef, useLayoutEffect, useMemo, useEffect } from "react";
import FormField from "../../../common/FormField";
import { useToast } from "../../../context/ToastContext";
import ExaminationCustomerModal from "./ExaminationCustomerModal";

function ExaminationFormLeft({formData, comboCustomer, onSearch, onChange, onCreateCustomer}) {
    const leftRef = useRef(null);
    const [textareaHeight, setTextareaHeight] = useState(150);
    const {toast} = useToast();

    useLayoutEffect(() => {
        const content = leftRef.current;
        if (!content) return;
        const left = content.parentElement;
        if (!left) return;
        const updateHeight = () => {
            const rows = content.querySelectorAll(".form-row");
            const textareas = content.querySelectorAll("textarea");
            if (rows.length < 5 || textareas.length < 2) {
                return;
            }
            const lastRow = rows[4];
            const previousHeights = Array.from(textareas).map(
                textarea => textarea.style.height
            );
            textareas.forEach(textarea => {
                textarea.style.height = "0px";
            });
            const leftRect = left.getBoundingClientRect();
            const lastRowRect = lastRow.getBoundingClientRect();
            const availableHeight =leftRect.bottom - lastRowRect.bottom;
            const height = Math.floor(availableHeight / 2);
            textareas.forEach((textarea, index) => {
                textarea.style.height =
                    previousHeights[index];
            });
            setTextareaHeight(
                Math.max(100, height)
            );
        };
        requestAnimationFrame(updateHeight);
        const observer = new ResizeObserver(() => {
            requestAnimationFrame(updateHeight);
        });
        observer.observe(left);
        window.addEventListener("resize", updateHeight);
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", updateHeight);
        };
    }, []);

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

    const [showCustomerModal, setShowCustomerModal] = useState(false);
    const handleSubmitCustomer = async(formData) => {
        if(!formData?.name || !formData?.phone){
            toast.warning("Bạn chưa nhập đủ thông tin");
        }
        try{
            const res = await onCreateCustomer(formData);
            if(res.status !== "success"){
                toast.error("Thêm mới khách hàng không thành công");
                return;
            }
            const customer = res.data;
            onChange("customer_id", customer.new_customer_id);
            toast.success("Thêm mới khách hàng thành công");
            setShowCustomerModal(false);
        }catch(error){
            toast.error(error.message);
            return;
        }
    };
    
    return (
        <>
            <div ref={leftRef} className="examination-form-left-content">
                <div className="form-row">
                    <FormField col="col-4" label="Số phiếu khám" name="code" value={formData.code} placeholder="Số phiếu khám..." onChange={onChange} required disabled selectMinHeight={40}/>
                    <FormField col="col-4" label="Ngày khám" type="date" name="visit_date" value={formData.visit_date} placeholder="Ngày khám..." onChange={onChange} required selectMinHeight={40}/>
                    <FormField 
                        col="col-4" 
                        label="Khách hàng" 
                        labelAction={
                            <button
                                type="button"
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => setShowCustomerModal(true)}
                            >
                                + Thêm mới
                            </button>
                        }
                        name="customer_id" 
                        type="select" 
                        placeholder="Lựa chọn khách hàng..." 
                        onChange={onChange} 
                        required 
                        value={formData.customer_id}
                        options={customerOptions}
                        noOptionsMessage={() => "Không có dữ liệu"}
                        isClearable
                        selectMinHeight={40}
                        formatOptionLabel={(item) => (
                            <div>
                                <div style={{fontWeight: 600}}>
                                    {item.label}
                                </div>
                                <div style={{fontSize: "11px", color: "#6c757d"}}>
                                    {item.phone || ""} {item.address ? `- ${item.address}` : ""}
                                </div>
                            </div>
                        )}
                        onInputChange={(value, meta) => {
                            if(meta.action === "input-change"){
                                clearTimeout(debounceRef.current);
                                debounceRef.current = setTimeout(() => {
                                    onSearch(value);
                                }, 200)
                            }
                        }}
                        />
                </div>
                <div className="form-row">
                    <FormField col="col-6" label="Lựa chọn thú cưng" name="pet_id" type="select" placeholder="Lựa chọn thú cưng..." onChange={onChange} required />
                    <FormField col="col-3" label="Cân nặng" name="weight" type="number" value={formData.weight} placeholder="Cân nặng" onChange={onChange} required />
                    <FormField col="col-3" label="Nhiệt độ" name="temperature" type="number" value={formData.temperature} placeholder="Nhiệt độ" onChange={onChange} required />
                </div>
                <div className="form-row">
                    <FormField col="col-3" type="select" label="Tiêm phòng" name="vaccination_status"
                        value={formData.vaccination_status} required placeholder="Tình trạng tiêm phòng..." onChange={onChange} options={[
                            { value: 1, label: 'Đã tiêm phòng đủ' },
                            { value: 2, label: 'Đã tiêm chưa đủ' },
                            { value: 0, label: 'Chưa rõ' }
                        ]} />
                    <FormField col="col-3" type="select" label="Tẩy giun" name="deworming_status"
                        value={formData.deworming_status} required placeholder="Tình trạng tẩy giun..." onChange={onChange} options={[
                            { value: 1, label: 'Đã tẩy giun' },
                            { value: 0, label: 'Chưa rõ' }
                        ]} />
                    <FormField col="col-6" label="Tiểu sử " name="history" value={formData.history} placeholder="Thức ăn, bệnh cũ, tiêm phòng, tẩy giun..." onChange={onChange} required />
                </div>
                <div className="form-row">
                    <FormField col="col-12" className="symptoms" label="Triệu chừng" name="symptoms" value={formData.symptoms} placeholder="Triệu chứng..." type="textarea" onChange={onChange} rows={textareaHeight} required />
                </div>
                <div className="form-row">
                    <FormField col="col-12" className="clinical_exam" label="Thông tin khám lâm sàng" name="clinical_exam" value={formData.clinical_exam} placeholder="Thông tin khám lâm sàng..." type="textarea" onChange={onChange} rows={textareaHeight} required />
                </div>
            </div>
            <ExaminationCustomerModal
                open={showCustomerModal}
                onClose={() => setShowCustomerModal(false)}
                onSubmit={handleSubmitCustomer}
            />
        </>
    );
}

export default ExaminationFormLeft;