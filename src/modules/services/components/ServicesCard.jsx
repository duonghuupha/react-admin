function ServicesCard({item, index, page, pageSize, onEdit, onDelete}){
    const stt = (page - 1)  *pageSize + index + 1;

    return (
        <div className="product-card">
            <div className="product-card-header">
                <span className="product-index">#{stt}</span>
                <span className="product-name">{item.name}</span>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Mã dịch vụ:</span>
                    <strong>{item.code}</strong>
                </div>
                <div className="card-item">
                    <span>Loại dịch vụ:</span>
                    <strong>{item.type}</strong>
                </div>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Giá dịch vụ:</span>
                    <strong>{item.price.toLocaleString('vi-VN')}</strong>
                </div>
                <div className="card-item">
                    <span>Thời gian thực hiện:</span>
                    <strong>{item.duration}</strong>
                </div>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Trạng thái:</span>
                    <strong>{item.status}</strong>
                </div>
                <div className="card-item">
                    <span>Cập nhật lần cuối:</span>
                    <strong>{item.updated_at}</strong>
                </div>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Ghi chú:</span>
                    <strong>{item.note}</strong>
                </div>
            </div>
            <div className="product-card-actions">
                <button className="btn btn-sm btn-success" onClick={() => onEdit(item)}>Sửa</button>
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)}>Xóa</button>
            </div>
        </div>
    );
}

export default ServicesCard;