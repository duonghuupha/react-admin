import { useState } from "react";
import FormField from "../../../common/FormField";

function ExaminationFormLeft(){
    return(
        <div className="examination-form-left-content">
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
                <FormField col="col-12" className="examination-textarea" label="Triệu chừng" name="symptoms" placeholder="Triệu chứng..." type="textarea" onChange={() => e.target.value} rows={130} required/>
            </div>
            <div className="form-row">
                <FormField col="col-12" className="examination-textarea" label="Thông tin khám lâm sàng" name="clinical_exam" placeholder="Thông tin khám lâm sàng..." type="textarea" onChange={() => e.target.value} rows={130} required/>
            </div>
        </div>
    );
}

export default ExaminationFormLeft;