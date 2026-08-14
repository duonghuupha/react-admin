import { useEffect, useState } from "react";
import FormField from "../../../common/FormField";

function CateglobalForm ({data, title_label, onChange}){
    const defaultForm = {
        name: ''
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
                <FormField col="col-12" label={title_label === 0 ? "Ten don vi tinh" : "Ten loai san pham"} name="name" format="text" value={form.name} required placeholder={title_label === 0 ? 'Ten don vi tinh' : 'Ten loai san pham'} onChange={handleChange} />
            </div>
        </>
    );
}

export default CateglobalForm;