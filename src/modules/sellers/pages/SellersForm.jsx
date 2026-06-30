import "../sellers.css";

import { useEffect, useState } from "react";
import { replace, useNavigate } from "react-router-dom";
import useSellersForm from "../hooks/useSellersForm";
import { useToast } from "../../../context/ToastContext";
import DesktopOnly from "../../../components/DesktopOnly";

import SellersHeader from "../commonForm/SellersHeader";
import SellersProduct from "../commonForm/Sellersproduct";
import SellersSummary from "../commonForm/SellersSummary";

function SellersForm(){

    const {productKeyword, setProductKeyword, customerKeyword, setCustomerKeyword, comboCustomer, comboProduct, customerDebt, fetchCustomerDebt, createSellersApi} = useSellersForm();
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
        return `HĐ-${year}${month}${day}-${random}`;
    };
    const [form, setForm] = useState({
        code: generateImportCode(),
        customer_id: "",
        date_seller: new Date().toISOString().slice(0, 10),
        ghi_chu: "",
        discount: 0,
        customer_return: 0, // tiền khách phải thanh toán
        customer_pay: 0, // tiền khách thanh toán
        source: 1,
        method: 1 // 1: tiền mặt, 2: chuyển khoản, 3: tiền mặt + chuyển khoản
    });

    const getTotalAmount = () => {
        return products.reduce((sum, p) => sum + p.total, 0);
        // tính thêm tiền giảm giá nếu có, trên 100 là giảm tiền mặt, dưới 100 là giảm % trên tổng tiền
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
                    discount: 0,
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
                    discount: 0,
                    price: product.sell_price,
                    total: product.sell_price,
                    exp_price: product.exp_price
                }
            ];
        });
    };

    const calculateTotal = (qty, price, discount) => {
        const p = Number(price) || 0;
        const q = Number(qty) || 0;
        const d = Number(discount) || 0;
        let finalPrice = p;
        if (d > 0) {
            if (d <= 100) {
                // % giảm trên 1 sản phẩm
                finalPrice = p - (p * d / 100);
            } else {
                // giảm tiền trên 1 sản phẩm
                finalPrice = p - d;
            }
        }
        // không cho âm
        if (finalPrice < 0) finalPrice = 0;
        return finalPrice * q;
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
                //total: qty * newList[index].price
                total: calculateTotal(qty, newList[index].price, newList[index].discount)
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
                total: calculateTotal(newList[index].quantity, price, newList[index].discount)
            };
            return newList;
        });
    }

    const updateDiscount = (index, value) => {
        setProducts(prev => {
            const newList = [...prev];
            const discountNumber = Number(value) || 0;
            newList[index] = {
                ...newList[index],
                discount: value, // 🔥 GIỮ STRING
                total: calculateTotal(
                    Number(newList[index].quantity) || 0,
                    Number(newList[index].price) || 0,
                    discountNumber // chỉ parse ở đây
                )
            }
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
        if(products.length === 0){
            toast.warning("Chưa có sản phẩm");
            return;
        }
        
        if(!form.customer_id){
            toast.warning("Vui lòng chọn khách hàng");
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

    useEffect(() => {
        if(!form.customer_id && comboCustomer.length > 0){
            const defaultCustomer = comboCustomer.find(c => c.is_default === 1);
            if(defaultCustomer){
                setForm(prev => ({
                    ...prev,
                    customer_id: defaultCustomer.id
                }))
            }
        }
    }, [comboCustomer]);

    useEffect(() => {
        if(form.customer_id){
            fetchCustomerDebt(form.customer_id);
        }
    }, [form.customer_id]);

    return (
        <DesktopOnly>
            <div className="import_form">
                <div className="row">
                    <div className="col-md-9 border-end">
                        <SellersHeader
                            products={comboProduct}
                            onAddProduct={addProduct}
                            onSearch={setProductKeyword}
                        />
                        {/*Table*/}
                        <SellersProduct 
                            products={products} 
                            onRemove={removeProduct} 
                            onUpdateQty={updateQuantity} 
                            onUpdatePrice={updatePrice}
                            onUpdateDiscount={updateDiscount}
                        />
                    </div>
                    <div className="col-md-3">
                        <SellersSummary
                            products={products}
                            comboCustomer={comboCustomer}
                            customerKeyword={customerKeyword}
                            customerDebt={customerDebt}
                            setCustomerKeyword={setCustomerKeyword}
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

export default SellersForm;