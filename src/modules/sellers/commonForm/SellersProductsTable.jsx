import { useState } from "react";
function SellersProductsTable({products, onRemove, onUpdateQty, onUpdatePrice, onUpdateDiscount}){
    const [priceInputs, setPriceInputs] = useState({});

    const formatMoney = (value) => {
        if (!value && value !== 0) return "";
        return new Intl.NumberFormat("vi-VN").format(value);
    };

    const parseMoney = (value) => {
        if (!value) return 0;
        return Number(value.replace(/,/g, ""));
    };

    return (
        <div className="imports-table-wrapper">
            <table className="table table-bordered align-middle">
                <colgroup style={{width: "5%"}}></colgroup>
                <colgroup style={{width: "10%"}}></colgroup>
                <colgroup style={{width: "25%"}}></colgroup>
                <colgroup style={{width: "10%"}}></colgroup>
                <colgroup style={{width: "10%"}}></colgroup>
                <colgroup style={{width: "15%"}}></colgroup>
                <colgroup style={{width: "15%"}}></colgroup>
                <colgroup style={{width: "15%"}}></colgroup>
                <colgroup style={{width: "5%"}}></colgroup>
                <thead className="table-light">
                    <tr>
                        <th className="text-center">STT</th>
                        <th className="text-center">Mã</th>
                        <th>Tên sản phẩm</th>
                        <th className="text-center">ĐVT</th>
                        <th>SL</th>
                        <th>Giá</th>
                        <th>Giảm giá</th>
                        <th className="text-end">Thành tiền</th>
                        <th></th>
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
                            <tr key={p.code}>
                                <td className="text-center">{index+1}</td>
                                <td className="text-center">{p.code}</td>
                                <td>{p.name}</td>
                                <td className="text-center">{p.unit}</td>
                                {/* 🔥 SỐ LƯỢNG */}
                                <td style={{width:"90px"}}>
                                    <input
                                        type="number"
                                        className="form-control form-control-sm"
                                        value={p.quantity || ""}
                                        min="1"
                                        onChange={(e) => onUpdateQty(index, e.target.value)}
                                    />
                                </td>
                                {/* 🔥GIÁ */}
                                <td className="text-end">
                                    <input
                                        type="number"
                                        className="form-control form-control-sm"
                                        value={
                                            priceInputs[index] !== undefined
                                                ? priceInputs[index]
                                                : formatMoney(p.price)
                                        }
                                        onChange={(e) => {
                                            const raw = e.target.value.replace(/,/g, "");
                                            if (!/^\d*$/.test(raw)) return;
                                            setPriceInputs(prev => ({
                                                ...prev,
                                                [index]: raw
                                            }));
                                            onUpdatePrice(index, Number(raw));

                                        }}
                                        onBlur={() => {
                                            setPriceInputs(prev => {
                                                const newState = { ...prev };
                                                delete newState[index];
                                                return newState;
                                            });
                                        }}
                                    />
                                </td>
                                {/* 🔥 GIẢM GIÁ */}
                                <td>
                                    <input
                                        type="number"
                                        className="form-control text-end"
                                        value={p.discount || ""}
                                        onChange={(e) =>
                                            onUpdateDiscount(index, e.target.value)
                                        }
                                    />
                                    <div className="small text-muted text-end">
                                        {p.discount <= 100
                                            ? "% giảm"
                                            : "VNĐ"}
                                    </div>
                                </td>
                                <td className="text-end">{(p.total).toLocaleString("vi-VN")}</td>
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

export default SellersProductsTable;