import { useState } from "react";
import FormField from "../../../common/FormField";
import { Form } from "react-router-dom";

function SellersFilter({onSearch, onCreate, isMobile = false}){
    const [form, setForm] = useState ({
        code: '', customer: '', product: '', date_start: '', date_end: ''
    });

    const [show, setShow] = useState(false); // toggle Mobile
    
    const handleChange = (key, value) =>{
        setForm(prev => ({
            ...prev,
            [key]: value
        }));
    }

    const handleSearch = () => {
        onSearch && onSearch(form);
        if(isMobile) setShow(false);
    }

    // Mobile
    if(isMobile){
        return (
            <div className="mb-2">
                <div className="d-flex gap-2 mb-2">
                    <button className="btn btn-primary flex-fill" onClick={() => setShow(!show)}>
                        Tìm kiếm
                    </button>
                </div>
                {show && (
                    <div className="card p-2">
                        <div className="form-row">
                            <FormField col="col-12" label="Mã hóa đơn" type="text" name="s_code" value={form.code} onChange={handleChange}/>
                        </div>
                        <div className="form-row">
                            <FormField col="col-12" label="Khách hàng" type="text" name="s_customer" value={form.customer} onChange={handleChange}/>
                        </div>
                        <div className="form-row">
                            <FormField col="col-12" label="Sản phẩm" type="text" name="s_product" value={form.product} onChange={handleChange}/>
                        </div>
                        <div className="form-row">
                            <FormField col="col-6" label="Từ ngày" type="date" name="date_start" value={form.date_start} onChange={handleChange}/>
                            <FormField col="col-6" label="Đến ngày" type="date" name="date_end" value={form.date_end}  onChange={handleChange}/>
                        </div>
                        <button className="btn btn-success w-100" onClick={handleSearch}>
                            Tìm kiếm
                        </button>
                    </div>
                )}
            </div>
        );
    }

    // Desktop
    return (
        <div>
            <button className="btn - btn-primary w-100 mb-3" onClick={onCreate}>
                <i className="bi bi-plus-circle"></i> THÊM MỚI HÓA ĐƠN
            </button>
            <div className="form-row">
                <FormField col="col-12" label="Mã hóa đơn" type="text" name="code" value={form.code} onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormField col="col-12" label="Khách hàng" type="text" name="customer" value={form.customer} onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormField col="col-12" label="Sản phẩm" type="text" name="product" value={form.product} onChange={handleChange}/>
            </div>
            <div className="form-row">
                <FormField col="col-6" label="Từ ngày" type="date" name="date_start" value={form.date_start} onChange={handleChange}/>
                <FormField col="col-6" label="Đến ngày" type="date" name="date_end" value={form.date_end}  onChange={handleChange}/>
            </div>
            <div className="form-row">
                <div className="col-5">
                    <button className="btn btn-success w-100" onClick={handleSearch}>
                        Tìm kiếm
                    </button>
                </div>
                <div className="col-2"></div>
                <div className="col-5">
                    <button className="btn btn-primary w-100" onClick={handleSearch}>
                        Làm mới
                    </button>
                </div>
            </div>
        </div>
    );
}

export default SellersFilter;