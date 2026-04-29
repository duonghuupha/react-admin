import { useState } from "react";

function ImportsFilter({onSearch, onCreate, isMobile = false}){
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

    // 🔥 MOBILE UI
    if(isMobile){
        return (
            <div className="mb-2">
                <div className="d-flex gap-2 mb-2">
                    <button className="btn btn-primary flex-fill" onClick={onCreate}>
                        + Thêm
                    </button>
                    <button 
                        className="btn btn-success flex-fill"
                        onClick={()=>setShow(!show)}
                    >
                        🔍 Tìm
                    </button>
                </div>

                {show && (
                    <div className="card p-2">
                        <div className="mb-2">
                            <label>Nhà cung cấp</label>
                            <select className="form-control"
                                onChange={(e)=>handleChange("supplier_id", e.target.value)}>
                                <option value="">-- Chọn --</option>
                            </select>
                        </div>

                        <div className="mb-2">
                            <label>Ngày nhập</label>
                            <input type="date" className="form-control"
                                onChange={(e)=>handleChange("date", e.target.value)}/>
                        </div>

                        <div className="mb-2">
                            <label>Sản phẩm</label>
                            <input className="form-control"
                                onChange={(e)=>handleChange("product", e.target.value)}/>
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
                + Thêm phiếu nhập
            </button>

            <div className="mb-3">
                <label>Nhà cung cấp</label>
                <select className="form-control"
                    onChange={(e)=>handleChange("supplier_id", e.target.value)}>
                    <option value="">-- Chọn --</option>
                </select>
            </div>

            <div className="mb-3">
                <label>Ngày nhập</label>
                <input type="date" className="form-control"
                    onChange={(e)=>handleChange("date", e.target.value)}/>
            </div>

            <div className="mb-3">
                <label>Sản phẩm</label>
                <input className="form-control"
                    onChange={(e)=>handleChange("product", e.target.value)}/>
            </div>

            <button className="btn btn-success w-100" onClick={handleSearch}>
                🔍 Tìm kiếm
            </button>
        </div>
    );
}

export default ImportsFilter;