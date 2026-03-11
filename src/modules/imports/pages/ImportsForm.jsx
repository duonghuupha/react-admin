import "../import.css";

import { useState } from "react";
import useImports from "../hooks/useImports";
import {useToast} from "../../../context/ToastContext";

import ImportsHeader from "../commonForm/ImportsHeader";
import ImportsProduct from "../commonForm/ImportsProduct";
import ImportSummary from "../commonForm/ImportsSummary";

function ImportsForm(){
    const {imports, loading, page, pageSize, total, keyword, setPage, setPageSize, setKeyword, reload, comboManu, comboProduct, createImportApi, updateImportApi, deleteImportApi} = useImports();
    const {toast} = useToast();
    const [products, setProducts] = useState([]);

    // mock Data
    const mockProducts = [
        {
            id:1,
            code:"SP001",
            name:"Thuốc kháng sinh A",
            unit:"Lọ",
            price:20000
        },
        {
            id:2,
            code:"SP002",
            name:"Vitamin tổng hợp",
            unit:"Hộp",
            price:15000
        },
        {
            id:3,
            code:"SP003",
            name:"Thuốc giảm đau",
            unit:"Vỉ",
            price:10000
        }
    ];

    const addProduct = (product) => {
        const newProduct = {
            code:product.code,
            name:product.name,
            unit:product.unit,
            quantity:1,
            price:product.price,
            total:product.price
        };

        setProducts([...products, newProduct]);
    };

    const removeProduct = (index) => {
        const newList = [...products];
        newList.splice(index, 1);
        setProducts(newList);
    }

    return (
        <div className="">
            <div className="row">
                {/*Left column*/}
                <div className="col-md-9 border-end">
                    <ImportsHeader products={mockProducts} onAddProduct={addProduct}/>
                    {/*Table*/}
                    <ImportsProduct products={products} onRemove={removeProduct}/>
                </div>
                {/*Right column*/}
                <div className="col-md-3">
                    <ImportSummary products={products}/>
                </div>
            </div>
        </div>
    );
}

export default ImportsForm;