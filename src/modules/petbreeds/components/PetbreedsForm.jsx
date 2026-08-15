import { useEffect, useState } from "react";
import FormFiled from "../../../common/FormField";

function PetbreedsForm({data, onChange}){
    const defaultForm = {
        name: '', species: '', status: 1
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
                <FormFiled col="col-12" type="select" label="Loai vat" name="species" format="text" 
                value={form.species} required placeholder="Loai vat..." onChange={handleChange} options={[
                    {value: 'dog', label: 'Cho'},
                    {value: 'cat', label: 'Meo'}
                ]}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-12" label="Ten giong thu cung" name="name" format="text" value={form.name} required placeholder="Tên giongs thu cung..." onChange={handleChange}/>
            </div> 
        </>
    );
}

export default PetbreedsForm;