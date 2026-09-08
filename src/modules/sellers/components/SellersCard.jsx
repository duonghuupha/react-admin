function SellersCard({item, index, page, pageSize, onDetail, onDelete}){
    const stt = (page - 1) * pageSize + index + 1;

    return (
        <div className="product-card">
            <div className="product-card-header">
                <span className="product-index">#{stt}</span>
                <span className="product-name">{item.code}</span>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Khách hàng:</span>
                    <strong>{item.customer_name}</strong>
                </div>
                <div className="card-item">
                    <span>Thời gian:</span>
                    <strong>{item.created_at}</strong>
                </div>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Tổng tiến hàng:</span>
                    <strong>{item.total_amount.toLocaleString('vi-VN')}</strong>
                </div>
                <div className="card-item">
                    <span>Giảm giá:</span>
                    <strong>{item.discount_amount.toLocaleString('vi-VN')}</strong>
                </div>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Tổng tiền sau giảm:</span>
                    <strong>{item.final_amount.toLocaleString('vi-VN')}</strong>
                </div>
            </div>
            <div className="product-card-actions">
                <button className="btn btn-sm btn-success" onClick={() => onDetail(item)}>Chi tiết</button>
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)}>Xóa</button>
            </div>
        </div>
    ); 
}

export default SellersCard;