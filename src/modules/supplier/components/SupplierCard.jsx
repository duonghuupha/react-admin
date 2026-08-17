function SupplierCard({item, index, page, pageSize, onEdit, onDelete}){
    const stt = (page - 1)  *pageSize + index + 1;

    return (
        <div className="product-card">
            <div className="product-card-header">
                <span className="product-index">#{stt}</span>
                <span className="product-name">{item.name}</span>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Điện thoại:</span>
                    <strong>{item.phone}</strong>
                </div>
                <div className="card-item">
                    <span>Địa chỉ:</span>
                    <strong>{item.address}</strong>
                </div>
            </div>
            <div className="product-card-actions">
                <button className="btn btn-sm btn-success" onClick={() => onEdit(item)}>Sửa</button>
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)}>Xóa</button>
            </div>
        </div>
    );
}

export default SupplierCard;