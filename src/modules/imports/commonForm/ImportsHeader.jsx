import { useState } from "react";

function ImportsHeader({products, onAddProduct}) {

    const [keyword,setKeyword] = useState("");
    const [suggestions,setSuggestions] = useState([]);

    const handleSearch = (value)=>{

        setKeyword(value);

        if(!value){
            setSuggestions([]);
            return;
        }

        const result = products.filter(p=>
            p.name.toLowerCase().includes(value.toLowerCase()) ||
            p.code.toLowerCase().includes(value.toLowerCase())
        );

        setSuggestions(result);

    };

    const selectProduct = (product)=>{

        onAddProduct(product);

        setKeyword("");
        setSuggestions([]);

    };

    return (
        <div className="d-flex align-items-center mb-3">
            <input 
                className="form-control me-2" 
                placeholder="Tìm hàng hóa theo mã hoặc tên"
                value={keyword}
                onChange={(e) => handleSearch(e.target.value)}
            />
            {suggestions.length>0 && (

                <div className="list-group position-absolute w-100 shadow">

                    {suggestions.map(p=>(

                        <button
                            key={p.id}
                            className="list-group-item list-group-item-action"
                            onClick={()=>selectProduct(p)}
                        >

                            <div className="d-flex justify-content-between">

                                <span>{p.name}</span>

                                <small className="text-muted">
                                    {p.code}
                                </small>

                            </div>

                        </button>

                    ))}

                </div>

            )}
            <button className="btn btn-light">
                <i className="bi bi-plus"></i>
            </button>
        </div>
    );
}

export default ImportsHeader;