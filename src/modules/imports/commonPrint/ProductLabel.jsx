import { useState, useRef, useEffect } from "react";
import JsBarcode from "jsbarcode";

function ProductLabel({product, config}) {

    const formatMoney = (value) => {
        const amount = Number(value);
        return Number.isFinite(amount) ? amount.toLocaleString("vi-VN") : "0";
    };

    const barcodeRef = useRef(null);
    useEffect(() => {
        if (!barcodeRef.current || !product?.product_code) {
            return;
        }
        try {
            const barcodeValue = String(product.product_code);
            const barcodeFormat = /^\d{13}$/.test(barcodeValue) ? "EAN13" : "CODE128";
            JsBarcode(barcodeRef.current, barcodeValue,{
                    format: barcodeFormat,
                    width: 1,
                    height: 24,
                    displayValue: true,
                    fontSize: 9,
                    fontOptions: "normal",
                    textMargin: 1,
                    margin: 0,
                    background: "#ffffff",
                    lineColor: "#000000",
                }
            );
        } catch (error) {
            console.error("Kông thể tạo barcode:", error);
        }
    }, [product?.product_code]);

    return (
        <div className="product-label" style={{width: `${config.width}mm`, height: `${config.height}mm`}}>
            <div className="product-label-name">{product.product_name}</div>
            <div className="product-label-barcode">
                <svg ref={barcodeRef}/>
            </div>
            <div className="product-label-price">{formatMoney(product.product_price)}đ</div>
        </div>

    );
}

export default ProductLabel;