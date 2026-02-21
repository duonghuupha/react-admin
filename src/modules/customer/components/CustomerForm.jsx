import { useEffect, useState } from "react";
import FormFiled from "../../../common/FormField";

function CustomerForm({data, onChange}){
    const [form, setForm] = useState({
        code: '', title: '', phone: '', address: '', ghi_chu: ''
    });

    const generateCode = () => {
        const randomNumber = Math.floor(100000 + Math.random() * 900000);
        return 'KH-'+randomNumber.toString();
    };

    useEffect(() => {
        if(!data){
            setForm(prev => ({
                ...prev,
                code: generateCode()
            }));
        }else{
            setForm(data);
        }
    }, [data]);

    const handleChange = (name, value) => {
        const newForm = {...form, [name] : value};
        setForm(newForm);
        onChange?.(newForm);
    };

    return (
        <>
            <div className="form-row">
                <FormFiled col="col-6" label="Mã khách hàng" name="code" format="text" value={form.code} required placeholder="Mã khách hàng..." onChange={handleChange}/>
                <FormFiled col="col-6" label="Tên khách hàng" name="title" format="text" value={form.title} required placeholder="Tên khách hàng..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-6" label="Điện thoại" name="phone" format="text" value={form.phone} required placeholder="Điện thoại..." onChange={handleChange}/>
                <FormFiled col="col-6" label="Địa chỉ" name="address" format="text" value={form.address} placeholder="Địa chỉ..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-12" label="Ghi chú" name="ghi_chu" format="text" value={form.ghi_chu} placeholder="Ghi chú..." onChange={handleChange}/>            
            </div>
        </>
    );
}

export default CustomerForm;