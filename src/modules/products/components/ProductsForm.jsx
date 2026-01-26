import { useEffect, useState } from "react";
import FormFiled from "../../../common/FormField";

function ProductsForm({data, onChange}){
    const [form, setForm] = useState({
        title_product: '', price_product: '', stock_product: 0, status_product: 1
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
                <FormFiled col="col-12" label="Tên sản phẩm" name="title_product" format="text" value={form.title_product} required placeholder="Tên sản phẩm..." onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormFiled col="col-6" label="Giá sản phẩm" name="price_product" format="currency" value={form.price_product} required placeholder="Giá sản phẩm..." onChange={handleChange}/>
                <FormFiled col="col-6" label="Tồn kho" name="stock_product" format="number" value={form.stock_product} placeholder="Tồn kho..." onChange={handleChange}/>
            </div>
        </>
    );
}

export default ProductsForm;