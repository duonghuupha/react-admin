import { useEffect, useState } from "react";
import FormField from "../../../common/FormField";

function ExaminationFormCustomer({customerForm, onChange, onGeneralCode}){
    const handleChange = (name, value) => {
        onChange?.({
            ...customerForm,
            [name]: value
        });
    };

    return (
        <>
            <div className="form-row">
                <FormField 
                    col="col-6" 
                    label="Mã khách hàng"
                    labelAction={
                        <button
                            title="Tạo mới mã khách hàng"
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={onGeneralCode}
                        >
                            <i className="bi bi-arrow-clockwise"></i>
                        </button>
                    }
                    name="code" 
                    format="text" 
                    value={customerForm.code} 
                    required 
                    disabled 
                    placeholder="Mã khách hàng..." 
                    onChange={handleChange}
                />
                <FormField col="col-6" label="Tên khách hàng" name="name" format="text" value={customerForm.name} required placeholder="Tên khách hàng..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormField col="col-12" label="Điện thoại" name="phone" format="text" value={customerForm.phone} required placeholder="Số điện thoại..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormField col="col-12" label="Địa chỉ" name="address" format="text" value={customerForm.address} placeholder="Địa chỉ..." onChange={handleChange}/>
            </div>
        </>
    );
}

export default ExaminationFormCustomer;