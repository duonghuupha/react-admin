import "../import_print.css";

import { useEffect, useState } from "react";
import useImportPrint from "../hooks/useImportPrint";
import { useNavigate } from "react-router-dom";

import ProductListPrint from "../commonPrint/ProductListPrint";
import LabelPrintConfig from "../commonPrint/LabelPrintConfig";
import PreviewLabel from "../commonPrint/PreviewLabel";
import PrintLabel from "../commonPrint/PrintLabel";

function ImportLabelPrint() {

    const {id, products, importInfo} = useImportPrint();
    const defaultLabelConfig = {
        name: "Tem 45 x 23 mm", width: 45, height: 23, gap: 2, marginLeft: 0, marginTop: 0
    };
    const navigate = useNavigate();

    const [labelConfig, setLabelConfig] = useState(defaultLabelConfig);
    const [product, setProduct] = useState([]);
    useEffect(() => {
        setProduct(
            products.map(item => ({
                ...item,
                labelQuantity: item.qty
            }))
        );
    }, [products]);

    const updateLabelConfig = (field, value) => {
        setLabelConfig(prev => ({
            ...prev, [field]: value
        }));
    };

    const updateLabelQuantity = (id, value) => {
        const quantity = Math.max(0, Number(value) || 0);
        setProduct(prev => 
            prev.map(item => item.id === id ? {...item, labelQuantity : quantity} : item)
        );
    }

    const resetLabelConfig = () => {
        setLabelConfig(defaultLabelConfig);
    }

    const handlePrint = () => {
        window.print();
    }

    return (
        <div className="import-label-page">
            <div className="import-label-header no-print">
                <div>
                    <h4>In tem sản phẩm</h4>
                    <div className="import-label-subtitle">
                        Phiếu nhập:<strong>{importInfo?.code || '...'}</strong>
                    </div>
                </div>
                <div className="import-label-header-actions">
                    <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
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
                <ProductListPrint
                    products={product}
                    onChange={updateLabelQuantity}
                />
                <div className="import-label-right">
                    <LabelPrintConfig
                        resetLabelConfig={resetLabelConfig}
                        labelConfig={labelConfig}
                        onChange={updateLabelConfig}
                    />
                    <PreviewLabel
                        products={product}
                        labelConfig={labelConfig}
                    />
                </div>
            </div>
            <PrintLabel
                products={product}
                labelConfig={labelConfig}
            />
        </div>
    );
}

export default ImportLabelPrint;