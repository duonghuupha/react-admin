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
                <FormFiled col="col-12" type="select" label="Loài vật" name="species" format="text" 
                value={form.species} required placeholder="Loài vật..." onChange={handleChange} options={[
                    {value: 'dog', label: 'Chó'},
                    {value: 'cat', label: 'Mèo'}
                ]}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-12" label="Tên giống thú cưng" name="name" format="text" value={form.name} required placeholder="Tên giống thú cưng..." onChange={handleChange}/>
            </div> 
        </>
    );
}

export default PetbreedsForm;