import Select from "react-select";

function ImportSummary({ products, comboManu, formData, onChange, onSubmit, onCancel}) {

    const manuOptions = comboManu.map(item => ({
        value: item.id,
        label: item.name
    }));

    const statusOptions = [
        {value:"1", label:"Phiếu tạm"},
        {value:"2", label:"Hoàn tất"}
    ];
    
    const selectedStatus = statusOptions.find(
        item => item.value === formData.status
    )

    const selectedManufacturer = manuOptions.find(
        opt => opt.value === formData.supplier_id
    );

    const total = products.reduce((sum, p) => {
        return sum + (p.total || 0)
    }, 0);
    
    return (
        <div className="">
            {/* Nhà cung cấp */}
            <div className="mb-3">
                <label className="form-label">Nhà cung cấp <span style={{color: "red"}}>*</span></label>
                <Select
                    options={manuOptions}
                    placeholder={"Chọn nhà cung cấp"}
                    value={selectedManufacturer}
                    onChange={(selected) => onChange("supplier_id", selected?.value || "")}
                />
            </div>
            {/* Mã phiếu */}
            <div className="mb-3">
                <label className="form-label">Mã phiếu nhập</label>
                <input className="form-control" value={formData.code} readOnly/>
            </div>
            {/* Trạng thái */}
            <div className="mb-3">
                <label className="form-label">Trạng thái</label>
                <Select
                    options={statusOptions}
                    placeholder="Trạng thái"
                    value={selectedStatus}
                    onChange={(selected) => onChange("status", selected?.value || "")}
                />
            </div>
            <hr />
            {/* Tổng tiền */}
            <div className="d-flex justify-content-between mb-2">
                <span>Tổng tiền hàng</span>
                <span className="fw-bold">{total.toLocaleString("vi-VN")}</span>
            </div>
            <div className="d-flex justify-content-between mb-3 fw-bold">
                <span>Cần trả NCC</span>
                <span className="text-primary">{total.toLocaleString("vi-VN")}</span>
            </div>
            {/* Ghi chú */}
            <div className="mb-3">
                <label className="form-label">Ghi chú</label>
                <textarea className="form-control" rows="3" style={{resize: "none"}} onChange={(e) => onChange("ghi_chu", e.target.value)}/>
            </div>
            {/* Button */}
            <div className="d-grid gap-2 mb-2" onClick={onSubmit}>
                <button className="btn btn-success">
                    Hoàn tất
                </button>
            </div>
            <div className="d-grid gap-2" onClick={onCancel}>
                <button className="btn btn-danger">
                    Hủy bỏ
                </button>
            </div>
        </div>
    )
}

export default ImportSummary