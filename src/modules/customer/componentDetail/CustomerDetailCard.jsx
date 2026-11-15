import {formatDateTime} from "../../../utils/dateUtils";

function CustomerDetailCard({item, index, page, pageSize}){
    const stt = (page - 1) * pageSize + index + 1;

    return (
        <div className="product-card">
            <div className="product-card-header">
                <span className="product-index">#{stt}</span>
                <span className="product-name">{item.code}</span>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Ngày giao dịch:</span>
                    <strong>{formatDateTime(item.created_at)}</strong>
                </div>
                <div className="card-item">
                    <span>Loại giao dịch:</span>
                    <strong>{item.transaction_type === 'seller' ? 'Bán hàng' : 'Thu tiền'}</strong>
                </div>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Phát sinh:</span>
                    <strong>{item.incurred_amount.toLocaleString('vi-VN')}</strong>
                </div>
                <div className="card-item">
                    <span>Giảm giá:</span>
                    <strong>{item.paid_amount.toLocaleString('vi-VN')}</strong>
                </div>
            </div>
        </div>
    ); 
}

export default CustomerDetailCard;