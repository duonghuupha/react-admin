import "../import.css";

import { useState } from "react";
import { replace, useNavigate } from "react-router-dom";
import useImports from "../hooks/useImportForm";
import {useToast} from "../../../context/ToastContext";
import DesktopOnly from "../../../components/DesktopOnly";

import ImportsHeader from "../commonForm/ImportsHeader";
import ImportsProduct from "../commonForm/ImportsProduct";
import ImportSummary from "../commonForm/ImportsSummary";

function ImportsForm(){
    const {productKeyword, setProductKeyword, comboManu, comboProduct, createImportApi} = useImports();
    const {toast} = useToast();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);

    const generateImportCode = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        const random = Math.random()
            .toString(36)
            .substring(2, 6)
            .toUpperCase();
        return `PN-${year}${month}${day}-${random}`;
    };

    const defaultForm = {
        code: generateImportCode(),
        supplier_id: "",
        created_at: new Date().toISOString().slice(0, 10),
        ghi_chu: "",
        status: 2
    };
    const [form, setForm] = useState(defaultForm);
    const requiredFields = ["code", "supplier_id", "status"];
    const validateReuired = (data, requiredFields) => {
        return requiredFields.every(key => {
            const value = data[key];
            return value !== "" && value !== null && value !== undefined;
        });
    };


    const getTotalAmount = () => {
        return products.reduce((sum, p) => sum + p.total, 0);
    }

    const getTotalQty = () =>{
        return products.reduce((sum, p) => sum + p.quantity, 0);
    }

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
                    name: product.name,
                    unit: product.unit,
                    quantity: 1,
                    price: product.import_price,
                    total: product.import_price,
                    exp_price: product.sell_price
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

    const updateFormData = (field, value) => {
        setForm(prev => ({
            ...prev,
            [field] : value
        }));
    };

    const handleCancel = () => {
        navigate("/imports", { replace: true })
    }

    const handleSubmit = async() => {
        if(!validateReuired(form, requiredFields)){
            toast.warning("Vui lòng điền đầy đủ thông tin");
            return;
        }
        if(products.length === 0){
            toast.warning("Chưa có sản phẩm");
            return;
        }

        const payload = {
            ...form,
            total_qty: getTotalQty(),
            total_price: getTotalAmount(),
            products
        };

        try{
            await createImportApi(payload);
            toast.success("Thêm mới phiếu nhập thành công");
            navigate("/imports", { replace: true });
        }catch(err){
            toast.error(err.message);
        }
    }

    return (
        <DesktopOnly>
            <div className="import_form">
                <div className="row">
                    {/*Left column*/}
                    <div className="col-md-9 border-end">
                        <ImportsHeader 
                            products={comboProduct} 
                            onAddProduct={addProduct} 
                            onSearch={setProductKeyword}
                        />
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
                        <ImportSummary 
                            products={products} 
                            comboManu={comboManu}
                            formData={form}
                            onChange={updateFormData}
                            onSubmit={handleSubmit}
                            onCancel={handleCancel}
                        />
                    </div>
                </div>
            </div>
        </DesktopOnly>
    );
}

export default ImportsForm;