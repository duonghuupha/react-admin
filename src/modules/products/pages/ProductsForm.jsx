import { useEffect, useState } from "react";

function ProductsForm({data, onSubmit, onCancel}){
    const [form, setForm] = useState({
        name: '', price: '', stock: '', status: 1
    });

    useEffect(() => {
        if(data) setForm(data);
    }, [data]);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setForm({...form, [name] : value});
    };

    const submit = (e) => {
        e.preventDefault();
        onSubmit(form);
    }

    return (
        <form onSubmit={submit} className="form">
            <div className="form-group">
                <label>Tên sản phẩm</label>
                <input name="name" value={form.name} onChange={handleChange} />
            </div>

            <div className="form-group">
                <label>Giá</label>
                <input name="price" value={form.price} onChange={handleChange} />
            </div>

            <div className="form-group">
                <label>Tồn kho</label>
                <input name="stock" value={form.stock} onChange={handleChange} />
            </div>

            <div className="form-actions">
                <button type="button" className="btn btn-danger" onClick={onCancel}>
                    <i className="bi bi-x-lg"></i>
                    Hủy
                </button>
                <button type="submit" className="btn btn-success">
                    <i className="bi bi-floppy"></i>
                    Lưu
                </button>
            </div>
        </form>
    );
}

export default ProductsForm;