import "../sellers.css";

import { useState } from "react";
import { replace, useNavigate } from "react-router-dom";
import useSellers from "../hooks/useSellersForm";
import { useToast } from "../../../context/ToastContext";
import DesktopOnly from "../../../components/DesktopOnly";

import SellersHeader from "../commonForm/SellersHeader";

function SellersForm(){

    const {productKeyword, setProductKeyword, customerKeyword, setCustomerKeyword, comboCustomer, comboProduct, createSellersApi} = useSellers();
    const {toast} = useToast();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);

    const addproduct = (product) =>{
        console.log("hi");
    } 
    <DesktopOnly>
        <div className="import_form">
            <div className="row">
                <div className="col-md-9 border-end">
                    <SellersHeader
                        products={comboProduct}
                        onAddProduct={addproduct}
                        onSearch={setProductKeyword}
                    />
                    {/*Table*/}
                </div>
                <div className="col-md-3">
                    
                </div>
            </div>
        </div>
    </DesktopOnly>
}

export default SellersForm;