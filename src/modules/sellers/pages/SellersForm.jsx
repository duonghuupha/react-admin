import "../sellers.css";

import { useEffect, useState } from "react";
import { replace, useNavigate } from "react-router-dom";
import useSellersForm from "../hooks/useSellersForm";
import {getSettings} from "../../../utils/settings";
import {upsertProduct} from "../../../utils/sellers/upsertProduct";
import {updateProductPrice} from "../../../utils/sellers/updateProductPrice";
import {updateProductQuantity} from "../../../utils/sellers/updateProductQuantity";
import {updateProductDiscount} from "../../../utils/sellers/updateProductDiscount";
import {canAddProduct, getStockWarning} from "../../../utils/sellers/productRules";
import { calculateSummary } from "../../../utils/sellers/summaryCalculator";
import { calculatePayment } from "../../../utils/sellers/paymentCalculator";
import { useToast } from "../../../context/ToastContext";
import DesktopOnly from "../../../components/DesktopOnly";

import SellersHeader from "../commonForm/SellersHeader";
import SellersProduct from "../commonForm/Sellersproduct";
import SellersSummary from "../commonForm/SellersSummary";

function SellersForm(){

    const {productKeyword, setProductKeyword, customerKeyword, setCustomerKeyword, comboCustomer, comboProduct, customerDebt, fetchCustomerDebt, createSellersApi, createCustomer} = useSellersForm();
    const {toast} = useToast();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const setting = getSettings();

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
        customer_return: 0, //  khách cần thanh toán
        customer_pay: 0, // tổng tiền khách đã thanh toán
        source: 1,
        method: 1, // 1: tiền mặt, 2: chuyển khoản, 3: tiền mặt + chuyển khoản
        cash_amount: 0, // tiền mặt
        bank_amount: 0 // chuyển khoản
    });

    const getTotalAmount = () => {
        return products.reduce((sum, p) => sum + p.total, 0);
        // tính thêm tiền giảm giá nếu có, trên 100 là giảm tiền mặt, dưới 100 là giảm % trên tổng tiền
    }

    const getTotalQty = () =>{
        return products.reduce((sum, p) => sum + p.quantity, 0);
    }

    const addProduct = (product) => {
       if(!canAddProduct(product, setting)){
            toast.warning("Sản phẩm đã hết hàng.");
            return;
        }

        const warning = getStockWarning(product, setting);
        if(warning){
            toast.warning(warning);
        }

        setProducts(prev => upsertProduct(prev, product));
    };

    const removeProduct = (index) => {
        const newList = [...products];
        newList.splice(index, 1);
        setProducts(newList);
    }

    const updateQuantity = (index, value) => {
        setProducts(prev => updateProductQuantity(prev, index, value));
    }

    const updatePrice = (index, value) =>{
        setProducts(prev => updateProductPrice(prev, index, value));
    }

    const updateDiscount = (index, value) => {
        setProducts(prev => updateProductDiscount(prev, index, value));
    }

    const updateFormData = (field, value) => {
        setForm(prev => {
            const nextForm = {
                ...prev,
                [field]: value
            };
            if(field === "method"){
                nextForm.cash_amount = 0;
                nextForm.bank_amount = 0;
            }
            const summary = calculateSummary({
                products,
                discount: nextForm.discount
            });
            const payment = calculatePayment({
                finalTotal: summary.finalTotal,
                cash_amount: nextForm.cash_amount,
                bank_amount: nextForm.bank_amount
            });
            return {
                ...nextForm,
                customer_return: summary.finalTotal,
                customer_pay: payment.customer_pay
            };
        });
    };

    const handleCancel = () => {
        navigate("/sellers", { replace: true })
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
            await createSellersApi(payload);
            toast.success("Thêm mới phiếu nhập thành công");
            navigate("/sellers", { replace: true });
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
                    <div className="col-md-3" style={{"paddingRight": "0px"}}>
                        <SellersSummary
                            products={products}
                            comboCustomer={comboCustomer}
                            customerKeyword={customerKeyword}
                            customerDebt={customerDebt}
                            onSearch={setCustomerKeyword}
                            formData={form}
                            onChange={updateFormData}
                            onSubmit={handleSubmit}
                            onCancel={handleCancel}
                            onCreateCustomer={createCustomer}
                        />
                    </div>
                </div>
            </div>
        </DesktopOnly>
    );
}

export default SellersForm;