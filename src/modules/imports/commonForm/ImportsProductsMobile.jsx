function ImportsProductsMobile({products,onRemove, onUpdateQty, onUpdatePrice}){
    if(products.length === 0){
        return(
            <div className="text-center py-5 text-muted">
                Chưa có sản phẩm
            </div>
        )
    }
    return(
        <div>
            {products.map((p,index)=>{
                return(
                    <div key={index} className="card mb-2 shadow-sm">
                        <div className="card-body p-2">
                            <div className="d-flex justify-content-between">
                                <div>
                                    <div className="fw-bold">{p.name}</div>
                                    <small className="text-muted">{p.code}</small>
                                </div>
                                <button className="btn btn-sm btn-danger" onClick={()=>onRemove(index)}>
                                    <i className="bi bi-trash"></i>
                                </button>
                            </div>
                            <hr className="my-2"/>
                            <div className="row small">
                                <div className="col-4">
                                    SL
                                    <div className="fw-bold">{p.quantity}</div>
                                </div>

                                <div className="col-4">
                                    Giá
                                    <div className="fw-bold">{p.price}</div>
                                </div>
                                <div className="col-4 text-end">
                                    Tổng
                                    <div className="fw-bold text-primary">{p.total}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default ImportsProductsMobile;