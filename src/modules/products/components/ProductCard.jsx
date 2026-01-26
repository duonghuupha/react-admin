function ProductCard({item, index, page, pageSize, onEdit, onDelete}){
    const stt = (page - 1)  *pageSize + index + 1;

    return (
        <div className="product-card">
            <div className="product-card-header">
                <span className="product-index">#{stt}</span>
                <span className="product-name">{item.title_product}</span>
            </div>
            <div className="product-card-body">
                <div className="row">
                    <span>Giá:</span>
                    <strong>{item.price_product}</strong>
                </div>
                <div className="row">
                    <span>Tồn kho:</span>
                    <strong>{item.stock_product}</strong>
                </div>
                <div className="row">
                    <span>Trạng thái:</span>
                    <strong>{item.status}</strong>
                </div>
            </div>
            <div className="product-card-actions">
                <button className="btn btn-sm btn-success" onClick={() => onEdit(item)}>Sửa</button>
                <button className="btn btn-sm btn-danger" onClick={() => onDelete(item)}>Xóa</button>
            </div>
        </div>
    );
}

export default ProductCard;