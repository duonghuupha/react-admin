import { useState } from "react";

function ImportsHeader({ products, onAddProduct }) {

    const [keyword, setKeyword] = useState("");
    const [results, setResults] = useState([]);

    const handleSearch = (value) => {
        setKeyword(value);
        if (!value) {
            setResults([]);
            return;
        }
        const filtered = products.filter(p =>
            p.name.toLowerCase().includes(value.toLowerCase()) ||
            p.code.toLowerCase().includes(value.toLowerCase())
        );
        setResults(filtered);
    };

    const selectProduct = (product) => {
        onAddProduct(product);
        setKeyword("");
        setResults([]);
    };

    return (
        <div className="imports-search mb-2">
            <input
                type="text"
                className="form-control"
                placeholder="Tìm hàng hóa theo mã hoặc tên"
                value={keyword}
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
                                    {p.name}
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
                                {Number(p.price).toLocaleString()}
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