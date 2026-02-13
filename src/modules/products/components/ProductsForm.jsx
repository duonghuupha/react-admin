import { useEffect, useState } from "react";
import FormFiled from "../../../common/FormField";

function ProductsForm({data, comboUnits, comboCategories, onChange}){
    const [form, setForm] = useState({
        code: '', title: '', donvitinh_id: 0, loaisanpham_id: 0, imp_price: 0, exp_price: 0, is_vacxin: 0
    });

    const generateCode = () => {
        const randomNumber = Math.floor(100000 + Math.random() * 900000);
        return randomNumber.toString();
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
                <FormFiled col="col-6" label="Mã sản phẩm" name="code" format="text" value={form.code} required placeholder="Mã sản phẩm..." onChange={handleChange}/>
                <FormFiled col="col-6" label="Tên sản phẩm" name="title" type="date" format="text" value={form.title} required placeholder="Tên sản phẩm..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-6" type="select" label="Đơn vị tính" name="donvitinh_id" format="text" 
                value={form.donvitinh_id} required placeholder="Đơn vị tính..." onChange={handleChange} options={comboUnits}/>
                <FormFiled col="col-6" type="select" label="Loại sản phẩm" name="loaisanpham_id" format="text" 
                value={form.loaisanpham_id} required placeholder="Loại sản phẩm..." onChange={handleChange} options={comboCategories}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-4" label="Giá nhập" name="imp_price" format="currency" value={form.imp_price} required placeholder="Giá nhập..." onChange={handleChange}/>
                <FormFiled col="col-4" label="Giá bán" name="exp_price" format="currency" value={form.exp_price} required placeholder="Giá bán..." onChange={handleChange}/>
                <FormFiled col="col-4" type="select" label="Là vắc xin" name="is_vacxin" format="text" 
                value={form.is_vacxin} required placeholder="Là vắc xin..." onChange={handleChange} options={[
                    {id: 1, title: 'Có'},
                    {id: 0, title: 'Không'}
                ]}/>
            </div>
        </>
    );
}

export default ProductsForm;