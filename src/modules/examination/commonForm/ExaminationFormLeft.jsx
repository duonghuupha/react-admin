import { useState } from "react";
import FormField from "../../../common/FormField";

function ExaminationFormLeft(){
    return(
        <>
            <div className="form-row">
                <FormField col="col-4" label="So phieu kham" name="code" value="" onChange={() => e.target.value} required disabled />
                <FormField col="col-4" label="Ngay kham" type="date" name="visit_date" value="" onChange={() => e.target.value} required />
                <FormField col="col-4" label="Khach hang" name="customer_id" type="select" onChange={() => e.target.value} required />
            </div>
            <div className="form-row">
                <FormField col="col-6" label="Lua chon thu cung" name="pet_id" type="select" onChange={() => e.target.value} required />
                <FormField col="col-3" label="Can nang" name="weight" type="number" onChange={() => e.target.value} required />
                <FormField col="col-3" label="Nhiet do" name="temperature" type="number" onChange={() => e.target.value} required />
            </div>
        </>
    );
}

export default ExaminationFormLeft;