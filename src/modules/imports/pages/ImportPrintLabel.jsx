import React, { useEffect, useRef, useState } from "react";
import JsBarcode from "jsbarcode";

import "../import_print.css";

const demoProducts = [
    {
        id: 1,
        barcode: "8938505970011",
        name: "Thức ăn cho chó Royal Canin",
        price: 125000,
        quantity: 10,
    },
    {
        id: 2,
        barcode: "8938505970028",
        name: "Thức ăn cho mèo Me-O",
        price: 85000,
        quantity: 8,
    },
    {
        id: 3,
        barcode: "8938505970035",
        name: "Sữa tắm cho thú cưng",
        price: 145000,
        quantity: 5,
    },
];


/* =========================================================
   DEFAULT LABEL CONFIG
   ========================================================= */

const defaultLabelConfig = {
    name: "Tem 50 × 30 mm",

    width: 50,

    height: 30,

    gap: 2,

    marginLeft: 0,

    marginTop: 0,
};


function ImportLabelPrint() {

    /* =====================================================
       LABEL CONFIG
       ===================================================== */

    const [labelConfig, setLabelConfig] = useState(
        defaultLabelConfig
    );


    /* =====================================================
       PRODUCTS
       ===================================================== */

    const [products, setProducts] = useState(
        demoProducts.map(item => ({
            ...item,

            // Mặc định số tem = số lượng nhập
            labelQuantity: item.quantity,
        }))
    );


    /* =====================================================
       FORMAT MONEY
       ===================================================== */

    const formatMoney = (value) => {

        return new Intl.NumberFormat("vi-VN").format(
            value
        );

    };


    /* =====================================================
       UPDATE LABEL CONFIG
       ===================================================== */

    const updateLabelConfig = (
        field,
        value
    ) => {

        setLabelConfig(prev => ({
            ...prev,

            [field]: value,
        }));

    };


    /* =====================================================
       UPDATE LABEL QUANTITY
       ===================================================== */

    const updateLabelQuantity = (
        id,
        value
    ) => {

        const quantity = Math.max(
            0,
            Number(value) || 0
        );


        setProducts(prev =>
            prev.map(item =>
                item.id === id
                    ? {
                        ...item,
                        labelQuantity: quantity,
                    }
                    : item
            )
        );

    };


    /* =====================================================
       RESET CONFIG
       ===================================================== */

    const resetLabelConfig = () => {

        setLabelConfig(
            defaultLabelConfig
        );

    };


    /* =====================================================
       PRINT
       ===================================================== */

    const handlePrint = () => {

        window.print();

    };


    return (

        <div className="import-label-page">
            <div className="import-label-header no-print">
                <div>
                    <h4>In tem sản phẩm</h4>
                    <div className="import-label-subtitle">
                        Phiếu nhập:<strong>{" "}PN000125</strong>
                    </div>
                </div>
                <div className="import-label-header-actions">
                    <button type="button" className="btn btn-outline-secondary">
                        <i className="bi bi-arrow-left"></i>
                        <span>Quay lại</span>
                    </button>
                    <button type="button" className="btn btn-primary" onClick={handlePrint}>
                        <i className="bi bi-printer"></i>
                        <span>In tem</span>
                    </button>
                </div>
            </div>
            <div className="import-label-content no-print">
                
            </div>

        </div>
    );
}

export default ImportLabelPrint;