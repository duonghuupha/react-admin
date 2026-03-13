import "../import.css";

import { useState } from "react";
import useImports from "../hooks/useImports";
import {useToast} from "../../../context/ToastContext";

import ImportsHeader from "../commonForm/ImportsHeader";
import ImportsProduct from "../commonForm/ImportsProduct";
import ImportSummary from "../commonForm/ImportsSummary";

function ImportsForm(){
    const {imports, loading, page, pageSize, total, keyword, productKeyword, setPage, setPageSize, setKeyword, setProductKeyword, reload, comboManu, comboProduct, createImportApi, updateImportApi, deleteImportApi} = useImports();
    const {toast} = useToast();
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState({
        manu_id: "",
        note: "",
        import_date: new Date().toISOString().slice(0, 10),
        code: ""
    });
    const getTotalAmount = () => {
        return products.reduce((sum, p) => sum + p.total, 0);
    }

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
        setProducts(prev => {
            const existIndex = prev.findIndex(
                p => p.id === product.id
            );
            // nếu đã có sản phẩm
            if (existIndex !== -1) {
                const newList = [...prev];
                const item = newList[existIndex];
                const newQty = Number(item.quantity) + 1;
                newList[existIndex] = {
                    ...item,
                    quantity: newQty,
                    total: newQty * item.price
                };
                return newList;
            }
            // nếu chưa có
            return [
                ...prev,
                {
                    id: product.id,
                    code: product.code,
                    name: product.title,
                    unit: product.unit,
                    quantity: 1,
                    price: product.exp_price,
                    total: product.exp_price
                }
            ];
        });
    };

    const removeProduct = (index) => {
        const newList = [...products];
        newList.splice(index, 1);
        setProducts(newList);
    }

    const updateQuantity = (index, value) => {
        const qty = Number(value);
        setProducts(prev => {
            const newList = [...prev];
            newList[index] = {
                ...newList[index],
                quantity: qty,
                total: qty * newList[index].price
            };
            return newList;
        });
    }

    const updatePrice = (index, value) =>{
        const price = Number(value);
        setProducts(prev => {
            const newList = [...prev];
            newList[index] = {
                ...newList[index],
                price: price,
                total: price * newList[index].quantity
            };
            return newList;
        });
    }

    const handleSubmit = async() => {
        if(products.length === 0){
            toast.warning("Chưa có sản phẩm");
            return;
        }
        const payload = {
            header: {
                manu_id: form.manu_id,
                note: form.note,
                import_date: form.import_date,
                total_amount: getTotalAmount()
            },
            details: products.map(p => ({
                product_id: p.id,
                product_code: p.code,
                quantity: p.quantity,
                price: p.price,
                total: p.total
            }))
        };

        try{
            await createImportApi(payload);
            toast.success("Lưu phiếu nhập thành công");
            setProducts([]);
        }catch(error){
            toast.error("Lỗi lưu phiếu nhập");
            console.log(error);
        }
    }

    return (
        <div className="">
            <div className="row">
                {/*Left column*/}
                <div className="col-md-9 border-end">
                    <ImportsHeader products={comboProduct} onAddProduct={addProduct} onSearch={setProductKeyword}/>
                    {/*Table*/}
                    <ImportsProduct 
                        products={products} 
                        onRemove={removeProduct}
                        onUpdateQty={updateQuantity}
                        onUpdatePrice ={updatePrice}
                    />
                </div>
                {/*Right column*/}
                <div className="col-md-3">
                    <ImportSummary products={products} onSubmit={handleSubmit}/>
                </div>
            </div>
        </div>
    );
}

export default ImportsForm;