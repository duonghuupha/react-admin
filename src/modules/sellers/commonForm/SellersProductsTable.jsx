import { useState } from "react";
function SellersProductsTable({products, onRemove, onUpdateQty, onUpdatePrice, onUpdateDiscount}){
    const [priceInputs, setPriceInputs] = useState({});
    const [discountInputs, setDiscountInputs] = useState({});

    const formatMoney = (value) => {
        if (value === "" || value === null || value === undefined) return "";
        return Number(value).toLocaleString("vi-VN");
    };

    const parseMoney = (value) => {
        if (!value) return "";
        return value.replace(/\D/g, "");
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
                                        type="text"
                                        inputMode="nummeric"
                                        className="form-control form-control-sm text-end"
                                        value={p.quantity ?? ""}
                                        min="1"
                                        onChange={(e) => {
                                            const raw = parseMoney(e.target.value);
                                            onUpdateQty(index, raw);
                                        }}  
                                    />
                                </td>
                                {/* 🔥GIÁ */}
                                <td className="text-end">
                                    <input
                                        type="text"
                                        inputMode="numeric"
                                        className="form-control form-control-sm text-end"
                                        value={
                                            priceInputs[index] !== undefined
                                                ? formatMoney(priceInputs[index])
                                                : formatMoney(p.price)
                                        }
                                        onChange={(e) => {
                                            const raw = parseMoney(e.target.value);

                                            setPriceInputs(prev => ({
                                                ...prev,
                                                [index]: raw
                                            }));

                                            onUpdatePrice(index, raw);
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
                                <td className="text-end">
                                    <input
                                        type="text"
                                        inputMode="numeric"
                                        className="form-control form-control-sm text-end"
                                        value={
                                            discountInputs[index] !== undefined
                                                ? formatMoney(discountInputs[index])
                                                : formatMoney(p.discount)
                                        }
                                        onChange={(e) => {
                                            const raw = parseMoney(e.target.value);

                                            setDiscountInputs(prev => ({
                                                ...prev,
                                                [index]: raw
                                            }));

                                            onUpdateDiscount(index, raw);
                                        }}
                                        onBlur={() => {
                                            setDiscountInputs(prev => {
                                                const newState = { ...prev };
                                                delete newState[index];
                                                return newState;
                                            });
                                        }}
                                    />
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