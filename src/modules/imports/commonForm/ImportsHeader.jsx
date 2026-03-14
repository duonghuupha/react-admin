import { useState, useEffect, useRef } from "react";

function ImportsHeader({ products, onAddProduct, onSearch }) {

    const [productKeyword, setProductKeyword] = useState("");
    const [showDropDown, setShowDropDown] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    const inputRef = useRef(null);
    const debounceRef = useRef(null);

    useEffect(() => {
        if(debounceRef.current){
            clearTimeout(debounceRef.current);
        }

        debounceRef.current = setTimeout(() => {
            if(productKeyword.trim() !== ""){
                onSearch(productKeyword);
                setShowDropDown(true);
            }else{
                setShowDropDown(false);
            }
        }, 300);
    }, [productKeyword]);

    const handleKeyDown = (e) => {
        if(!showDropDown) return;

        if(e.key === "ArrowDown"){
            e.preventDefault();
            setActiveIndex((prev) => 
                prev < products.length - 1 ? prev + 1 : prev  
            );
        }

        if(e.key === "ArrowUp"){
            e.preventDefault();
            setActiveIndex((prev) =>
                prev > 0 ? prev - 1 : 0
            );
        }

        if(e.key === "Enter"){
            e.preventDefault();
            if(activeIndex >= 0){
                handleSelect(products[activeIndex]);
            }
        }

        if(e.key === "Escape"){
            setShowDropDown(false);
        }
    };

    const handleSelect = (product) => {
        onAddProduct(product);

        setProductKeyword("");
        setActiveIndex(-1);
        setShowDropDown(false);
        inputRef.current.focus();
    }

    /*const [results, setResults] = useState([]);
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
    }, [products]);*/

    return (
        <div className="imports-search mb-2">
            <input
                ref={inputRef}
                type="text"
                className="form-control"
                placeholder="Tìm hàng hóa theo mã hoặc tên"
                value={productKeyword}
                onChange={(e) => setProductKeyword(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={() => {
                    if(products.length){
                        setShowDropDown(true);
                    }
                }}
            />
            {showDropDown && products.length > 0 && (
                <div className="imports-dropdown">
                    {products.map(p => (
                        <div
                            key={p.id}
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