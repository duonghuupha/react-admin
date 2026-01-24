import { useEffect, useState } from "react";

function ProductsForm({data, onChange}){
    const [form, setForm] = useState({
        name: '', price: '', stock: '', status: 1
    });

    useEffect(() => {
        if(data) setForm(data);
    }, [data]);

    const handleChange = (e) => {
        const {name, value} = e.target;
        const newForm = {...form, [name] : value};
        setForm(newForm);
        onChange?.(newForm);
    };

    return (
        <div className="form-gird">
            <div className="form-group col-6">
                <label>Tên sản phẩm</label>
                <input name="name" value={form.name} onChange={handleChange} />
            </div>

            <div className="form-group col-3">
                <label>Giá</label>
                <input name="price" value={form.price} onChange={handleChange} />
            </div>

            <div className="form-group col-3">
                <label>Tồn kho</label>
                <input name="stock" value={form.stock} onChange={handleChange} />
            </div>
        </div>
    );
}

export default ProductsForm;