function ImportsProductsTable({products, onRemove, onUpdateQty, onUpdatePrice}){
        return (
            <div className="table-responsive">
                <table className="table table-bordered align-middle">
                    <thead className="table-light">
                        <tr>
                            <th style={{width:"60px"}}>STT</th>
                            <th style={{width:"120px"}}>Mã</th>
                            <th>Tên sản phẩm</th>
                            <th style={{width:"100px"}}>ĐVT</th>
                            <th style={{width:"120px"}}>SL</th>
                            <th style={{width:"150px"}}>Giá</th>
                            <th style={{width:"150px"}}>Thành tiền</th>
                            <th style={{width:"60px"}}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length === 0 && (
                            <tr>
                                <td colSpan="8" className="text-center py-5 text-muted">
                                    Chưa có sản phẩm
                                </td>
                            </tr>
                        )}
                        {products.map((p,index)=>{
                            return(
                                <tr key={index}>
                                    <td className="text-center">{index+1}</td>
                                    <td>{p.code}</td>
                                    <td>{p.name}</td>
                                    <td className="text-center">{p.unit}</td>
                                    <td style={{width:"90px"}}>
                                        <input
                                            type="number"
                                            className="form-control form-control-sm"
                                            value={p.quantity}
                                            min="1"
                                            onChange={(e) => onUpdateQty(index, e.target.value)}
                                        />
                                    </td>
                                    <td className="text-end">
                                        <input
                                            type="number"
                                            className="form-control form-control-sm"
                                            value={p.price}
                                            onChange={(e)=>
                                                onUpdatePrice(index,e.target.value)
                                            }
                                        />
                                    </td>
                                    <td className="text-end">{p.total}</td>
                                    <td>
                                        <button  className="btn btn-sm btn-danger" onClick={()=>onRemove(index)}>
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        );
}

export default ImportsProductsTable;