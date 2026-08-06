import {useState} from "react";
import FormField from "../../../common/FormField";

function ExpensesFilter({onSearch, onCreate, isMobile = false}){
    const [form, setForm] = useState({
        code: '', supplier: '', date_start: '', date_end: ''
    });

    const [show, setShow] = useState(false);

    const handleChange = (key, value) => {
        setForm(prev => ({
            ...prev,
            [key]: value
        }));
    }

    const handleSearch = () => {
        onSearch && onSearch(form);
        if(isMobile) setShow(false);
    }

    //Mobile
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
                            <FormField col="col-12" label="Mã phiếu chi" type="text" name="code" value={form.code} onChange={handleChange}/>
                        </div>
                        <div className="form-row">
                            <FormField col="col-12" label="Nhà cung cấp" type="text" name="supplier" value={form.supplier} onChange={handleChange}/>
                        </div>
                        <div className="form-row">
                            <FormField col="col-6" label="Từ ngày" type="date" name="date_start" value={form.date_start} onChange={handleChange}/>
                            <FormField col="col-6" label="Đến ngày" type="date" name="date_end" value={form.date_end}  onChange={handleChange}/>
                        </div>
                        < button className="btn btn-success w-100" onClick={handleSearch}>
                            Tìm kiếm
                        </button>
                    </div>
                )}
            </div>
        );
    }

    //Desktop
    return (
        <div>
            <button className="btn - btn-primary w-100 mb-3" onClick={onCreate}>
                Tạo mới
            </button>
            <div className="card p-2">
                <div className="form-row">
                    <FormField col="col-12" label="Mã phiếu chi" type="text" name="code" value={form.code} onChange={handleChange}/>
                </div>
                <div className="form-row">
                    <FormField col="col-12" label="Nhà cung cấp" type="text" name="supplier" value={form.supplier} onChange={handleChange}/>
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
        </div>
    );
}

export default ExpensesFilter;