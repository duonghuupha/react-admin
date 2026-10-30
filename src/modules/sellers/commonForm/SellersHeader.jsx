import { useState, useEffect, useRef } from "react";

function SellersHeader({products, onAddProduct, onSearch}){
    const [productKeyword, setProductKeyword] = useState("");
    const [showDropDown, setShowDropDown] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    const inputRef = useRef(null);
    const debounceRef = useRef(null);
    const wrapperRef = useRef(null);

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

    useEffect(() => {
        const handleGlobalKey = (e) => {
            if(e.key === "Escape"){
                setShowDropDown(false);
                setActiveIndex(-1);
            }
        };
        document.addEventListener("keydown", handleGlobalKey);
        return () => {
            document.removeEventListener("keydown", handleGlobalKey);
        }
    }, []);

    useEffect(() => {
        setActiveIndex(-1);
    }, [products]);

    useEffect(() => {
        const handleClickOutSide = (e) =>{
            if(wrapperRef.current && !wrapperRef.current.contains(e.target)){
                setShowDropDown(false);
                setActiveIndex(-1);
            }
        };

        document.addEventListener("mousedown", handleClickOutSide);
        return () => {
            document.removeEventListener("mousedown", handleClickOutSide);
        }
    }, []);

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
            e.preventDefault();
            setShowDropDown(false);
            setActiveIndex(-1);
        }
    };

    const handleSelect = (product) => {
        onAddProduct(product);

        setProductKeyword("");
        setActiveIndex(-1);
        setShowDropDown(false);
        inputRef.current.focus();
    }

    const formatMoney = (value) => {
        const amount = Number(value);
        return Number.isFinite(amount) ? amount.toLocaleString("vi-VN") : "0";
    };
    
    return (
        <div className="imports-search mb-2" ref={wrapperRef}>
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
                <div className="dropdown-search">
                    {/* danh sách sản phẩm */}
                    <div className="dropdown-product-list">
                        {products.map((item, index) => (
                            <div 
                                key={item.id}
                                className={`dropdown-item-search ${index === activeIndex ? "active" : ""}`}
                                onMouseDown={() => handleSelect(item)}
                            >
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <div className="fw-semibold">
                                            {item.name}
                                        </div>
                                        <div className="text-muted small">
                                            {item.code} | {item.unit}
                                        </div>
                                    </div>
                                    <div className="text-end small">
                                        <div>
                                            Tồn kho: <b>{formatMoney(item.stock || 0)}</b>
                                        </div>
                                        <div className="text-primary">
                                            {formatMoney(item.sell_price || 0)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* footer thêm mới */}
                    <div className="dropdown-footer">
                        + Thêm mới hàng hóa
                    </div>
                </div>
            )}
        </div>
    );
}

export default SellersHeader;