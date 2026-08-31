import React, { useEffect, useRef, useState } from "react";
import JsBarcode from "jsbarcode";

import "./ImportLabelPrint.css";


/* =========================================================
   DEMO DATA
   ========================================================= */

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


            {/* =================================================
                HEADER
                ================================================= */}

            <div className="import-label-header no-print">

                <div>

                    <h4>
                        In tem sản phẩm
                    </h4>

                    <div className="import-label-subtitle">

                        Phiếu nhập:

                        <strong>
                            {" "}PN000125
                        </strong>

                    </div>

                </div>


                <div className="import-label-header-actions">

                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                    >

                        <i className="bi bi-arrow-left"></i>

                        <span>
                            Quay lại
                        </span>

                    </button>


                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handlePrint}
                    >

                        <i className="bi bi-printer"></i>

                        <span>
                            In tem
                        </span>

                    </button>

                </div>

            </div>



            {/* =================================================
                MAIN CONTENT
                ================================================= */}

            <div className="import-label-content no-print">


                {/* =================================================
                    LEFT - PRODUCT LIST
                    ================================================= */}

                <div className="import-label-products">


                    <div className="import-label-section-header">

                        <div>

                            <h5>
                                Danh sách sản phẩm
                            </h5>

                            <span>
                                Số lượng tem in mặc định bằng số lượng nhập
                            </span>

                        </div>

                    </div>



                    <div className="import-label-product-list">

                        <div className="import-label-product-table">


                            {/* TABLE HEADER */}

                            <div className="import-label-product-row header">

                                <div className="col-stt">
                                    STT
                                </div>

                                <div className="col-code">
                                    Mã SP
                                </div>

                                <div className="col-name">
                                    Tên sản phẩm
                                </div>

                                <div className="col-quantity">
                                    SL nhập
                                </div>

                                <div className="col-label-quantity">
                                    SL tem in
                                </div>

                            </div>



                            {/* PRODUCTS */}

                            {products.map(
                                (item, index) => (

                                    <div
                                        key={item.id}
                                        className="import-label-product-row"
                                    >

                                        <div className="col-stt">
                                            {index + 1}
                                        </div>


                                        <div className="col-code">
                                            {item.barcode}
                                        </div>


                                        <div
                                            className="col-name"
                                            title={item.name}
                                        >
                                            {item.name}
                                        </div>


                                        <div className="col-quantity">
                                            {item.quantity}
                                        </div>


                                        <div className="col-label-quantity">

                                            <input
                                                type="number"
                                                min="0"
                                                className="form-control"
                                                value={
                                                    item.labelQuantity
                                                }
                                                onChange={(e) =>
                                                    updateLabelQuantity(
                                                        item.id,
                                                        e.target.value
                                                    )
                                                }
                                            />

                                        </div>

                                    </div>

                                )
                            )}

                        </div>

                    </div>

                </div>



                {/* =================================================
                    RIGHT
                    ================================================= */}

                <div className="import-label-right">


                    {/* =================================================
                        LABEL CONFIG
                        ================================================= */}

                    <div className="import-label-config">


                        <div className="import-label-config-header">

                            <div>

                                <h5>

                                    <i className="bi bi-printer me-2"></i>

                                    Cấu hình in tem

                                </h5>

                                <span>
                                    Thiết lập kích thước tem và khoảng cách
                                </span>

                            </div>


                            <button
                                type="button"
                                className="btn btn-sm btn-light"
                                onClick={
                                    resetLabelConfig
                                }
                                title="Khôi phục mặc định"
                            >

                                <i className="bi bi-arrow-counterclockwise"></i>

                            </button>

                        </div>



                        <div className="import-label-config-body">


                            {/* TÊN CẤU HÌNH */}

                            <div className="config-field config-field-name">

                                <label>
                                    Tên cấu hình
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    value={
                                        labelConfig.name
                                    }
                                    onChange={(e) =>
                                        updateLabelConfig(
                                            "name",
                                            e.target.value
                                        )
                                    }
                                />

                            </div>



                            {/* WIDTH */}

                            <div className="config-field">

                                <label>
                                    Rộng
                                </label>

                                <div className="input-group">

                                    <input
                                        type="number"
                                        min="10"
                                        className="form-control"
                                        value={
                                            labelConfig.width
                                        }
                                        onChange={(e) =>
                                            updateLabelConfig(
                                                "width",
                                                Number(
                                                    e.target.value
                                                ) || 0
                                            )
                                        }
                                    />

                                    <span className="input-group-text">
                                        mm
                                    </span>

                                </div>

                            </div>



                            {/* HEIGHT */}

                            <div className="config-field">

                                <label>
                                    Cao
                                </label>

                                <div className="input-group">

                                    <input
                                        type="number"
                                        min="10"
                                        className="form-control"
                                        value={
                                            labelConfig.height
                                        }
                                        onChange={(e) =>
                                            updateLabelConfig(
                                                "height",
                                                Number(
                                                    e.target.value
                                                ) || 0
                                            )
                                        }
                                    />

                                    <span className="input-group-text">
                                        mm
                                    </span>

                                </div>

                            </div>



                            {/* GAP */}

                            <div className="config-field">

                                <label>
                                    Khoảng cách tem
                                </label>

                                <div className="input-group">

                                    <input
                                        type="number"
                                        min="0"
                                        step="0.5"
                                        className="form-control"
                                        value={
                                            labelConfig.gap
                                        }
                                        onChange={(e) =>
                                            updateLabelConfig(
                                                "gap",
                                                Number(
                                                    e.target.value
                                                ) || 0
                                            )
                                        }
                                    />

                                    <span className="input-group-text">
                                        mm
                                    </span>

                                </div>

                            </div>



                            {/* MARGIN LEFT */}

                            <div className="config-field">

                                <label>
                                    Lề trái
                                </label>

                                <div className="input-group">

                                    <input
                                        type="number"
                                        min="0"
                                        step="0.5"
                                        className="form-control"
                                        value={
                                            labelConfig.marginLeft
                                        }
                                        onChange={(e) =>
                                            updateLabelConfig(
                                                "marginLeft",
                                                Number(
                                                    e.target.value
                                                ) || 0
                                            )
                                        }
                                    />

                                    <span className="input-group-text">
                                        mm
                                    </span>

                                </div>

                            </div>



                            {/* MARGIN TOP */}

                            <div className="config-field">

                                <label>
                                    Lề trên
                                </label>

                                <div className="input-group">

                                    <input
                                        type="number"
                                        min="0"
                                        step="0.5"
                                        className="form-control"
                                        value={
                                            labelConfig.marginTop
                                        }
                                        onChange={(e) =>
                                            updateLabelConfig(
                                                "marginTop",
                                                Number(
                                                    e.target.value
                                                ) || 0
                                            )
                                        }
                                    />

                                    <span className="input-group-text">
                                        mm
                                    </span>

                                </div>

                            </div>


                        </div>

                    </div>



                    {/* =================================================
                        PREVIEW
                        ================================================= */}

                    <div className="import-label-preview-panel">


                        <div className="import-label-section-header">

                            <div>

                                <h5>
                                    Xem trước tem
                                </h5>

                                <span>

                                    {labelConfig.width}
                                    {" × "}
                                    {labelConfig.height}
                                    {" mm"}

                                    {" • "}

                                    Gap {labelConfig.gap} mm

                                </span>

                            </div>

                        </div>



                        <div
                            className="import-label-preview-area"
                            style={{
                                paddingTop:
                                    `${Math.max(
                                        16,
                                        labelConfig.marginTop * 3
                                    )}px`,

                                paddingLeft:
                                    `${Math.max(
                                        16,
                                        labelConfig.marginLeft * 3
                                    )}px`,
                            }}
                        >


                            <div
                                className="import-label-preview-list"
                                style={{
                                    gap:
                                        `${Math.max(
                                            10,
                                            labelConfig.gap * 3
                                        )}px`,
                                }}
                            >


                                {products.map(
                                    item => (

                                        <div
                                            key={item.id}
                                            className="import-label-preview-item"
                                        >

                                            <ProductLabel
                                                product={item}
                                                formatMoney={
                                                    formatMoney
                                                }
                                                config={
                                                    labelConfig
                                                }
                                            />

                                        </div>

                                    )
                                )}


                            </div>


                        </div>

                    </div>


                </div>

            </div>



            {/* =================================================
                PRINT AREA
                ================================================= */}

            <div
                className="print-label-area"
                style={{
                    paddingTop:
                        `${labelConfig.marginTop}mm`,

                    paddingLeft:
                        `${labelConfig.marginLeft}mm`,

                    columnGap:
                        `${labelConfig.gap}mm`,

                    rowGap:
                        `${labelConfig.gap}mm`,
                }}
            >


                {products.map(item => {

                    const quantity =
                        Number(
                            item.labelQuantity
                        ) || 0;


                    return Array.from({
                        length: quantity
                    }).map(
                        (_, index) => (

                            <ProductLabel
                                key={`${item.id}-${index}`}
                                product={item}
                                formatMoney={
                                    formatMoney
                                }
                                config={
                                    labelConfig
                                }
                            />

                        )
                    );

                })}


            </div>


        </div>
    );
}



