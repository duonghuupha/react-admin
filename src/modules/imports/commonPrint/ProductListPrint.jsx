function ProductListPrint(){
    return (
        <div className="import-label-products">
                    <div className="import-label-section-header">
                        <div>
                            <h5>Danh sách sản phẩm</h5>
                            <span>
                                Số lượng tem in mặc định bằng số lượng nhập
                            </span>
                        </div>
                    </div>
                    <div className="import-label-product-list">
                        <div className="import-label-product-table">
                            <div className="import-label-product-row header">
                                <div className="col-stt">
                                    STT
                                </div>
                                <div className="col-code">
                                    Mã SP
                                </div>
                                <div className="col-name">
                                    Tên sản phẩm
                                </div>
                                <div className="col-quantity">
                                    SL nhập
                                </div>
                                <div className="col-label-quantity">
                                    SL tem in
                                </div>
                            </div>
                            {products.map(
                                (item, index) => (
                                    <div key={item.id} className="import-label-product-row">
                                        <div className="col-stt">
                                            {index + 1}
                                        </div>
                                        <div className="col-code">
                                            {item.barcode}
                                        </div>
                                        <div
                                            className="col-name"
                                            title={item.name}
                                        >
                                            {item.name}
                                        </div>
                                        <div className="col-quantity">
                                            {item.quantity}
                                        </div>
                                        <div className="col-label-quantity">
                                            <input
                                                type="number"
                                                min="0"
                                                className="form-control"
                                                value={
                                                    item.labelQuantity
                                                }
                                                onChange={(e) =>
                                                    updateLabelQuantity(
                                                        item.id,
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </div>
    );
}

export default ProductListPrint;