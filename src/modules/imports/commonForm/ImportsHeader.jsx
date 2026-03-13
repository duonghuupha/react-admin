import { useState, useEffect } from "react";

function ImportsHeader({ products, onAddProduct, onSearch }) {

    const [productKeyword, setProductKeyword] = useState("");
    const [results, setResults] = useState([]);

    const handleSearch = (value) => {
        setProductKeyword(value);
        if(onSearch){
            onSearch(value);
        }
    };

    const selectProduct = (product) => {
        onAddProduct(product);
        setProductKeyword("");
        setResults([]);
    };

    useEffect(() => {
        if(!productKeyword){
            setResults([]);
            return;
        }

        setResults(products || []);
    }, [products]);

    return (
        <div className="imports-search mb-2">
            <input
                type="text"
                className="form-control"
                placeholder="Tìm hàng hóa theo mã hoặc tên"
                value={productKeyword}
                onChange={(e)=>handleSearch(e.target.value)}
            />
            {results.length > 0 && (
                <div className="imports-dropdown">
                    {results.map(p => (
                        <div
                            key={p.code}
                            className="imports-item"
                            onClick={()=>selectProduct(p)}
                        >
                            <div className="item-info">
                                <div className="item-name">
                                    {p.title}
                                </div>
                                <div className="item-sub">
                                    <span className="item-code">
                                        {p.code}
                                    </span>
                                    <span className="item-stock">
                                        Tồn: {p.stock ?? 0}
                                    </span>
                                </div>
                            </div>
                            <div className="item-price">
                                {Number(p.exp_price).toLocaleString()}
                            </div>
                        </div>
                    ))}
                    <div className="imports-add-new">
                        + Thêm mới hàng hóa
                    </div>
                </div>
            )}
        </div>
    );
}

export default ImportsHeader;