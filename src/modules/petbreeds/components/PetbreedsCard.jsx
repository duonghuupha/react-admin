function PetbreedCard({item, index, page, pageSize, onEdit, onDelete}){
    const stt = (page - 1)  *pageSize + index + 1;

    return (
        <div className="product-card">
            <div className="product-card-header">
                <span className="product-index">#{stt}</span>
                <span className="product-name">{item.name}</span>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Loai:</span>
                    <strong>{item.unit_name}</strong>
                </div>
                <div className="card-item">
                    <span>Ngay tao:</span>
                    <strong>{item.category_name}</strong>
                </div>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Trang thai:</span>
                    <strong>{item.import_price}</strong>
                </div>
                <div className="card-item">
                    <span>Cap nhat lan cuoi:</span>
                    <strong>{item.sell_price}</strong>
                </div>
            </div>
            <div className="product-card-actions">
                <button className="btn btn-sm btn-success" onClick={() => onEdit(item)}>Sửa</button>
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)}>Xóa</button>
            </div>
        </div>
    );
}

export default PetbreedCard;