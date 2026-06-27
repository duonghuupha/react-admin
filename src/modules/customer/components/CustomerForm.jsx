import { useEffect, useState } from "react";
import FormFiled from "../../../common/FormField";

function CustomerForm({data, onChange}){
    const defaultForm = {
        code: '', name: '', phone: '', address: ''
    };
    const [form, setForm] = useState(defaultForm);

    const generateCode = () => {
        const randomNumber = Math.floor(100000 + Math.random() * 900000);
        return 'KH-'+randomNumber.toString();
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

    return (
        <>
            <div className="form-row">
                <FormFiled col="col-6" label="Mã khách hàng" name="code" format="text" value={form.code} required placeholder="Mã khách hàng..." onChange={handleChange}/>
                <FormFiled col="col-6" label="Tên khách hàng" name="name" format="text" value={form.name} required placeholder="Tên khách hàng..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-6" label="Điện thoại" name="phone" format="text" value={form.phone} required placeholder="Điện thoại..." onChange={handleChange}/>
                <FormFiled col="col-6" label="Địa chỉ" name="address" format="text" value={form.address} placeholder="Địa chỉ..." onChange={handleChange}/>
            </div>
        </>
    );
}

export default CustomerForm;