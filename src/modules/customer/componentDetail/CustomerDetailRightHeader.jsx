import { useState } from "react";
import FormField from "../../../common/FormField";

function CustomerDetailRightHeader({ onSearch }) {
    const [form, setForm] = useState({
        code: "", date_start: "", date_end: ""
    });

    const handleChange = (key, value) => {
        setForm(prev => ({ ...prev, [key]: value }));
    };

    const handleSearch = () => {
        onSearch && onSearch(form);
    };

    return (
        <div className="customer-purchase-filter">
            <div className="customer-purchase-search">
                <FormField col="col-12" label="Mã hóa đơn" type="text" name="code" value={form.code} onChange={handleChange} />
            </div>
            <div className="customer-purchase-date">
                <FormField col="col-12" label="Từ ngày" type="date" name="date_start" value={form.date_start} onChange={handleChange} />
            </div>
            <div className="customer-purchase-date">
                <FormField col="col-12" label="Đến ngày" type="date" name="date_end" value={form.date_end} onChange={handleChange} />
            </div>
            <div className="customer-purchase-search-button">
                <button type="button" className="btn btn-primary" onClick={handleSearch}>
                    <i className="bi bi-search"></i>
                    <span>Tìm kiếm</span>
                </button>
            </div>
        </div>
    );
}

export default CustomerDetailRightHeader;
