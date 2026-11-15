import { useNavigate } from "react-router-dom";

function CustomerCard({item, index, page, pageSize, onEdit, onDelete}){
    const navigate = useNavigate();
    const stt = (page - 1)  *pageSize + index + 1;

    return (
        <div className="product-card">
            <div className="product-card-header">
                <span className="product-index">#{stt}</span>
                <span className="product-name">
                    <span className="customer-code-link" onClick={() => navigate(`/customer/detail/${item.id}`)}>
                        {item.name}
                    </span>
                </span>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Điệnt hoại:</span>
                    <strong>{item.phone}</strong>
                </div>
                <div className="card-item">
                    <span>Địa chỉ:</span>
                    <strong>{item.address}</strong>
                </div>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Tổng công nợ:</span>
                    <strong>{(item.seller_amount - item.receipt_amount)?.toLocaleString('vi-VN')}</strong>
                </div>
                <div className="card-item">
                    <span>Điểm:</span>
                    <strong>{item.points}</strong>
                </div>
            </div>
            <div className="product-card-actions">
                <button className="btn btn-sm btn-success" onClick={() => onEdit(item)}>Sửa</button>
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)}>Xóa</button>
            </div>
        </div>
    );
}

export default CustomerCard;