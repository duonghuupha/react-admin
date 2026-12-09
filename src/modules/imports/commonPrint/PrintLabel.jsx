
import { createPortal } from "react-dom";
import ProductLabel from "./ProductLabel";

function PrintLabel({ products, labelConfig }) {
    if (typeof document === "undefined") return null;

    const labels = products.flatMap(item => {
        const quantity = Math.max(
            0,
            Number(item.labelQuantity) || 0
        );

        return Array.from({ length: quantity }, (_, index) => ({
            ...item,
            labelKey: `${item.id}-${index}`
        }));
    });

    return createPortal(
        <div
            className="print-label-area"
            style={{
                paddingTop: `${labelConfig.marginTop}mm`,
                paddingLeft: `${labelConfig.marginLeft}mm`,
                "--label-gap": `${labelConfig.gap}mm`
            }}
        >
            {labels.map(item => (
                <ProductLabel
                    key={item.labelKey}
                    product={item}
                    config={labelConfig}
                />
            ))}
        </div>,
        document.body
    );
}

export default PrintLabel;
