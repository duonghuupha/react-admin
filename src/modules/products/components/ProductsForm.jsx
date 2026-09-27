import { useEffect, useState } from "react";
import FormFiled from "../../../common/FormField";

function ProductsForm({data, comboUnits, comboCategories, onChange}){
    const defaultForm = {
        code: '', name: '', unit_id: 0, category_id: 0, import_price: 0, sell_price: 0, is_vacxin: 0, uoms: []
    };
    const [form, setForm] = useState(defaultForm);

    const generateCode = () => {
        const randomNumber = Math.floor(100000 + Math.random() * 900000);
        return randomNumber.toString();
    };

    useEffect(() => {
        const initForm = data
            ? {
                ...data,
                uoms: Array.isArray(data.uoms) ? data.uoms : []
            }
            : {...defaultForm, code: generateCode()};
        setForm(initForm);
        onChange?.(initForm);
    }, [data]);

    const handleChange = (name, value) => {
        const newForm = {...form, [name] : value};
        setForm(newForm);
        onChange?.(newForm);
    };

    const getAvilableUnits = (currentIndex = -1) => {
        const usedUnitIds = form.uoms
            .filter((_, index) => index !== currentIndex)
            .map(item => Number(item.unit_id));
        return (comboUnits || []).filter(option => {
            const unitId = Number(option.value);
            return unitId !== Number(form.unit_id) && !usedUnitIds.includes(unitId);
        });
    }

    const adduom = () => {
        const availableUnits = getAvilableUnits();
        if(availableUnits.length === 0) return;
        const newUom = {
            unit_id: availableUnits[0].value,
            conversion_factor: 1,
            sell_price: 0
        };

        const newForm = {...form, uoms: [...form.uoms, newUom]};
        setForm(newForm);
        onChange?.(newForm);
    };

    const updateUom = (index, name, value) => {
        const newUoms = form.uoms.map((item, i) => 
            i === index ? {...item, [name]: value} : item
        );
        const newForm = {...form, uoms: newUoms};
        setForm(newForm);
        onChange?.(newForm);
    };

    return (
        <>
            <div className="form-row">
                <FormFiled col="col-6" label="Mã sản phẩm" name="code" format="text" value={form.code} required placeholder="Mã sản phẩm..." onChange={handleChange}/>
                <FormFiled col="col-6" label="Tên sản phẩm" name="name" format="text" value={form.name} required placeholder="Tên sản phẩm..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-6" type="select" label="Đơn vị tính" name="unit_id" format="text" 
                value={form.unit_id} required placeholder="Đơn vị tính..." onChange={handleChange} options={comboUnits}/>
                <FormFiled col="col-6" type="select" label="Loại sản phẩm" name="category_id" format="text" 
                value={form.category_id} required placeholder="Loại sản phẩm..." onChange={handleChange} options={comboCategories}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-4" label="Giá nhập" name="import_price" format="currency" value={form.import_price} required placeholder="Giá nhập..." onChange={handleChange}/>
                <FormFiled col="col-4" label="Giá bán" name="sell_price" format="currency" value={form.sell_price} required placeholder="Giá bán..." onChange={handleChange}/>
                <FormFiled col="col-4" type="select" label="Là vắc xin" name="is_vacxin" format="text" 
                value={form.is_vacxin} required placeholder="Là vắc xin..." onChange={handleChange} options={[
                    {value: 1, label: 'Có'},
                    {value: 0, label: 'Không'}
                ]}/>
            </div>
        </>
    );
}

export default ProductsForm;