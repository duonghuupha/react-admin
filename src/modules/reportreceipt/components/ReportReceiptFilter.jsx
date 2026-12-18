import { useState } from "react";
import FormField from "../../../common/FormField";

const INITIAL_FORM = {
    code: "",
    customer: "",
    product: "",
    date_start: "",
    date_end: "",
};

function ReportReceiptFilter({ onSearch, isMobile = false }) {
    const [form, setForm] = useState(INITIAL_FORM);
    const [show, setShow] = useState(false);

    const handleChange = (key, value) => {
        setForm((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleSearch = () => {
        onSearch?.({ ...form });
        if (isMobile) setShow(false);
    };

    const handleReset = () => {
        const emptyForm = { ...INITIAL_FORM };
        setForm(emptyForm);
        onSearch?.(emptyForm);
        if (isMobile) setShow(false);
    };

    const fields = (
        <>
            <div className="form-row">
                <FormField col="col-12" label="Mã hóa đơn" type="text" name="code" value={form.code} onChange={handleChange} />
            </div>
            <div className="form-row">
                <FormField col="col-12" label="Khách hàng" type="text" name="customer" value={form.customer} onChange={handleChange} />
            </div>
            <div className="form-row">
                <FormField col="col-12" label="Sản phẩm" type="text" name="product" value={form.product} onChange={handleChange} />
            </div>
            <div className="form-row">
                <FormField col="col-6" label="Từ ngày" type="date" name="date_start" value={form.date_start} onChange={handleChange} />
                <FormField col="col-6" label="Đến ngày" type="date" name="date_end" value={form.date_end} onChange={handleChange} />
            </div>
        </>
    );

    if (isMobile) {
        return (
            <div className="mb-2">
                <div className="d-flex gap-2 mb-2">
                    <button type="button" className="btn btn-primary flex-fill" onClick={() => setShow((prev) => !prev)}>
                        {show ? "Ẩn bộ lọc" : "Tìm kiếm"}
                    </button>
                </div>
                {show && (
                    <div className="card p-2">
                        {fields}
                        <div className="d-flex gap-2">
                            <button type="button" className="btn btn-success flex-fill" onClick={handleSearch}>
                                Áp dụng
                            </button>
                            <button type="button" className="btn btn-outline-secondary flex-fill" onClick={handleReset}>
                                Làm mới
                            </button>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div>
            {fields}
            <div className="form-row">
                <div className="col-5">
                    <button type="button" className="btn btn-success w-100" onClick={handleSearch}>
                        Tìm kiếm
                    </button>
                </div>
                <div className="col-2" />
                <div className="col-5">
                    <button type="button" className="btn btn-primary w-100" onClick={handleReset}>
                        Làm mới
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ReportReceiptFilter;