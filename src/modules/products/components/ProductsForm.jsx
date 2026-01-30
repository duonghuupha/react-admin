import { useEffect, useState } from "react";
import FormFiled from "../../../common/FormField";

function ProductsForm({data, onChange}){
    const [form, setForm] = useState({
        code: '', title: '', donvitinh_id: 0, loaisanpham_id: 0, imp_price: 0, exp_price: 0
    });

    useEffect(() => {
        if(data) setForm(data);
    }, [data]);

    const handleChange = (name, value) => {
        const newForm = {...form, [name] : value};
        setForm(newForm);
        onChange?.(newForm);
        console.log(newForm);
    };

    return (
        <>
            <div className="form-row">
                <FormFiled col="col-6" label="Mã sản phẩm" name="code" format="text" value={form.code} required placeholder="Mã sản phẩm..." onChange={handleChange}/>
                <FormFiled col="col-6" label="Tên sản phẩm" name="title" format="text" value={form.title} required placeholder="Tên sản phẩm..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-6" type="select" label="Đơn vị tính" name="donvitinh_id" format="text" value={form.donvitinh_id} required placeholder="Đơn vị tính..." onChange={handleChange}/>
                <FormFiled col="col-6" type="select" label="Loại sản phẩm" name="loaisanpham_id" format="text" value={form.loaisanpham_id} required placeholder="Loại sản phẩm..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-6" label="Giá nhập" name="imp_price" format="currency" value={form.imp_price} required placeholder="Giá nhập..." onChange={handleChange}/>
                <FormFiled col="col-6" label="Giá bán" name="exp_price" format="currency" value={form.exp_price} required placeholder="Giá bán..." onChange={handleChange}/>
            </div>
        </>
    );
}

export default ProductsForm;