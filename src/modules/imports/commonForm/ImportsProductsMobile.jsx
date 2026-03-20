function ImportsProductsMobile({products,onRemove, onUpdateQty, onUpdatePrice}){
    if(products.length === 0){
        return(
            <div className="text-center py-5 text-muted">
                Chưa có sản phẩm
            </div>
        )
    }
    return(
        <div className="import-mobile-list">
            {products.map((item, index) => (
                <div className="import-mobile-card" key={index}>
                    {/* HEADER */}
                    <div className="mobile-card-header">
                        <div>
                            <div className="mobile-product-title">
                                {item.name}
                            </div>
                            <div className="mobile-product-code">
                                {item.code}
                            </div>
                        </div>
                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() => onRemove(index)}
                        >
                            <i className="bi bi-trash"></i>
                        </button>
                    </div>
                    {/* BODY */}
                    <div className="mobile-card-body">
                        <div className="mobile-row">
                            <div className="mobile-input-group">
                                <label>Số lượng</label>
                                <input
                                    type="number"
                                    value={item.quantity}
                                    onChange={(e) =>
                                        onUpdateQty(index, e.target.value)
                                    }
                                />
                            </div>
                            <div className="mobile-input-group">
                                <label>Giá nhập</label>
                                <input
                                    type="number"
                                    value={item.price}
                                    onChange={(e) =>
                                        onUpdatePrice(index, e.target.value)
                                    }
                                />
                            </div>
                        </div>
                        <div className="mobile-total">
                            Tổng:
                            <span>
                                {Number(item.total || 0).toLocaleString("vi-VN")}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ImportsProductsMobile;