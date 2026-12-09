
import ProductLabel from "./ProductLabel";

function PreviewLabel({ products, labelConfig }) {
    const PREVIEW_SCALE = 3;

    const marginTop = Number(labelConfig.marginTop || 0) * PREVIEW_SCALE;
    const marginLeft = Number(labelConfig.marginLeft || 0) * PREVIEW_SCALE;
    const gap = Number(labelConfig.gap || 0) * PREVIEW_SCALE;

    return (
        <div className="import-label-preview-panel">
            <div className="import-label-section-header">
                <div>
                    <h5>Xem trước tem</h5>
                    <span>
                        {labelConfig.width} × {labelConfig.height} mm
                        {" • "}
                        Gap {labelConfig.gap} mm
                    </span>
                </div>
            </div>

            <div
                className="import-label-preview-area"
                style={{
                    paddingTop: `${marginTop}px`,
                    paddingLeft: `${marginLeft}px`
                }}
            >
                <div
                    className="import-label-preview-list"
                    style={{ gap: `${gap}px` }}
                >
                    {products.flatMap(item => {
                        const quantity = Math.max(
                            0,
                            Math.floor(Number(item.labelQuantity) || 0)
                        );

                        return Array.from(
                            { length: quantity },
                            (_, index) => (
                                <div
                                    key={`${item.id}-${index}`}
                                    className="import-label-preview-item"
                                >
                                    <ProductLabel
                                        product={item}
                                        config={labelConfig}
                                    />
                                </div>
                            )
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default PreviewLabel;
