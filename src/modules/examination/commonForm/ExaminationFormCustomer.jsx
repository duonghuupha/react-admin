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
                <FormField col="col-6" label="Điện thoại" name="phone" format="text" value={customerForm.phone} required placeholder="Số điện thoại..." onChange={handleChange}/>
                <FormField col="col-6" label="Địa chỉ" name="address" format="text" value={customerForm.address} placeholder="Địa chỉ..." onChange={handleChange}/>
            </div>
            <fieldset className="customer-pet-fieldset">
                <div className="form-row">
                    <FormField col="col-4" label="Tên thú cưng" name="name_pet" format="text" value="" required placeholder="Tên thú cưng..." onChange={handleChange}/>
                    <FormField col="col-4" label="Giống thú cưng" name="breed_id" type="select" value="" required placeholder="Giống thú cưng..." onChange={handleChange}/>
                    <FormField col="col-4" label="Màu lông" name="color" format="text" value="" required placeholder="Màu lông..." onChange={handleChange}/>

                </div>
                <div className="form-row">
                    <FormField col="col-4" label="Ngày sinh" name="birthday" type="date" value="" required placeholder="Ngày sinh..." onChange={handleChange}/>
                    <FormField col="col-4" label="Giới tính" name="gender" type="select" value="" required placeholder="Giới tính..." onChange={handleChange}/>
                    <FormField col="col-4" label="Mã chíp" name="microchip" format="text" value="" required placeholder="Mã chíp..." onChange={handleChange}/>
                </div>
                <div className="form-row">
                    <FormField col="col-12" label="Ghi chú" name="note" format="text" value="" required placeholder="Ghi chú..." onChange={handleChange}/>
                </div>
            </fieldset>
        </>
    );
}

export default ExaminationFormCustomer;