/* =========================================================
   PRODUCT LABEL
   ========================================================= */

function ProductLabel({
    product,
    formatMoney,
    config,
}) {

    const barcodeRef = useRef(null);


    /* =====================================================
       CREATE BARCODE
       ===================================================== */

    useEffect(() => {

        if (
            !barcodeRef.current ||
            !product?.barcode
        ) {
            return;
        }


        try {

            const barcodeValue =
                String(
                    product.barcode
                );


            const barcodeFormat =
                /^\d{13}$/.test(
                    barcodeValue
                )
                    ? "EAN13"
                    : "CODE128";


            JsBarcode(
                barcodeRef.current,
                barcodeValue,
                {
                    format: barcodeFormat,

                    width: 1,

                    height: 24,

                    displayValue: true,

                    fontSize: 7,

                    fontOptions: "normal",

                    textMargin: 1,

                    margin: 0,

                    background: "#ffffff",

                    lineColor: "#000000",
                }
            );


        } catch (error) {

            console.error(
                "Không thể tạo barcode:",
                error
            );

        }

    }, [
        product?.barcode
    ]);


    return (

        <div
            className="product-label"
            style={{
                width:
                    `${config.width}mm`,

                height:
                    `${config.height}mm`,
            }}
        >


            {/* TÊN SẢN PHẨM */}

            <div className="product-label-name">

                {product.name}

            </div>



            {/* BARCODE */}

            <div className="product-label-barcode">

                <svg
                    ref={barcodeRef}
                />

            </div>



            {/* GIÁ */}

            <div className="product-label-price">

                {formatMoney(
                    product.price
                )}

                {" "}đ

            </div>


        </div>

    );
}


export default ImportLabelPrint;