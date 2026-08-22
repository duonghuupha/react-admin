import { useState, useRef, useEffect } from "react";
import FormField from "../../../common/FormField";

function ExaminationFormLeft(){
    const leftRef = useRef(null);
    const [textareaHeight, setTextareaHeight] = useState(150);
    useEffect(() => {
        const updateHeight = () => {
            const content = leftRef.current;
            if (!content) return;
            const left = content.parentElement;
            if (!left) return;
            const rows = content.querySelectorAll(".form-row");
            if (rows.length < 5) return;
            const textarea1 = rows[3].querySelector("textarea");
            const textarea2 = rows[4].querySelector("textarea");
            if (!textarea1 || !textarea2) return;
            const leftHeight = left.clientHeight;
            const leftRect = left.getBoundingClientRect();
            const textarea1Rect = textarea1.getBoundingClientRect();
            const textarea2Rect = textarea2.getBoundingClientRect();
            const topSpace = textarea1Rect.top - leftRect.top;
            const bottomSpace = leftRect.bottom - textarea2Rect.bottom;
            const middleSpace =  textarea2Rect.top - textarea1Rect.bottom;
            const availableHeight = leftHeight - topSpace - bottomSpace - middleSpace;
            const height = Math.floor(availableHeight / 2);
            setTextareaHeight(Math.max(100, height));
        };
        requestAnimationFrame(updateHeight);
        const observer = new ResizeObserver(() => {
            requestAnimationFrame(updateHeight);
        });
        if (leftRef.current?.parentElement) {
            observer.observe(leftRef.current.parentElement);
        }
        window.addEventListener(
            "resize",
            updateHeight
        );
        return () => {
            observer.disconnect();
            window.removeEventListener(
                "resize",
                updateHeight
            );
        };
    }, []);
    return(
        <div ref={leftRef} className="examination-form-left-content">
            <div className="form-row">
                <FormField col="col-4" label="Số phiếu khám" name="code" value="" placeholder="Số phiếu khám..." onChange={() => e.target.value} required disabled />
                <FormField col="col-4" label="Ngày khám" type="date" name="visit_date" value="" placeholder="Ngày khám..." onChange={() => e.target.value} required />
                <FormField col="col-4" label="Khách hàng" name="customer_id" type="select" placeholder="Lựa chọn khách hàng..." onChange={() => e.target.value} required />
            </div>
            <div className="form-row">
                <FormField col="col-6" label="Lựa chọn thú cưng" name="pet_id" type="select" placeholder="Lựa chọn thú cưng..." onChange={() => e.target.value} required />
                <FormField col="col-3" label="Cân nặng" name="weight" type="number" placeholder="Cân nặng" onChange={() => e.target.value} required />
                <FormField col="col-3" label="Nhiệt độ" name="temperature" type="number" placeholder="Nhiệt độ" onChange={() => e.target.value} required />
            </div>
            <div className="form-row">
                <FormField col="col-3" type="select" label="Tiêm phòng" name="vaccination_status"  
                value="" required placeholder="Tình trạng tiêm phòng..." onChange={() => e.target.value} options={[
                    {value: 1, label: 'Đã tiêm phòng đủ'},
                    {value: 2, label: 'Đã tiêm chưa đủ'},
                    {value: 0, label: 'Chưa rõ'}
                ]}/>
                <FormField col="col-3" type="select" label="Tẩy giun" name="deworming_status"  
                value="" required placeholder="Tình trạng tẩy giun..." onChange={() => e.target.value} options={[
                    {value: 1, label: 'Đã tẩy giun'},
                    {value: 0, label: 'Chưa rõ'}
                ]}/>
                <FormField col="col-6" label="Tiểu sử " name="code" value="" placeholder="Thức ăn, bệnh cũ, tiêm phòng, tẩy giun..." onChange={() => e.target.value} required />
            </div>
            <div className="form-row">
                <FormField col="col-12" className="examination-textarea" label="Triệu chừng" name="symptoms" placeholder="Triệu chứng..." type="textarea" onChange={() => e.target.value} rows={textareaHeight} required/>
            </div>
            <div className="form-row">
                <FormField col="col-12" className="examination-textarea" label="Thông tin khám lâm sàng" name="clinical_exam" placeholder="Thông tin khám lâm sàng..." type="textarea" onChange={() => e.target.value} rows={textareaHeight} required/>
            </div>
        </div>
    );
}

export default ExaminationFormLeft;