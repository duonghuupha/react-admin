function ImportSummary({ products }) {
    const total = products.reduce((sum, p) => {
        return sum + (p.total || 0)
    }, 0)
    return (
        <div className="">
            {/* Nhà cung cấp */}
            <div className="mb-3">
                <label className="form-label">Nhà cung cấp</label>
                <input className="form-control" placeholder="Tìm nhà cung cấp"/>
            </div>
            {/* Mã phiếu */}
            <div className="mb-3">
                <label className="form-label">Mã phiếu nhập</label>
                <input className="form-control" />
            </div>
            {/* Trạng thái */}
            <div className="mb-3">
                <label className="form-label">Trạng thái</label>
                <select className="form-select">
                    <option value="draft">Phiếu tạm</option>
                    <option value="done">Hoàn tất</option>
                </select>
            </div>
            <hr />
            {/* Tổng tiền */}
            <div className="d-flex justify-content-between mb-2">
                <span>Tổng tiền hàng</span>
                <span className="fw-bold">{total}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
                <span>Giảm giá</span>
                <span>0</span>
            </div>
            <div className="d-flex justify-content-between mb-3 fw-bold">
                <span>Cần trả NCC</span>
                <span className="text-primary">{total}</span>
            </div>
            {/* Ghi chú */}
            <div className="mb-3">
                <label className="form-label">Ghi chú</label>
                <textarea className="form-control" rows="3"/>
            </div>
            {/* Button */}
            <div className="d-grid gap-2">
                <button className="btn btn-primary">
                    Lưu tạm
                </button>
                <button className="btn btn-success">
                    Hoàn tất
                </button>
            </div>
        </div>
    )
}

export default ImportSummary