function ExpensesCard({item, index, page, pageSize, onEdit, onDelete}){
    const stt = (page - 1) * pageSize + index + 1;
    return (
        <div className="product-card">
            <div className="product-card-header">
                <span className="product-index">#{stt}</span>
                <span className="product-name">{item.code}</span>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Người tạo:</span>
                    <strong>{item.created_by}</strong>
                </div>
                <div className="card-item">
                    <span>Thời gian:</span>
                    <strong>{item.created_at}</strong>
                </div>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Tổng tiền:</span>
                    <strong>{item.total_amount.toLocaleString('vi-VN')}</strong>
                </div>
            </div>
            <div className="product-card-actions">
                <button className="btn btn-sm btn-primary" onClick={() => onEdit(item)}>Sửa</button>
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)}>Xóa</button>
            </div>
        </div>
    );
}

export default ExpensesCard;