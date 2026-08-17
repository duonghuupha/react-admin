import { useEffect, useState } from "react";
import FormFiled from "../../../common/FormField";

function SupplierForm({data, comboUnits, comboCategories, onChange}){
    const defaultForm = {
        name: '', phone: '', address: ''
    };
    const [form, setForm] = useState(defaultForm);

    useEffect(() => {
        const initForm = data
            ? data
            : {...defaultForm};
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
                <FormFiled col="col-12" label="Tên nhà cung cấp" name="name" format="text" value={form.name} required placeholder="Tên nhà cung cấp..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-12" label="Điện thoại" name="phone" format="text" value={form.phone} required placeholder="Điện thoại..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-12" label="Địa chỉ" name="address" format="text" value={form.address} required placeholder="Địa chỉ..." onChange={handleChange}/>
            </div>
        </>
    );
}

export default SupplierForm;