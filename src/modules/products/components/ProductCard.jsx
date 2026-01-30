function ProductCard({item, index, page, pageSize, onEdit, onDelete}){
    const stt = (page - 1)  *pageSize + index + 1;

    return (
        <div className="product-card">
            <div className="product-card-header">
                <span className="product-index">#{stt}</span>
                <span className="product-name">{item.title}</span>
            </div>
            {/*}
            <div className="product-card-body">
                <div className="row">
                    <span>Đơn vị tính:</span>
                    <strong>{item.donvitinh}</strong>
                </div>
                <div className="row">
                    <span>Loại sản phẩm:</span>
                    <strong>{item.loaisanpham}</strong>
                </div>
                <div className="row">
                    <span>Giá nhập:</span>
                    <strong>{item.imp_price.toLocaleString('vi-VN')}</strong>
                </div>
                <div className="row">
                    <span>Giá bán:</span>
                    <strong>{item.exp_price.toLocaleString('vi-VN')}</strong>
                </div>
                <div className="row">
                    <span>Tồn kho:</span>
                    <strong>{item.stock >= 0 ? item.stock : ''}</strong>
                </div>
            </div>*/}
            <div className="card-grid">
                <div className="card-item">
                    <span>Đơn vị tính:</span>
                    <strong>{item.donvitinh}</strong>
                </div>
                <div className="card-item">
                    <span>Loại sản phẩm:</span>
                    <strong>{item.loaisanpham}</strong>
                </div>
            </div>
            <div className="card-grid">
                <div className="card-item">
                    <span>Giá nhập:</span>
                    <strong>{item.imp_price.toLocaleString('vi-VN')}</strong>
                </div>
                <div className="card-item">
                    <span>Giá bán:</span>
                    <strong>{item.exp_price.toLocaleString('vi-VN')}</strong>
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