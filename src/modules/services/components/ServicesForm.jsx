import { useEffect, useState } from "react";
import FormFiled from "../../../common/FormField";

function ServicesForm({data, onChange}){
    const defaultForm = {
        code: '', name: '', type: 'medical', price: 0, duration: 0, status: 1, note: ''
    };
    const [form, setForm] = useState(defaultForm);

    const generateCode = () => {
        const randomNumber = Math.floor(100000 + Math.random() * 900000);
        return randomNumber.toString();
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
                <FormFiled col="col-6" label="Mã dịch vụ" name="code" format="text" value={form.code} required placeholder="Mã dịch vụ..." onChange={handleChange}/>
                <FormFiled col="col-6" type="select" label="Loại dịch vụ" name="type" format="text" 
                value={form.type} required placeholder="Loại dịch vụ..." onChange={handleChange} options={[
                    {value: 'medical', label: 'Khám chữa bệnh'},
                    {value: 'beauty', label: 'Spa - Grooming'}
                ]}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-12" label="Tên dịch vụ" name="name" format="text" value={form.name} required placeholder="Tên dịch vụ..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-6" label="Giá dịch vụ" name="price" format="currency" value={form.price} required placeholder="Giá dịch vụ..." onChange={handleChange}/>
                <FormFiled col="col-6" label="Thời gian thực hiện (p)" name="duration" type="number" value={form.duration} required placeholder="Thời gian thực hiện..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-12" label="Ghi chú" name="note" type="textarea" format="text" value={form.note} required placeholder="Ghi chú..." onChange={handleChange}/>
            </div>
        </>
    );
}

export default ServicesForm;