import FormField from "../../../common/FormField";

function ImportSummary({ products, comboManu, formData, onChange, onSubmit, onCancel}) {

    const manuOptions = comboManu.map(item => ({
        value: item.id,
        label: item.name
    }));

    const statusOptions = [
        {value:"1", name:"Phiếu tạm"},
        {value:"2", name:"Hoàn tất"}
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
                <FormField 
                    col="col-12" 
                    label="Nhà cung cấp" 
                    type="select" 
                    name="supplier_id" 
                    required
                    value={formData.supplier_id}
                    onChange={onChange} 
                    options={comboManu}
                />
            </div>
            {/* Mã phiếu */}
            <div className="mb-3">
                <FormField 
                    col="col-12" 
                    label="Mã phiếu nhập" 
                    name="code" 
                    required
                    value={formData.code} 
                    onChange={onChange} 
                    disabled
                />
            </div>
            {/* Trạng thái */}
            <div className="mb-3">
                <FormField 
                    col="col-12" 
                    label="Trạng thái" 
                    type="select" 
                    name="status" 
                    required
                    value={formData.status}
                    onChange={onChange} 
                    options={statusOptions}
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
                <FormField 
                    col="col-12" 
                    label="Ghi chú" 
                    type="textarea" 
                    name="ghi_chu" 
                    value={formData.ghi_chu}
                    onChange={onChange} 
                />
            </div>
            {/* Button */}
            <div className="d-grid gap-2 mb-2" onClick={onSubmit}>
                <button className="btn btn-success">
                    <i class="bi bi-floppy-fill"></i>
                    Hoàn tất
                </button>
            </div>
            <div className="d-grid gap-2" onClick={onCancel}>
                <button className="btn btn-danger">
                    <i class="bi bi-x-circle-fill"></i>
                    Hủy bỏ
                </button>
            </div>
        </div>
    )
}

export default ImportSummary;