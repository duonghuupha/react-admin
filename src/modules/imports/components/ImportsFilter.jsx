import { useState } from "react";
import FormField from "../../../common/FormField";

function ImportsFilter({comboManu, onSearch, onCreate, isMobile = false}){
    const [form, setForm] = useState({
        supplier_id: '',
        date: '',
        product: '',
    });

    const [show, setShow] = useState(false); // toggle Mobilef

    const handleChange = (key, value) => {
        setForm(prev => ({
            ...prev, 
            [key]: value
        }));
    }

    const handleSearch = () => {
        onSearch && onSearch(form);
        if(isMobile) setShow(false); // 👈 auto close
    }

    const manuOptions = comboManu.map(item => ({
        value: item.id,
        label: item.name
    }));

    // 🔥 MOBILE UI
    if(isMobile){
        return (
            <div className="mb-2">
                <div className="d-flex gap-2 mb-2">
                    <button className="btn btn-primary flex-fill" onClick={()=>setShow(!show)}>
                        Tìm
                    </button>
                </div>

                {show && (
                    <div className="card p-2">
                        <div className="mb-2">
                            <FormField 
                                col="col-12" 
                                label="Nhà cung cấp" 
                                type="select" 
                                name="supplier_id" 
                                value={form.supplier_id}
                                onChange={handleChange}
                                options={comboManu}
                            />
                        </div>

                        <div className="form-row">
                            <FormField col="col-12" label="Ngày nhập" type="date" name="date" onChange={handleChange} value={form.date}/>
                        </div>

                        <div className="mb-2">
                            <FormField col="col-12" label="Sản phẩm" type="text" name="product" onChange={handleChange} value={form.product}/>
                        </div>

                        <button className="btn btn-success w-100" onClick={handleSearch}>
                            Tìm kiếm
                        </button>
                    </div>
                )}
            </div>
        );
    }

    // 🔥 DESKTOP UI (giữ nguyên)
    return (
        <div>
            <button className="btn btn-primary w-100 mb-3" onClick={onCreate}>
                <i className="bi bi-plus-circle"></i> THÊM NHẬP HÀNG
            </button>

            <div className="form-row">
                <FormField 
                    col="col-12" 
                    label="Nhà cung cấp" 
                    type="select" 
                    name="supplier_id" 
                    value={form.supplier_id}
                    onChange={handleChange}
                    options={comboManu}
                />
            </div>

            <div className="form-row">
                <FormField col="col-12" label="Ngày nhập" type="date" name="date" onChange={handleChange} value={form.date}/>
            </div>

            <div className="mb-2">
                <FormField col="col-12" label="Sản phẩm" type="text" name="product" onChange={handleChange} value={form.product}/>
            </div>

            <button className="btn btn-success w-100" onClick={handleSearch}>
                <i className="bi bi-search"></i>
                Tìm kiếm
            </button>
        </div>
    );
}

export default ImportsFilter;