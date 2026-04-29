function ImportsCard({item, index, page, pageSize, onEdit, onDelete}){
    const stt = (page - 1) * pageSize + index + 1;

    return (
        <div className="product-card">
            <div className="product-card-header">
                <span className="product-index">#{stt}</span>
                <span className="product-name">{item.code}</span>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Nhà cung cấp:</span>
                    <strong>{item.supplier_name}</strong>
                </div>
                <div className="card-item">
                    <span>Ngày nhập:</span>
                    <strong>{item.date_import}</strong>
                </div>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Tổng hàng:</span>
                    <strong>{item.total_qty}</strong>
                </div>
                <div className="card-item">
                    <span>Tổng tiền:</span>
                    <strong>{item.total_amount.toLocaleString('vi-VN')}</strong>
                </div>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Ghi chú:</span>
                    <strong>{item.ghi_chu}</strong>
                </div>
            </div>
            <div className="product-card-actions">
                <button className="btn btn-sm btn-success" onClick={() => onEdit(item)}>Sửa</button>
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)}>Xóa</button>
            </div>
        </div>
    ); 
}

export default ImportsCard;